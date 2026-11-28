import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

const ROUTE = '/__dsh/conversation-folders/state'
const BODY_LIMIT = 2 * 1024 * 1024
const MAX_FOLDERS = 1000
const MAX_SESSIONS_PER_FOLDER = 5000
const MAX_NAME = 60

export const inject = ['webServer']

function dshHome() {
  const configured = process.env.DSH_HOME?.trim()
  return configured ? path.resolve(configured) : path.join(os.homedir(), '.dsh')
}

function emptyState() {
  return { version: 1, folders: [] }
}

function normalizeFolder(raw) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const id = typeof raw.id === 'string' ? raw.id : ''
  const workspaceId = typeof raw.workspaceId === 'string' ? raw.workspaceId : ''
  const name = typeof raw.name === 'string' ? raw.name.trim() : ''
  if (!/^[A-Za-z0-9_-]{1,80}$/.test(id)) return undefined
  if (workspaceId === '' || workspaceId.length > 200) return undefined
  if (name === '' || name.length > MAX_NAME) return undefined
  const sessionIds = Array.isArray(raw.sessionIds)
    ? [...new Set(raw.sessionIds.filter(value => typeof value === 'string' && value !== '').slice(0, MAX_SESSIONS_PER_FOLDER))]
    : []
  return {
    id,
    workspaceId,
    name,
    createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now(),
    sessionIds,
  }
}

function normalizeState(input) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) return undefined
  if (!Array.isArray(input.folders) || input.folders.length > MAX_FOLDERS) return undefined
  const folders = []
  const seen = new Set()
  for (const raw of input.folders) {
    const folder = normalizeFolder(raw)
    if (folder === undefined || seen.has(folder.id)) return undefined
    seen.add(folder.id)
    folders.push(folder)
  }
  return { version: 1, folders }
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > BODY_LIMIT) {
        reject(new Error('Request body is too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function writeJson(res, status, value) {
  const body = JSON.stringify(value)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'content-length': Buffer.byteLength(body),
  })
  res.end(body)
}

function originAllowed(req) {
  const origin = req.headers.origin
  if (origin !== undefined && origin !== '') {
    try {
      if (new URL(origin).host !== req.headers.host) return false
    } catch {
      return false
    }
  }
  if (req.headers['sec-fetch-site'] === 'cross-site') return false
  return true
}

export function apply(ctx) {
  const stateDir = path.join(dshHome(), 'plugin-data', 'conversation-folders')
  const stateFile = path.join(stateDir, 'state.json')
  let writeChain = Promise.resolve()

  async function backupCorruptState() {
    try {
      await fs.copyFile(stateFile, `${stateFile}.corrupt-${Date.now()}`)
    } catch (error) {
      if (error?.code !== 'ENOENT') {
        ctx.logger?.warn?.('conversation-folders: cannot back up corrupt state', error)
      }
    }
  }

  async function readState() {
    try {
      const text = await fs.readFile(stateFile, 'utf8')
      const state = normalizeState(JSON.parse(text))
      if (state === undefined) {
        await backupCorruptState()
        return emptyState()
      }
      return state
    } catch (error) {
      if (error?.code !== 'ENOENT') {
        ctx.logger?.warn?.('conversation-folders: cannot read state', error)
        await backupCorruptState()
      }
      return emptyState()
    }
  }

  function saveState(state) {
    const snapshot = JSON.stringify(state, null, 2)
    const attempt = writeChain.then(async () => {
      await fs.mkdir(stateDir, { recursive: true })
      const temporary = path.join(stateDir, `.state-${process.pid}-${Date.now()}.tmp`)
      await fs.writeFile(temporary, snapshot, 'utf8')
      await fs.rename(temporary, stateFile)
    })
    // The queue must keep accepting writes after one failure; the caller still
    // receives the failure through the returned attempt.
    writeChain = attempt.catch((error) => {
      ctx.logger?.warn?.('conversation-folders: cannot write state', error)
    })
    return attempt
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: ROUTE,
    async handler(req, res) {
      if (!originAllowed(req)) {
        writeJson(res, 403, { ok: false, error: { code: 'forbidden', message: 'Cross-origin access is not allowed' } })
        return
      }
      if (req.method === 'GET' || req.method === 'HEAD') {
        const state = await readState()
        if (req.method === 'HEAD') {
          res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
          res.end()
          return
        }
        writeJson(res, 200, { ok: true, data: state })
        return
      }
      if (req.method !== 'POST') {
        res.setHeader('allow', 'GET, HEAD, POST')
        writeJson(res, 405, { ok: false, error: { code: 'method_not_allowed', message: 'Use GET or POST' } })
        return
      }
      const contentType = String(req.headers['content-type'] ?? '')
      if (!contentType.toLowerCase().includes('application/json')) {
        writeJson(res, 415, { ok: false, error: { code: 'unsupported_media_type', message: 'Expected application/json' } })
        return
      }
      let parsed
      try {
        parsed = JSON.parse(await readBody(req))
      } catch (error) {
        writeJson(res, 400, { ok: false, error: { code: 'invalid_json', message: String(error?.message ?? error) } })
        return
      }
      const state = normalizeState(parsed)
      if (state === undefined) {
        writeJson(res, 400, { ok: false, error: { code: 'invalid_state', message: 'The folder state has an invalid shape' } })
        return
      }
      try {
        await saveState(state)
        writeJson(res, 200, { ok: true })
      } catch (error) {
        writeJson(res, 500, { ok: false, error: { code: 'write_failed', message: String(error?.message ?? error) } })
      }
    },
  }), 'conversation-folders: state route')
}
