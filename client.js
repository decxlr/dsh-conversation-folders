window.__ModuleLoader__.load({
  id: '@decxlr/dsh-conversation-folders',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'conversationFolders'
    const ROUTE = '/__dsh/conversation-folders/state'
    const LS_KEY = 'dsh.conversation-folders.v1'
    const LS_WORKSPACE_KEY = 'dsh.conversation-folders.workspace.v1'
    const LS_PENDING_KEY = 'dsh.conversation-folders.pending.v1'
    const MAX_NAME = 60

    const zh = {
      "panel.eyebrow": "会话整理",
      "panel.nav": "对话目录",
      "panel.title": "对话目录",
      "panel.subtitle": "按工作区把会话放进命名目录。从侧边栏拖动会话，或使用会话行的移动操作；目录只影响显示，不会移动或删除会话。",
      "panel.loading": "正在读取对话目录…",
      "panel.footerHint": "拖动会话到目录即可归档；删除目录时，会话会回到未归档。",
      "workspace.label": "工作区",
      "workspace.untitled": "未命名工作区",
      "folder.new": "新建目录",
      "folder.newMenu": "新建会话目录",
      "folder.createTitle": "新建会话目录",
      "folder.renameTitle": "重命名目录",
      "folder.renameMenu": "重命名目录",
      "folder.deleteMenu": "删除目录",
      "folder.removeFrom": "移出目录",
      "folder.createHint": "目录只影响会话在这个面板中的归组，不会移动文件或删除会话。",
      "folder.renameHint": "改名只影响这个目录的显示名称，不会移动或删除其中的会话。",
      "folder.nameLabel": "目录名称",
      "folder.namePlaceholder": "例如：需求梳理、版本发布",
      "folder.empty": "把会话拖到这里",
      "folder.drop": "松开以移入此目录",
      "folder.sessionCount": "{n} 个会话",
      "folder.rename": "重命名",
      "folder.delete": "删除目录",
      "folder.deleteTitle": "删除这个目录？",
      "folder.deleteConfirm": "删除目录",
      "folder.deleteBody": "“{name}”中的 {n} 个会话不会被删除，它们会回到未归档列表。",
      "folder.deleteBodyEmpty": "“{name}”会被删除。目录中的会话不会被删除。",
      "folder.noneTitle": "还没有目录",
      "folder.noneBody": "先新建一个目录，再把会话拖进来。",
      "unfiled.title": "未归档",
      "unfiled.empty": "这个工作区的会话都已放入目录。",
      "unfiled.hint": "从侧边栏或这里拖动会话",
      "session.untitled": "未命名会话",
      "session.open": "打开会话",
      "session.running": "正在运行",
      "session.move": "移动到会话目录",
      "session.remove": "移出目录",
      "session.belongsOtherWorkspace": "这个会话属于另一个工作区；目录只归档所属工作区内的会话。",
      "session.noWorkspace": "这个会话不属于任何工作区。",
      "session.badge": "已放入目录：{name}",
      "session.hoverFolder": "目录 · {name}",
      "session.hoverHint": "可拖入对话目录",
      "move.title": "移动会话",
      "move.subtitle": "选择“{title}”要放入的目录。",
      "move.unfiled": "移出目录（未归档）",
      "move.empty": "这个工作区还没有目录，请先新建目录。",
      "menu.more": "更多操作",
      "summary.line": "{folders} 个目录 · {sessions} 个会话",
      "status.host": "已保存到本机",
      "status.local": "仅保存在此浏览器",
      "empty.workspaceTitle": "还没有工作区",
      "empty.workspaceBody": "先从侧边栏添加一个工作区，再回来创建对话目录。",
      "empty.workspaceErrorTitle": "工作区加载失败",
      "empty.workspaceErrorBody": "请稍后重试，或从侧边栏重新打开这个面板。",
      "empty.noSession": "这个工作区还没有可归档的会话。",
      "common.cancel": "取消",
      "common.create": "创建",
      "common.save": "保存",
      "common.delete": "删除",
      "error.empty": "请输入目录名称。",
      "error.tooLong": "目录名称最多 60 个字符。",
      "error.duplicate": "这个工作区已有同名目录。",
      "toast.moved": "已将“{title}”移入“{folder}”",
      "toast.removed": "已将“{title}”移出目录",
      "toast.alreadyThere": "“{title}”已经在“{folder}”中",
      "toast.created": "已创建目录“{name}”",
      "toast.renamed": "目录已重命名为“{name}”",
      "toast.deleted": "已删除目录“{name}”",
      "toast.unavailable": "这个会话当前不可用。",
    }

    const en = {
      "panel.eyebrow": "Organize sessions",
      "panel.nav": "Conversation folders",
      "panel.title": "Conversation folders",
      "panel.subtitle": "Group sessions under a workspace into named folders. Drag a session from the sidebar, or use a session row's move action. Folders only change this view; they never move or delete a conversation.",
      "panel.loading": "Loading conversation folders…",
      "panel.footerHint": "Drag a session onto a folder to file it. Deleting a folder returns its sessions to Unfiled.",
      "workspace.label": "Workspace",
      "workspace.untitled": "Untitled workspace",
      "folder.new": "New folder",
      "folder.newMenu": "New conversation folder",
      "folder.createTitle": "New conversation folder",
      "folder.renameTitle": "Rename folder",
      "folder.renameMenu": "Rename folder",
      "folder.deleteMenu": "Delete folder",
      "folder.removeFrom": "Remove from folder",
      "folder.createHint": "Folders only group sessions in this panel. No files or conversations are moved or deleted.",
      "folder.renameHint": "Renaming only changes this folder's display name. Its sessions are not moved or deleted.",
      "folder.nameLabel": "Folder name",
      "folder.namePlaceholder": "For example: Discovery, Release 2.0",
      "folder.empty": "Drag sessions here",
      "folder.drop": "Drop to file in this folder",
      "folder.sessionCount": "{n} sessions",
      "folder.rename": "Rename",
      "folder.delete": "Delete folder",
      "folder.deleteTitle": "Delete this folder?",
      "folder.deleteConfirm": "Delete folder",
      "folder.deleteBody": "The {n} sessions in “{name}” will not be deleted. They return to Unfiled.",
      "folder.deleteBodyEmpty": "“{name}” will be deleted. Its sessions will not be deleted.",
      "folder.noneTitle": "No folders yet",
      "folder.noneBody": "Create a folder, then drag sessions into it.",
      "unfiled.title": "Unfiled",
      "unfiled.empty": "Every session in this workspace is filed.",
      "unfiled.hint": "Drag sessions here from the sidebar or this page",
      "session.untitled": "Untitled session",
      "session.open": "Open session",
      "session.running": "Running",
      "session.move": "Move to conversation folder",
      "session.remove": "Remove from folder",
      "session.belongsOtherWorkspace": "This session belongs to another workspace. A folder only files sessions from its own workspace.",
      "session.noWorkspace": "This session does not belong to a workspace.",
      "session.badge": "Filed in: {name}",
      "session.hoverFolder": "Folder · {name}",
      "session.hoverHint": "Drag into a conversation folder",
      "move.title": "Move session",
      "move.subtitle": "Choose where “{title}” should go.",
      "move.unfiled": "Remove from folder (Unfiled)",
      "move.empty": "This workspace has no folders yet. Create one first.",
      "menu.more": "More actions",
      "summary.line": "{folders} folders · {sessions} sessions",
      "status.host": "Saved on this device",
      "status.local": "Stored in this browser only",
      "empty.workspaceTitle": "No workspaces yet",
      "empty.workspaceBody": "Add a workspace from the sidebar, then come back to create conversation folders.",
      "empty.workspaceErrorTitle": "Could not load workspaces",
      "empty.workspaceErrorBody": "Try again in a moment, or reopen this panel from the sidebar.",
      "empty.noSession": "This workspace has no sessions to file yet.",
      "common.cancel": "Cancel",
      "common.create": "Create",
      "common.save": "Save",
      "common.delete": "Delete",
      "error.empty": "Enter a folder name.",
      "error.tooLong": "Folder names can be at most 60 characters.",
      "error.duplicate": "A folder with this name already exists in this workspace.",
      "toast.moved": "Moved “{title}” to “{folder}”",
      "toast.removed": "Removed “{title}” from its folder",
      "toast.alreadyThere": "“{title}” is already in “{folder}”",
      "toast.created": "Created folder “{name}”",
      "toast.renamed": "Renamed folder to “{name}”",
      "toast.deleted": "Deleted folder “{name}”",
      "toast.unavailable": "That session is not available right now.",
    }

    const CSS = `
.cf-panel, .cf-backdrop, .cf-toast {
  --cf-border: var(--dsw-alias-border-l1);
  --cf-text: var(--dsw-alias-label-primary);
  --cf-muted: var(--dsw-alias-label-secondary);
  --cf-accent: var(--dsw-alias-brand-primary);
}
.cf-panel {
  position: relative;
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  background: var(--dsw-alias-bg-base);
  color: var(--cf-text);
  font: inherit;
}
.cf-panel *, .cf-panel *::before, .cf-panel *::after,
.cf-backdrop *, .cf-backdrop *::before, .cf-backdrop *::after { box-sizing: border-box; }
.cf-panel button, .cf-panel input, .cf-backdrop button, .cf-backdrop input { font: inherit; }
.cf-panel button:focus-visible, .cf-panel input:focus-visible,
.cf-backdrop button:focus-visible, .cf-backdrop input:focus-visible {
  outline: 2px solid var(--cf-accent);
  outline-offset: 2px;
}
.cf-inner { width: min(1120px, 100%); margin: 0 auto; padding: 32px 36px 64px; }
.cf-head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 16px 24px; }
.cf-head-copy { min-width: 0; }
.cf-eyebrow { margin-bottom: 5px; font-size: 10.5px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: var(--cf-muted); }
.cf-title { margin: 0; font-size: 24px; line-height: 1.25; font-weight: 600; letter-spacing: -.01em; }
.cf-subtitle { max-width: 650px; margin: 7px 0 0; font-size: 13px; line-height: 1.65; color: var(--cf-muted); }
.cf-primary {
  display: inline-flex; flex: none; align-items: center; gap: 7px;
  height: 34px; padding: 0 14px; border: 1px solid transparent; border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-button-primary-fill); color: var(--dsw-alias-label-primary-foreground);
  font-size: 12.5px; font-weight: 500; cursor: pointer; white-space: nowrap;
}
.cf-primary:hover { background: var(--dsw-alias-button-primary-hover); }
.cf-primary:disabled { cursor: default; opacity: .45; }
.cf-workspaces { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
.cf-workspace {
  display: inline-flex; align-items: center; gap: 8px; max-width: 300px;
  height: 32px; padding: 0 12px; border: 1px solid var(--cf-border); border-radius: 999px;
  background: transparent; color: var(--cf-muted); font-size: 12.5px; cursor: pointer;
}
.cf-workspace:hover { background: var(--dsw-alias-bg-layer-1); color: var(--cf-text); }
.cf-workspace.is-active {
  border-color: color-mix(in srgb, var(--cf-accent) 45%, var(--cf-border));
  background: var(--dsw-alias-bg-layer-1); color: var(--cf-text);
}
.cf-workspace-dot { width: 6px; height: 6px; flex: none; border-radius: 50%; background: currentColor; opacity: .45; }
.cf-workspace.is-active .cf-workspace-dot { background: var(--cf-accent); opacity: 1; }
.cf-workspace-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cf-workspace-count {
  flex: none; min-width: 18px; padding: 1px 5px; border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2); color: var(--cf-muted);
  font-size: 10.5px; line-height: 15px; text-align: center;
}
.cf-summary { margin-top: 14px; font-size: 11.5px; color: var(--cf-muted); }
.cf-board { display: grid; grid-template-columns: minmax(220px, 300px) minmax(0, 1fr); gap: 22px; margin-top: 12px; align-items: start; }
.cf-column { overflow: hidden; border: 1px solid var(--cf-border); border-radius: var(--dsw-radius-lg); background: var(--dsw-alias-bg-layer-1); }
.cf-column-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 14px 9px; }
.cf-column-title { font-size: 10.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--cf-muted); }
.cf-count { min-width: 20px; padding: 1px 7px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); color: var(--cf-muted); font-size: 10.5px; line-height: 17px; text-align: center; }
.cf-list { display: flex; flex-direction: column; gap: 2px; min-height: 104px; padding: 0 8px 10px; border-radius: var(--dsw-radius-md); }
.cf-list.is-drop { background: color-mix(in srgb, var(--cf-accent) 8%, transparent); }
.cf-list.is-drop .cf-empty { border-color: color-mix(in srgb, var(--cf-accent) 55%, var(--cf-border)); }
.cf-folders { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; align-items: start; }
.cf-folder {
  display: flex; flex-direction: column; min-height: 150px;
  border: 1px solid var(--cf-border); border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1);
  transition: border-color .15s ease, background .15s ease;
}
.cf-folder.is-drop {
  border-color: var(--cf-accent);
  background: color-mix(in srgb, var(--cf-accent) 7%, var(--dsw-alias-bg-layer-1));
}
.cf-folder-head { display: flex; align-items: center; gap: 8px; min-width: 0; padding: 11px 10px 7px 13px; }
.cf-folder-glyph { flex: none; color: var(--cf-accent); }
.cf-folder-name { flex: 1; min-width: 0; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; font-weight: 600; }
.cf-folder-count { flex: none; }
.cf-menu-wrap { position: relative; z-index: 1; flex: none; }
.cf-icon-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 26px; height: 26px; padding: 0; border: 0; border-radius: 7px;
  background: transparent; color: var(--cf-muted); cursor: pointer;
}
.cf-icon-btn:hover { background: var(--dsw-alias-bg-layer-2); color: var(--cf-text); }
.cf-menu-button { opacity: 0; }
.cf-folder:hover .cf-menu-button, .cf-folder:focus-within .cf-menu-button,
.cf-menu-button[aria-expanded="true"] { opacity: 1; }
.cf-menu {
  position: absolute; top: 30px; right: 0; z-index: 30;
  min-width: 156px; padding: 4px; border: 1px solid var(--cf-border); border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-overlay);
  box-shadow: 0 10px 30px color-mix(in srgb, #000 18%, transparent);
}
.cf-menu-item {
  display: flex; align-items: center; gap: 8px; width: 100%; height: 30px; padding: 0 8px;
  border: 0; border-radius: 7px; background: transparent; color: var(--cf-text);
  font-size: 12px; text-align: left; cursor: pointer;
}
.cf-menu-item:hover { background: var(--dsw-alias-bg-layer-2); }
.cf-menu-item.is-danger { color: var(--dsw-alias-state-error-primary); }
.cf-action-layer { position: fixed; inset: 0; z-index: 1250; }
.cf-action-menu {
  position: fixed; z-index: 1260; min-width: 176px; padding: 4px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-overlay);
  box-shadow: 0 10px 30px color-mix(in srgb, #000 18%, transparent);
}
.cf-action-menu .cf-menu-item { color: var(--dsw-alias-label-primary); }
.cf-action-menu .cf-menu-item:hover { background: var(--dsw-alias-bg-layer-2); }
.cf-action-menu .cf-menu-item.is-danger { color: var(--dsw-alias-state-error-primary); }
.cf-folder-body { flex: 1; display: flex; flex-direction: column; gap: 2px; padding: 0 8px 9px; border-radius: var(--dsw-radius-md); }
.cf-folder-body.is-drop { background: color-mix(in srgb, var(--cf-accent) 9%, transparent); }
.cf-session { display: flex; align-items: center; gap: 2px; min-width: 0; border-radius: 8px; }
.cf-session:hover { background: var(--dsw-alias-bg-layer-2); }
.cf-session[draggable="true"] { cursor: grab; }
.cf-session[draggable="true"]:active { cursor: grabbing; }
.cf-session-open {
  display: flex; flex: 1; align-items: center; gap: 7px; min-width: 0;
  height: 34px; padding: 0 4px 0 9px; border: 0; border-radius: 8px;
  background: transparent; color: var(--cf-text); text-align: left; cursor: pointer;
}
.cf-dot { width: 6px; height: 6px; flex: none; border-radius: 50%; background: transparent; }
.cf-dot.is-running {
  background: var(--dsw-alias-state-success-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 18%, transparent);
  animation: cf-pulse 1.6s ease-in-out infinite;
}
.cf-session-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12.5px; }
.cf-session-time { flex: none; color: var(--cf-muted); font-size: 10.5px; }
.cf-row-action { width: 24px; height: 24px; opacity: 0; }
.cf-session:hover .cf-row-action, .cf-session:focus-within .cf-row-action { opacity: 1; }
.cf-empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px;
  min-height: 88px; margin: 3px 2px 2px; padding: 16px 12px; border: 1px dashed var(--cf-border); border-radius: var(--dsw-radius-md);
  color: var(--cf-muted); font-size: 11.5px; line-height: 1.45; text-align: center;
}
.cf-empty-title { color: var(--cf-text); font-size: 12px; font-weight: 500; }
.cf-empty-glyph { color: var(--cf-muted); opacity: .65; }
.cf-new-card {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
  min-height: 150px; padding: 16px; border: 1px dashed var(--cf-border); border-radius: var(--dsw-radius-lg);
  background: transparent; color: var(--cf-muted); font-size: 12px; cursor: pointer;
}
.cf-new-card:hover { border-color: color-mix(in srgb, var(--cf-accent) 55%, var(--cf-border)); color: var(--cf-text); }
.cf-new-card .cf-plus { color: var(--cf-accent); }
.cf-board-empty {
  grid-column: 1 / -1; display: flex; flex-direction: column; align-items: center; gap: 6px;
  padding: 30px 20px 18px; border: 1px dashed var(--cf-border); border-radius: var(--dsw-radius-lg);
  color: var(--cf-muted); font-size: 12px; text-align: center;
}
.cf-board-empty strong { color: var(--cf-text); font-size: 13px; font-weight: 600; }
.cf-loading { display: flex; align-items: center; justify-content: center; min-height: 240px; color: var(--cf-muted); font-size: 12.5px; }
.cf-zero { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; min-height: 360px; padding: 24px; text-align: center; }
.cf-zero-glyph { display: inline-flex; color: var(--cf-accent); opacity: .75; }
.cf-zero h2 { margin: 4px 0 0; font-size: 16px; font-weight: 600; }
.cf-zero p { max-width: 360px; margin: 0; color: var(--cf-muted); font-size: 12.5px; line-height: 1.6; }
.cf-footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; margin-top: 30px; padding-top: 14px; border-top: 1px solid var(--cf-border); color: var(--cf-muted); font-size: 11px; }
.cf-status { display: inline-flex; align-items: center; gap: 6px; flex: none; }
.cf-status-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--dsw-alias-state-success-primary); }
.cf-status-dot.is-local { background: var(--dsw-alias-state-warn-primary); }
.cf-toast {
  position: fixed; left: 50%; bottom: 30px; z-index: 1200;
  max-width: min(460px, calc(100vw - 40px)); padding: 9px 15px;
  border: 1px solid var(--cf-border); border-radius: 999px;
  background: var(--dsw-alias-bg-overlay); color: var(--cf-text);
  box-shadow: 0 10px 34px color-mix(in srgb, #000 22%, transparent);
  font-size: 12px; line-height: 1.4; text-align: center; pointer-events: none;
  transform: translateX(-50%);
  animation: cf-toast-in .16s ease-out;
}
.cf-backdrop {
  position: fixed; inset: 0; z-index: 1150; display: flex; align-items: center; justify-content: center;
  padding: 24px; background: var(--dsw-alias-bg-mask-1);
}
.cf-dialog {
  width: min(430px, 100%); max-height: calc(100vh - 48px); overflow-y: auto;
  padding: 22px; border: 1px solid var(--cf-border); border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-layer-1); color: var(--cf-text);
  box-shadow: 0 24px 70px color-mix(in srgb, #000 30%, transparent);
}
.cf-dialog-title { margin: 0 0 8px; font-size: 16px; line-height: 1.35; font-weight: 600; }
.cf-dialog-hint { margin: 0 0 16px; color: var(--cf-muted); font-size: 12px; line-height: 1.6; }
.cf-form-error { margin: 8px 0 0; color: var(--dsw-alias-state-error-primary); font-size: 11.5px; line-height: 1.4; }
.cf-input {
  width: 100%; height: 38px; padding: 0 11px; border: 1px solid var(--cf-border); border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-base); color: var(--cf-text); font-size: 13px;
}
.cf-input:focus { border-color: var(--cf-accent); }
.cf-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 20px; }
.cf-btn {
  display: inline-flex; align-items: center; justify-content: center; height: 32px; padding: 0 14px;
  border: 1px solid var(--cf-border); border-radius: var(--dsw-radius-sm); background: transparent;
  color: var(--cf-text); font-size: 12.5px; cursor: pointer;
}
.cf-btn:hover { background: var(--dsw-alias-bg-layer-2); }
.cf-btn.is-primary {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}
.cf-btn.is-primary:hover { background: var(--dsw-alias-button-primary-hover); }
.cf-btn.is-danger {
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 45%, var(--cf-border));
  background: transparent;
  color: var(--dsw-alias-state-error-primary);
}
.cf-btn.is-danger:hover { background: var(--dsw-alias-interactive-bg-hover-danger); }
.cf-choice-list { display: flex; flex-direction: column; gap: 4px; max-height: 320px; overflow-y: auto; margin-top: 4px; }
.cf-choice {
  display: flex; align-items: center; gap: 9px; width: 100%; min-height: 36px; padding: 6px 8px;
  border: 1px solid transparent; border-radius: var(--dsw-radius-sm); background: transparent;
  color: var(--cf-text); font-size: 12.5px; text-align: left; cursor: pointer;
}
.cf-choice:hover { background: var(--dsw-alias-bg-layer-2); }
.cf-choice.is-current { border-color: color-mix(in srgb, var(--cf-accent) 40%, var(--cf-border)); }
.cf-choice-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cf-choice-meta { flex: none; color: var(--cf-muted); font-size: 10.5px; }
.cf-badge { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; color: var(--dsw-alias-label-secondary); }
.cf-hover-line { display: flex; align-items: center; gap: 5px; min-width: 0; color: var(--dsw-alias-label-secondary); font-size: 11px; }
.cf-hover-line span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
[data-row-key^="workspace:"][data-cf-drop] {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent) !important;
  box-shadow: inset 2px 0 0 var(--dsw-alias-brand-primary) !important;
}
@keyframes cf-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .45; } }
@keyframes cf-toast-in { from { opacity: 0; transform: translate(-50%, 6px); } to { opacity: 1; transform: translate(-50%, 0); } }
@media (max-width: 860px) {
  .cf-inner { padding: 24px 20px 52px; }
  .cf-board { grid-template-columns: 1fr; }
}
@media (hover: none) {
  .cf-menu-button, .cf-row-action { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .cf-panel *, .cf-panel *::before, .cf-panel *::after { animation: none !important; transition: none !important; }
}
`

    function FolderGlyph(props) {
      return h('svg', {
        width: props.size || 16,
        height: props.size || 16,
        viewBox: '0 0 24 24',
        fill: 'none',
        className: props.className,
        'aria-hidden': 'true',
        focusable: 'false',
      },
      h('path', {
        d: 'M3.5 7.25c0-1.1.9-2 2-2h4.1l1.75 2h7.15c1.1 0 2 .9 2 2v8.5c0 1.1-.9 2-2 2h-13c-1.1 0-2-.9-2-2V7.25Z',
        fill: 'currentColor',
        opacity: '0.16',
      }),
      h('path', {
        d: 'M3.5 7.25c0-1.1.9-2 2-2h4.1l1.75 2h7.15c1.1 0 2 .9 2 2v8.5c0 1.1-.9 2-2 2h-13c-1.1 0-2-.9-2-2V7.25Z',
        stroke: 'currentColor',
        strokeWidth: '1.8',
        strokeLinejoin: 'round',
      }),
      h('path', {
        d: 'M8.25 12.25h7.5M8.25 15.5h4.5',
        stroke: 'currentColor',
        strokeWidth: '1.6',
        strokeLinecap: 'round',
      }))
    }

    function FolderPlusGlyph(props) {
      return h('svg', { width: props.size || 14, height: props.size || 14, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'M3.5 7.25c0-1.1.9-2 2-2h4.1l1.75 2h7.15c1.1 0 2 .9 2 2v8.5c0 1.1-.9 2-2 2h-13c-1.1 0-2-.9-2-2V7.25Z', stroke: 'currentColor', strokeWidth: '1.8', strokeLinejoin: 'round' }),
        h('path', { d: 'M16.5 11v6M13.5 14h6', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round' }))
    }

    function PlusGlyph(props) {
      return h('svg', { width: props.size || 15, height: props.size || 15, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'M12 5v14M5 12h14', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round' }))
    }

    function PencilGlyph(props) {
      return h('svg', { width: props.size || 14, height: props.size || 14, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'm4.5 19.5 4.2-1 10-10a2.12 2.12 0 0 0-3-3l-10 10-1.2 4.2Z', stroke: 'currentColor', strokeWidth: '1.7', strokeLinejoin: 'round' }),
        h('path', { d: 'm14.2 7.1 2.7 2.7', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round' }))
    }

    function TrashGlyph(props) {
      return h('svg', { width: props.size || 14, height: props.size || 14, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'M4 7h16M9.5 7V4.8h5V7M6.5 7l.9 12h9.2l.9-12M10 10.8v4.7M14 10.8v4.7', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function MoreGlyph(props) {
      return h('svg', { width: props.size || 15, height: props.size || 15, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true', focusable: 'false' },
        h('circle', { cx: '12', cy: '5.5', r: '1.6' }),
        h('circle', { cx: '12', cy: '12', r: '1.6' }),
        h('circle', { cx: '12', cy: '18.5', r: '1.6' }))
    }

    function XGlyph(props) {
      return h('svg', { width: props.size || 13, height: props.size || 13, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'M6.5 6.5l11 11M17.5 6.5l-11 11', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round' }))
    }

    function CheckGlyph(props) {
      return h('svg', { width: props.size || 14, height: props.size || 14, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'm5 12.5 4.3 4.3L19 7', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function FolderNavIcon(props) {
      return h('span', { style: { display: 'inline-flex', color: props.active ? 'var(--dsw-alias-brand-primary)' : 'currentColor' } },
        h(FolderGlyph, { size: props.size || 18 }))
    }

    function FolderNewContextIcon() {
      return h(FolderPlusGlyph, { size: 16 })
    }

    function FolderMoveContextIcon() {
      return h(FolderGlyph, { size: 16 })
    }

    function basename(value) {
      const parts = String(value || '').split(/[\\/]+/).filter(Boolean)
      return parts.length > 0 ? parts[parts.length - 1] : ''
    }

    function workspaceLabel(workspace, t) {
      const title = typeof workspace.title === 'string' ? workspace.title.trim() : ''
      return title || basename(workspace.path) || t('workspace.untitled')
    }

    function sessionTitle(session, t) {
      const title = typeof session.title === 'string' ? session.title.trim() : ''
      if (title) return title
      const display = typeof session.displayTitle === 'string' ? session.displayTitle.trim() : ''
      return display || t('session.untitled')
    }

    function formatUpdated(value) {
      if (!Number.isFinite(value)) return ''
      const date = new Date(value)
      const now = new Date()
      if (date.toDateString() === now.toDateString()) {
        return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
      }
      return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    }

    function byUpdated(a, b) {
      return (b.updatedAt || 0) - (a.updatedAt || 0)
    }

    const FOLDER_WORKSPACE_PREFIX = 'cf-folder:'

    function folderWorkspaceId(folderId) {
      return FOLDER_WORKSPACE_PREFIX + folderId
    }

    function isFolderWorkspaceId(workspaceId) {
      return typeof workspaceId === 'string' && workspaceId.startsWith(FOLDER_WORKSPACE_PREFIX)
    }

    function folderIdOfWorkspace(workspaceId) {
      return workspaceId.slice(FOLDER_WORKSPACE_PREFIX.length)
    }

    function folderWorkspacePath(workspacePath) {
      const base = String(workspacePath || '').replace(/[\\/]+$/, '')
      return base + '/.'
    }

    function mapFolderWorkspaces(real, folders) {
      const byWorkspace = new Map()
      for (const folder of folders) {
        const list = byWorkspace.get(folder.workspaceId)
        if (list === undefined) byWorkspace.set(folder.workspaceId, [folder])
        else list.push(folder)
      }
      const assigned = new Set()
      for (const folder of folders) {
        for (const sessionId of folder.sessionIds) assigned.add(sessionId)
      }
      const items = []
      for (const workspace of real.items) {
        const members = workspace.sessionIds
        items.push({
          ...workspace,
          sessionIds: members.filter(sessionId => !assigned.has(sessionId)),
        })
        for (const folder of byWorkspace.get(workspace.workspaceId) ?? []) {
          const folderMembers = folder.sessionIds.filter(sessionId => members.includes(sessionId))
          const createdAt = new Date(folder.createdAt || Date.now()).toISOString()
          items.push({
            workspaceId: folderWorkspaceId(folder.id),
            path: folderWorkspacePath(workspace.path),
            title: folder.name,
            sessionIds: folderMembers,
            createdAt,
            updatedAt: createdAt,
          })
        }
      }
      return { ...real, items }
    }

    function createValueStore(initial) {
      let value = initial
      const listeners = new Set()
      return {
        getSnapshot() { return value },
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        set(next) {
          value = next
          for (const listener of [...listeners]) listener()
        },
      }
    }

    function useValue(source) {
      return React.useSyncExternalStore(source.subscribe, source.getSnapshot, source.getSnapshot)
    }

    function makeFolderId() {
      return 'f_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8)
    }

    function normalizeFolders(input) {
      if (!Array.isArray(input)) return []
      const folders = []
      const seen = new Set()
      for (const raw of input.slice(0, 1000)) {
        if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) continue
        const id = typeof raw.id === 'string' ? raw.id : ''
        const workspaceId = typeof raw.workspaceId === 'string' ? raw.workspaceId : ''
        const name = typeof raw.name === 'string' ? raw.name.trim() : ''
        if (!/^[A-Za-z0-9_-]{1,80}$/.test(id) || seen.has(id)) continue
        if (workspaceId === '' || name === '' || name.length > MAX_NAME) continue
        const sessionIds = Array.isArray(raw.sessionIds)
          ? [...new Set(raw.sessionIds.filter(value => typeof value === 'string' && value !== '').slice(0, 5000))]
          : []
        seen.add(id)
        folders.push({
          id,
          workspaceId,
          name,
          createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now(),
          sessionIds,
        })
      }
      return folders
    }

    function readLocal() {
      try {
        const raw = window.localStorage.getItem(LS_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        return normalizeFolders(parsed && parsed.folders)
      } catch (error) {
        console.warn('[conversation-folders] could not read browser storage', error)
        return []
      }
    }

    function writeLocal(folders) {
      try {
        window.localStorage.setItem(LS_KEY, JSON.stringify({ version: 1, folders }))
      } catch (error) {
        console.warn('[conversation-folders] could not write browser storage', error)
      }
    }

    function hasPendingLocalChange() {
      try {
        return window.localStorage.getItem(LS_PENDING_KEY) === '1'
      } catch {
        return false
      }
    }

    function setPendingLocalChange(pending) {
      try {
        if (pending) window.localStorage.setItem(LS_PENDING_KEY, '1')
        else window.localStorage.removeItem(LS_PENDING_KEY)
      } catch {
        // The host remains authoritative when this flag cannot be stored.
      }
    }

    function readLastWorkspace() {
      try {
        return window.localStorage.getItem(LS_WORKSPACE_KEY) || ''
      } catch {
        return ''
      }
    }

    function writeLastWorkspace(workspaceId) {
      try {
        window.localStorage.setItem(LS_WORKSPACE_KEY, workspaceId)
      } catch {
        // Selection persistence is best-effort.
      }
    }

    function cleanFolder(folder) {
      return {
        id: folder.id,
        workspaceId: folder.workspaceId,
        name: folder.name,
        createdAt: folder.createdAt,
        sessionIds: [...folder.sessionIds],
      }
    }

    function createStore() {
      const listeners = new Set()
      let snapshot = { version: 1, folders: readLocal(), ready: false, transport: 'local' }
      let saveChain = Promise.resolve()
      let hydrateController = null
      let hydrateTimer = 0
      let hydrateAttempts = 0
      let started = false
      let revision = 0

      function emit() {
        for (const listener of [...listeners]) listener()
      }

      function persist() {
        const body = JSON.stringify({ version: 1, folders: snapshot.folders.map(cleanFolder) })
        const savedRevision = revision
        saveChain = saveChain.then(async () => {
          try {
            const response = await fetch(ROUTE, {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body,
            })
            if (!response.ok) throw new Error('HTTP ' + response.status)
            const payload = await response.json().catch(() => null)
            if (!payload || payload.ok !== true) throw new Error('The host rejected the folder state')
            if (savedRevision === revision) setPendingLocalChange(false)
            if (snapshot.transport !== 'host') {
              snapshot = { ...snapshot, transport: 'host' }
              emit()
            }
          } catch (error) {
            console.warn('[conversation-folders] could not save to the host', error)
            setPendingLocalChange(true)
            if (snapshot.transport !== 'local') {
              snapshot = { ...snapshot, transport: 'local' }
              emit()
            }
          }
        })
      }

      function commit(folders) {
        revision += 1
        snapshot = { ...snapshot, folders }
        writeLocal(folders)
        // Mark the change pending before the request starts: closing the page
        // before the response must still replay this state on the next load.
        setPendingLocalChange(true)
        emit()
        persist()
      }

      function onStorage(event) {
        if (event.key !== LS_KEY) return
        snapshot = { ...snapshot, folders: readLocal(), ready: true }
        emit()
      }

      async function hydrate() {
        const controller = new AbortController()
        hydrateController = controller
        const timer = window.setTimeout(() => controller.abort(), 2500)
        try {
          const response = await fetch(ROUTE, {
            method: 'GET',
            headers: { accept: 'application/json' },
            cache: 'no-store',
            signal: controller.signal,
          })
          if (!response.ok) throw new Error('HTTP ' + response.status)
          const payload = await response.json()
          if (!payload || payload.ok !== true || !payload.data) throw new Error('The host returned no folder state')
          const folders = normalizeFolders(payload.data.folders)
          const pending = hasPendingLocalChange()
          if (pending) {
            // A failed save must not be replaced by host state that predates it;
            // push this browser's complete state back once the host is reachable.
            snapshot = { ...snapshot, ready: true, transport: 'local' }
            emit()
            persist()
            return
          }
          snapshot = { version: 1, folders, ready: true, transport: 'host' }
          writeLocal(folders)
          hydrateAttempts = 0
          emit()
        } catch {
          snapshot = { ...snapshot, ready: true }
          emit()
          // The client can start before the freshly enabled host route is
          // listening; retry briefly instead of treating the host as empty.
          if (started && hydrateAttempts < 2) {
            hydrateAttempts += 1
            hydrateTimer = window.setTimeout(() => {
              hydrateTimer = 0
              void hydrate()
            }, 900)
          }
        } finally {
          window.clearTimeout(timer)
          if (hydrateController === controller) hydrateController = null
        }
      }

      return {
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        getSnapshot() {
          return snapshot
        },
        start() {
          if (started) return
          started = true
          hydrateAttempts = 0
          window.addEventListener('storage', onStorage)
          void hydrate()
        },
        stop() {
          started = false
          window.removeEventListener('storage', onStorage)
          if (hydrateTimer) {
            window.clearTimeout(hydrateTimer)
            hydrateTimer = 0
          }
          hydrateController?.abort()
        },
        createFolder(workspaceId, name) {
          const folder = {
            id: makeFolderId(),
            workspaceId,
            name: name.trim(),
            createdAt: Date.now(),
            sessionIds: [],
          }
          commit([...snapshot.folders, folder])
          return folder
        },
        renameFolder(id, name) {
          let updated
          const folders = snapshot.folders.map((folder) => {
            if (folder.id !== id) return folder
            updated = { ...folder, name: name.trim() }
            return updated
          })
          if (updated) commit(folders)
          return updated
        },
        removeFolder(id) {
          const target = snapshot.folders.find(folder => folder.id === id)
          if (!target) return undefined
          commit(snapshot.folders.filter(folder => folder.id !== id))
          return target
        },
        assign(sessionId, folderId) {
          let target
          let changed = false
          const folders = snapshot.folders.map((folder) => {
            const hasSession = folder.sessionIds.includes(sessionId)
            if (folder.id === folderId) {
              target = folder
              if (hasSession) return folder
              changed = true
              target = { ...folder, sessionIds: [...folder.sessionIds, sessionId] }
              return target
            }
            if (!hasSession) return folder
            changed = true
            return { ...folder, sessionIds: folder.sessionIds.filter(value => value !== sessionId) }
          })
          if (target && changed) commit(folders)
          return target
        },
        unassign(sessionId) {
          let changed = false
          const folders = snapshot.folders.map((folder) => {
            if (!folder.sessionIds.includes(sessionId)) return folder
            changed = true
            return { ...folder, sessionIds: folder.sessionIds.filter(value => value !== sessionId) }
          })
          if (changed) commit(folders)
        },
      }
    }

    function useFolders(store) {
      return React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
    }

    function findFolder(folders, sessionId) {
      return folders.find(folder => folder.sessionIds.includes(sessionId))
    }

    function pickWorkspace(workspaces, sessions, archived) {
      let best = workspaces[0]
      let bestTime = -1
      for (const workspace of workspaces) {
        for (const id of workspace.sessionIds) {
          const session = sessions.byId[id]
          if (!session || session.blank || archived.has(id)) continue
          if ((session.updatedAt || 0) > bestTime) {
            bestTime = session.updatedAt || 0
            best = workspace
          }
        }
      }
      return best ? best.workspaceId : ''
    }

    function IconButton(props) {
      return h('button', {
        type: 'button',
        className: 'cf-icon-btn ' + (props.className || ''),
        'aria-label': props.label,
        title: props.label,
        onClick: props.onClick,
      }, props.children)
    }

    function FolderMenu(props) {
      const [open, setOpen] = React.useState(false)
      const wrapRef = React.useRef(null)
      React.useEffect(() => {
        if (!open) return undefined
        function onPointerDown(event) {
          if (wrapRef.current && !wrapRef.current.contains(event.target)) setOpen(false)
        }
        function onKeyDown(event) {
          if (event.key === 'Escape') setOpen(false)
        }
        document.addEventListener('pointerdown', onPointerDown)
        document.addEventListener('keydown', onKeyDown)
        return () => {
          document.removeEventListener('pointerdown', onPointerDown)
          document.removeEventListener('keydown', onKeyDown)
        }
      }, [open])
      return h('div', { className: 'cf-menu-wrap', ref: wrapRef },
        h('button', {
          type: 'button',
          className: 'cf-icon-btn cf-menu-button',
          'aria-label': props.t('menu.more'),
          'aria-expanded': open ? 'true' : 'false',
          title: props.t('menu.more'),
          onClick: () => setOpen(value => !value),
        }, h(MoreGlyph)),
        open && h('div', { className: 'cf-menu' },
          h('button', {
            type: 'button',
            className: 'cf-menu-item',
            onClick: () => { setOpen(false); props.onRename() },
          }, h(PencilGlyph), props.t('folder.rename')),
          h('button', {
            type: 'button',
            className: 'cf-menu-item is-danger',
            onClick: () => { setOpen(false); props.onDelete() },
          }, h(TrashGlyph), props.t('folder.delete'))))
    }

    function DialogFrame(props) {
      const titleId = React.useId()
      const panelRef = React.useRef(null)
      React.useEffect(() => {
        const previous = document.activeElement
        const panel = panelRef.current
        if (panel && !panel.contains(document.activeElement)) {
          const first = panel.querySelector('input, button:not([disabled])')
          if (first) first.focus()
        }
        return () => {
          if (previous && typeof previous.focus === 'function') previous.focus()
        }
      }, [])
      React.useEffect(() => {
        function onKeyDown(event) {
          if (event.key === 'Escape') {
            event.preventDefault()
            props.onClose()
            return
          }
          if (event.key !== 'Tab') return
          const panel = panelRef.current
          if (!panel) return
          const focusable = [...panel.querySelectorAll('button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')]
            .filter(element => element.offsetParent !== null)
          if (focusable.length === 0) return
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }
        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
      }, [props.onClose])
      return h('div', {
        className: 'cf-backdrop',
        onPointerDown: (event) => { if (event.target === event.currentTarget) props.onClose() },
      }, h('div', {
        ref: panelRef,
        className: 'cf-dialog',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': titleId,
      }, h('h2', { id: titleId, className: 'cf-dialog-title' }, props.title), props.children))
    }

    function NameDialog(props) {
      const [value, setValue] = React.useState(props.initialName || '')
      const [error, setError] = React.useState('')
      const inputRef = React.useRef(null)
      const inputId = React.useId()
      React.useEffect(() => {
        const input = inputRef.current
        if (!input) return
        input.focus()
        input.select()
      }, [])
      function submit(event) {
        event.preventDefault()
        const name = value.trim()
        if (!name) { setError(props.t('error.empty')); return }
        if (name.length > MAX_NAME) { setError(props.t('error.tooLong')); return }
        const collapsed = name.toLocaleLowerCase()
        if (props.existingNames.some(existing => existing.toLocaleLowerCase() === collapsed)) {
          setError(props.t('error.duplicate'))
          return
        }
        const failure = props.onSubmit(name)
        if (failure) setError(failure)
      }
      return h(DialogFrame, { title: props.title, onClose: props.onClose },
        h('form', { onSubmit: submit },
          h('p', { className: 'cf-dialog-hint' }, props.hint),
          h('label', { htmlFor: inputId, style: { display: 'block', marginBottom: '6px', fontSize: '11.5px', color: 'var(--dsw-alias-label-secondary)' } }, props.t('folder.nameLabel')),
          h('input', {
            ref: inputRef,
            id: inputId,
            className: 'cf-input',
            value,
            maxLength: MAX_NAME,
            placeholder: props.t('folder.namePlaceholder'),
            onChange: (event) => { setValue(event.target.value); if (error) setError('') },
          }),
          error ? h('p', { className: 'cf-form-error', role: 'alert' }, error) : null,
          h('div', { className: 'cf-actions' },
            h('button', { type: 'button', className: 'cf-btn', onClick: props.onClose }, props.t('common.cancel')),
            h('button', { type: 'submit', className: 'cf-btn is-primary' }, props.submitLabel || props.t('common.save')))))
    }

    function ConfirmDialog(props) {
      return h(DialogFrame, { title: props.title, onClose: props.onClose },
        h('p', { className: 'cf-dialog-hint' }, props.body),
        h('div', { className: 'cf-actions' },
          h('button', { type: 'button', className: 'cf-btn', onClick: props.onClose }, props.t('common.cancel')),
          h('button', { type: 'button', className: 'cf-btn is-danger', onClick: props.onConfirm }, props.confirmLabel || props.t('common.delete'))))
    }

    function FolderDialogHost(props) {
      const request = useValue(props.dialogStore)
      const snapshot = useFolders(props.folderStore)
      const t = props.t
      if (!request) return null
      if (request.kind === 'create') {
        const existingNames = snapshot.folders
          .filter(folder => folder.workspaceId === request.workspaceId)
          .map(folder => folder.name)
        return h(NameDialog, {
          key: 'create:' + request.workspaceId,
          title: t('folder.createTitle'),
          hint: t('folder.createHint'),
          existingNames,
          submitLabel: t('common.create'),
          onSubmit: (name) => {
            const folder = props.folderStore.createFolder(request.workspaceId, name)
            if (request.sessionId) props.folderStore.assign(request.sessionId, folder.id)
            props.dialogStore.set(null)
            return ''
          },
          onClose: () => props.dialogStore.set(null),
          t,
        })
      }
      if (request.kind === 'rename') {
        const folder = snapshot.folders.find(candidate => candidate.id === request.folderId)
        if (!folder) return null
        const existingNames = snapshot.folders
          .filter(candidate => candidate.workspaceId === folder.workspaceId && candidate.id !== folder.id)
          .map(candidate => candidate.name)
        return h(NameDialog, {
          key: 'rename:' + folder.id,
          title: t('folder.renameTitle'),
          hint: t('folder.renameHint'),
          initialName: folder.name,
          existingNames,
          submitLabel: t('common.save'),
          onSubmit: (name) => {
            props.folderStore.renameFolder(folder.id, name)
            props.dialogStore.set(null)
            return ''
          },
          onClose: () => props.dialogStore.set(null),
          t,
        })
      }
      if (request.kind === 'delete') {
        const folder = snapshot.folders.find(candidate => candidate.id === request.folderId)
        if (!folder) return null
        const count = folder.sessionIds.length
        return h(ConfirmDialog, {
          title: t('folder.deleteTitle'),
          body: count > 0
            ? t('folder.deleteBody', { name: folder.name, n: count })
            : t('folder.deleteBodyEmpty', { name: folder.name }),
          confirmLabel: t('folder.deleteConfirm'),
          onConfirm: () => {
            props.folderStore.removeFolder(folder.id)
            props.dialogStore.set(null)
          },
          onClose: () => props.dialogStore.set(null),
          t,
        })
      }
      return null
    }

    function FolderActionMenu(props) {
      const request = useValue(props.actionMenuStore)
      const snapshot = useFolders(props.folderStore)
      const t = props.t
      const firstRef = React.useRef(null)
      React.useEffect(() => {
        if (!request) return undefined
        const timer = window.setTimeout(() => firstRef.current?.focus(), 0)
        function onKeyDown(event) {
          if (event.key === 'Escape') props.actionMenuStore.set(null)
        }
        document.addEventListener('keydown', onKeyDown)
        return () => {
          window.clearTimeout(timer)
          document.removeEventListener('keydown', onKeyDown)
        }
      }, [request, props.actionMenuStore])
      if (!request) return null
      const folder = snapshot.folders.find(candidate => candidate.id === request.folderId)
      if (!folder) return null
      const width = 190
      const height = 92
      const left = Math.max(8, Math.min(request.x, window.innerWidth - width - 8))
      const top = Math.max(8, Math.min(request.y, window.innerHeight - height - 8))
      return h('div', {
        className: 'cf-action-layer',
        onPointerDown: (event) => {
          if (event.target === event.currentTarget) props.actionMenuStore.set(null)
        },
      }, h('div', {
        className: 'cf-action-menu',
        role: 'menu',
        style: { left, top },
      },
      h('button', {
        ref: firstRef,
        type: 'button',
        role: 'menuitem',
        className: 'cf-menu-item',
        onClick: () => {
          props.actionMenuStore.set(null)
          props.onRename(folder.id)
        },
      }, h(PencilGlyph, { size: 14 }), t('folder.renameMenu')),
      h('button', {
        type: 'button',
        role: 'menuitem',
        className: 'cf-menu-item is-danger',
        onClick: () => {
          props.actionMenuStore.set(null)
          props.onDelete(folder.id)
        },
      }, h(TrashGlyph, { size: 14 }), t('folder.deleteMenu'))))
    }

    function MoveDialog(props) {
      const { session, folders, currentFolderId, onPick, onClose, t } = props
      return h(DialogFrame, { title: t('move.title'), onClose },
        h('p', { className: 'cf-dialog-hint' }, t('move.subtitle', { title: sessionTitle(session, t) })),
        h('div', { className: 'cf-choice-list' },
          currentFolderId !== null && h('button', {
            type: 'button',
            className: 'cf-choice',
            onClick: () => onPick(null),
          }, h(FolderGlyph, { size: 15 }), h('span', { className: 'cf-choice-name' }, t('move.unfiled')), h(XGlyph, { size: 12 })),
          folders.map((view) => h('button', {
            type: 'button',
            key: view.folder.id,
            className: 'cf-choice' + (view.folder.id === currentFolderId ? ' is-current' : ''),
            onClick: () => onPick(view.folder.id),
          },
          h(FolderGlyph, { size: 15 }),
          h('span', { className: 'cf-choice-name' }, view.folder.name),
          h('span', { className: 'cf-choice-meta' }, String(view.sessions.length)),
          view.folder.id === currentFolderId ? h(CheckGlyph, { size: 14 }) : null)),
          folders.length === 0 && (currentFolderId === null)
            ? h('p', { className: 'cf-dialog-hint' }, t('move.empty'))
            : null),
        h('div', { className: 'cf-actions' },
          h('button', { type: 'button', className: 'cf-btn', onClick: onClose }, t('common.cancel'))))
    }

    function SessionRow(props) {
      const { session, inFolder, onOpen, onMove, onRemove, onDragEnd, t } = props
      return h('div', {
        className: 'cf-session',
        draggable: 'true',
        onDragStart: (event) => {
          event.dataTransfer.effectAllowed = 'move'
          event.dataTransfer.setData('text/plain', session.id)
        },
        onDragEnd,
      },
      h('button', {
        type: 'button',
        className: 'cf-session-open',
        title: t('session.open'),
        onClick: onOpen,
      },
      h('span', {
        className: 'cf-dot' + (session.running ? ' is-running' : ''),
        role: session.running ? 'img' : undefined,
        'aria-label': session.running ? t('session.running') : undefined,
        title: session.running ? t('session.running') : undefined,
      }),
      h('span', { className: 'cf-session-title' }, sessionTitle(session, t)),
      h('span', { className: 'cf-session-time' }, formatUpdated(session.updatedAt))),
      onMove ? h(IconButton, { label: t('session.move'), className: 'cf-row-action', onClick: onMove }, h(FolderPlusGlyph, { size: 14 })) : null,
      onRemove ? h(IconButton, { label: t('session.remove'), className: 'cf-row-action', onClick: onRemove }, h(XGlyph, { size: 13 })) : null)
    }

    function FolderCard(props) {
      const { view, isDropTarget, onDragOver, onDragLeave, onDrop, onOpen, onMove, onRemove, onRename, onDelete, onDragEnd, t } = props
      const headingId = React.useId()
      return h('section', {
        className: 'cf-folder' + (isDropTarget ? ' is-drop' : ''),
        'aria-labelledby': headingId,
        onDragOver: (event) => onDragOver(event, 'folder:' + view.folder.id),
        onDragLeave: (event) => onDragLeave(event, 'folder:' + view.folder.id),
        onDrop: (event) => onDrop(event, view.folder.id),
      },
      h('div', { className: 'cf-folder-head' },
        h('span', { className: 'cf-folder-glyph' }, h(FolderGlyph, { size: 16 })),
        h('h2', { id: headingId, className: 'cf-folder-name', title: view.folder.name }, view.folder.name),
        h('span', { className: 'cf-count cf-folder-count', 'aria-label': t('folder.sessionCount', { n: view.sessions.length }) }, String(view.sessions.length)),
        h(FolderMenu, { t, onRename, onDelete })),
      h('div', { className: 'cf-folder-body' + (isDropTarget ? ' is-drop' : '') },
        view.sessions.length === 0
          ? h('div', { className: 'cf-empty' },
            h('span', { className: 'cf-empty-glyph' }, h(FolderPlusGlyph, { size: 22 })),
            h('span', null, isDropTarget ? t('folder.drop') : t('folder.empty')))
          : view.sessions.map((session) => h(SessionRow, {
            key: session.id,
            session,
            inFolder: true,
            onOpen: () => onOpen(session.id),
            onMove: () => onMove(session.id),
            onRemove: () => onRemove(session.id),
            onDragEnd,
            t,
          }))))
    }

    function FoldersPanel(props) {
      const { store, openSession, t } = props
      const snapshot = useFolders(store)
      const workspaces = props.useWorkspaces(value => value)
      const sessions = props.useSessions(value => value)
      const [selectedWorkspaceId, setSelectedWorkspaceId] = React.useState(readLastWorkspace)
      const [dialog, setDialog] = React.useState(null)
      const [dropTarget, setDropTarget] = React.useState(null)
      const [toast, setToast] = React.useState('')
      const toastTimer = React.useRef(0)

      const showToast = React.useCallback((text) => {
        if (toastTimer.current) window.clearTimeout(toastTimer.current)
        setToast(text)
        toastTimer.current = window.setTimeout(() => {
          toastTimer.current = 0
          setToast('')
        }, 2800)
      }, [])

      React.useEffect(() => () => {
        if (toastTimer.current) window.clearTimeout(toastTimer.current)
      }, [])

      const workspaceItems = workspaces.items
      const archived = React.useMemo(() => new Set(workspaces.archivedSessionIds || []), [workspaces.archivedSessionIds])

      React.useEffect(() => {
        if (workspaceItems.length === 0) return
        if (workspaceItems.some(workspace => workspace.workspaceId === selectedWorkspaceId)) return
        const next = pickWorkspace(workspaceItems, sessions, archived)
        if (next) {
          setSelectedWorkspaceId(next)
          writeLastWorkspace(next)
        }
      }, [workspaceItems, selectedWorkspaceId, sessions, archived])

      const currentWorkspace = workspaceItems.find(workspace => workspace.workspaceId === selectedWorkspaceId) || null

      const derived = React.useMemo(() => {
        if (!currentWorkspace) {
          return { folders: [], folderViews: [], assigned: new Map(), unfiled: [], visibleCount: 0 }
        }
        const members = new Set(currentWorkspace.sessionIds)
        function visible(id) {
          const session = sessions.byId[id]
          if (!session || session.blank || archived.has(id) || !members.has(id)) return undefined
          return session
        }
        const folders = snapshot.folders.filter(folder => folder.workspaceId === currentWorkspace.workspaceId)
        const assigned = new Map()
        for (const folder of folders) {
          for (const id of folder.sessionIds) {
            if (!assigned.has(id)) assigned.set(id, folder)
          }
        }
        const unfiled = currentWorkspace.sessionIds
          .map(visible)
          .filter(Boolean)
          .filter(session => !assigned.has(session.id))
          .sort(byUpdated)
        const folderViews = folders.map(folder => ({
          folder,
          sessions: folder.sessionIds.map(visible).filter(Boolean).sort(byUpdated),
        }))
        let visibleCount = 0
        for (const id of currentWorkspace.sessionIds) {
          if (visible(id)) visibleCount += 1
        }
        return { folders, folderViews, assigned, unfiled, visibleCount }
      }, [currentWorkspace, sessions, archived, snapshot.folders])

      function selectWorkspace(workspaceId) {
        setDialog(null)
        setSelectedWorkspaceId(workspaceId)
        writeLastWorkspace(workspaceId)
      }

      function moveSession(sessionId, folderId) {
        const session = sessions.byId[sessionId]
        if (!session || session.blank) {
          showToast(t('toast.unavailable'))
          return
        }
        const owner = workspaceItems.find(workspace => workspace.sessionIds.includes(sessionId))
        if (!owner) {
          showToast(t('session.noWorkspace'))
          return
        }
        if (!currentWorkspace || owner.workspaceId !== currentWorkspace.workspaceId) {
          showToast(t('session.belongsOtherWorkspace'))
          return
        }
        if (folderId) {
          const folder = derived.folders.find(candidate => candidate.id === folderId)
          if (!folder) return
          const current = derived.assigned.get(sessionId)
          if (current && current.id === folderId) {
            showToast(t('toast.alreadyThere', { title: sessionTitle(session, t), folder: folder.name }))
            return
          }
          store.assign(sessionId, folderId)
          showToast(t('toast.moved', { title: sessionTitle(session, t), folder: folder.name }))
          return
        }
        if (!derived.assigned.has(sessionId)) return
        store.unassign(sessionId)
        showToast(t('toast.removed', { title: sessionTitle(session, t) }))
      }

      function handleDragOver(event, key) {
        if (!event.dataTransfer) return
        const types = event.dataTransfer.types
        if (!types || !Array.from(types).includes('text/plain')) return
        event.preventDefault()
        event.dataTransfer.dropEffect = 'move'
        setDropTarget(current => current === key ? current : key)
      }

      function handleDragLeave(event, key) {
        if (event.relatedTarget && event.currentTarget.contains(event.relatedTarget)) return
        setDropTarget(current => current === key ? null : current)
      }

      function handleDrop(event, folderId) {
        event.preventDefault()
        setDropTarget(null)
        const id = event.dataTransfer ? event.dataTransfer.getData('text/plain') : ''
        const session = sessions.byId[id]
        if (!session || typeof session !== 'object') return
        if (session.blank) {
          showToast(t('toast.unavailable'))
          return
        }
        moveSession(id, folderId)
      }

      function submitFolderName(mode, folderId, name) {
        if (!currentWorkspace) return t('toast.unavailable')
        if (mode === 'create') {
          const folder = store.createFolder(currentWorkspace.workspaceId, name)
          showToast(t('toast.created', { name: folder.name }))
          setDialog(null)
          return ''
        }
        const folder = store.renameFolder(folderId, name)
        if (!folder) return t('toast.unavailable')
        showToast(t('toast.renamed', { name: folder.name }))
        setDialog(null)
        return ''
      }

      function confirmDelete(folderId) {
        const folder = derived.folders.find(candidate => candidate.id === folderId)
        if (!folder) { setDialog(null); return }
        store.removeFolder(folderId)
        showToast(t('toast.deleted', { name: folder.name }))
        setDialog(null)
      }

      if (!snapshot.ready || (workspaces.phase === 'pending' && workspaceItems.length === 0)) {
        return h('section', { className: 'cf-panel', 'aria-label': t('panel.title') },
          h('div', { className: 'cf-inner' }, h('div', { className: 'cf-loading' }, t('panel.loading'))))
      }

      if (workspaces.state === 'error' && workspaceItems.length === 0) {
        return h('section', { className: 'cf-panel', 'aria-label': t('panel.title') },
          h('div', { className: 'cf-inner' },
            h('div', { className: 'cf-zero' },
              h('span', { className: 'cf-zero-glyph' }, h(FolderGlyph, { size: 46 })),
              h('h2', null, t('empty.workspaceErrorTitle')),
              h('p', null, t('empty.workspaceErrorBody')))))
      }

      if (workspaceItems.length === 0) {
        return h('section', { className: 'cf-panel', 'aria-label': t('panel.title') },
          h('div', { className: 'cf-inner' },
            h('div', { className: 'cf-zero' },
              h('span', { className: 'cf-zero-glyph' }, h(FolderGlyph, { size: 46 })),
              h('h2', null, t('empty.workspaceTitle')),
              h('p', null, t('empty.workspaceBody')))))
      }

      const renameTarget = dialog && dialog.kind === 'name' && dialog.mode === 'rename'
        ? derived.folders.find(folder => folder.id === dialog.folderId)
        : null
      const deleteTarget = dialog && dialog.kind === 'delete'
        ? derived.folders.find(folder => folder.id === dialog.folderId)
        : null
      const deleteCount = deleteTarget ? deleteTarget.sessionIds.length : 0
      const moveTarget = dialog && dialog.kind === 'move' ? sessions.byId[dialog.sessionId] : null
      const moveFolder = moveTarget ? derived.assigned.get(moveTarget.id) : null

      return h(React.Fragment, null,
        h('section', { className: 'cf-panel', 'aria-label': t('panel.title') },
          h('div', { className: 'cf-inner' },
            h('header', { className: 'cf-head' },
              h('div', { className: 'cf-head-copy' },
                h('div', { className: 'cf-eyebrow' }, t('panel.eyebrow')),
                h('h1', { className: 'cf-title' }, t('panel.title')),
                h('p', { className: 'cf-subtitle' }, t('panel.subtitle'))),
              h('button', {
                type: 'button',
                className: 'cf-primary',
                disabled: !currentWorkspace,
                onClick: () => setDialog({ kind: 'name', mode: 'create' }),
              }, h(PlusGlyph), t('folder.new'))),
            h('div', { className: 'cf-workspaces', role: 'group', 'aria-label': t('workspace.label') },
              workspaceItems.map((workspace) => {
                const sessionCount = workspace.sessionIds.filter(id => {
                  const session = sessions.byId[id]
                  return session && !session.blank && !archived.has(id)
                }).length
                return h('button', {
                  type: 'button',
                  key: workspace.workspaceId,
                  className: 'cf-workspace' + (workspace.workspaceId === selectedWorkspaceId ? ' is-active' : ''),
                  'aria-pressed': workspace.workspaceId === selectedWorkspaceId,
                  title: workspace.path,
                  onClick: () => selectWorkspace(workspace.workspaceId),
                },
                h('span', { className: 'cf-workspace-dot' }),
                h('span', { className: 'cf-workspace-name' }, workspaceLabel(workspace, t)),
                h('span', { className: 'cf-workspace-count', 'aria-label': t('folder.sessionCount', { n: sessionCount }) }, String(sessionCount)))
              })),
            h('div', { className: 'cf-summary' }, t('summary.line', {
              folders: derived.folders.length,
              sessions: derived.visibleCount,
            })),
            h('div', { className: 'cf-board' },
              h('section', {
                className: 'cf-column',
                'aria-label': t('unfiled.title'),
                onDragOver: (event) => handleDragOver(event, 'unfiled'),
                onDragLeave: (event) => handleDragLeave(event, 'unfiled'),
                onDrop: (event) => handleDrop(event, null),
              },
                h('div', { className: 'cf-column-head' },
                  h('span', { className: 'cf-column-title' }, t('unfiled.title')),
                  h('span', { className: 'cf-count', 'aria-label': t('folder.sessionCount', { n: derived.unfiled.length }) }, String(derived.unfiled.length))),
                h('div', {
                  className: 'cf-list' + (dropTarget === 'unfiled' ? ' is-drop' : ''),
                },
                derived.unfiled.length === 0
                  ? h('div', { className: 'cf-empty' },
                    h('span', { className: 'cf-empty-glyph' }, h(FolderGlyph, { size: 22 })),
                    h('span', null, derived.visibleCount === 0 ? t('empty.noSession') : t('unfiled.empty')),
                    h('span', null, t('unfiled.hint')))
                  : derived.unfiled.map((session) => h(SessionRow, {
                    key: session.id,
                    session,
                    inFolder: false,
                    onOpen: () => openSession(session.id),
                    onMove: () => setDialog({ kind: 'move', sessionId: session.id }),
                    onDragEnd: () => setDropTarget(null),
                    t,
                  })))),
              h('div', { className: 'cf-folders' },
                derived.folderViews.map((view) => h(FolderCard, {
                  key: view.folder.id,
                  view,
                  isDropTarget: dropTarget === 'folder:' + view.folder.id,
                  onDragOver: handleDragOver,
                  onDragLeave: handleDragLeave,
                  onDrop: handleDrop,
                  onOpen: openSession,
                  onMove: (sessionId) => setDialog({ kind: 'move', sessionId }),
                  onRemove: (sessionId) => {
                    const session = sessions.byId[sessionId]
                    store.unassign(sessionId)
                    if (session) showToast(t('toast.removed', { title: sessionTitle(session, t) }))
                  },
                  onRename: () => setDialog({ kind: 'name', mode: 'rename', folderId: view.folder.id }),
                  onDelete: () => setDialog({ kind: 'delete', folderId: view.folder.id }),
                  onDragEnd: () => setDropTarget(null),
                  t,
                })),
                derived.folders.length === 0
                  ? h('div', { className: 'cf-board-empty' },
                    h(FolderGlyph, { size: 34 }),
                    h('strong', null, t('folder.noneTitle')),
                    h('span', null, t('folder.noneBody')))
                  : null,
                h('button', {
                  type: 'button',
                  className: 'cf-new-card',
                  disabled: !currentWorkspace,
                  onClick: () => setDialog({ kind: 'name', mode: 'create' }),
                }, h('span', { className: 'cf-plus' }, h(PlusGlyph, { size: 20 })), t('folder.new')))),
            h('footer', { className: 'cf-footer' },
              h('span', null, t('panel.footerHint')),
              h('span', { className: 'cf-status' },
                h('span', { className: 'cf-status-dot' + (snapshot.transport === 'host' ? '' : ' is-local') }),
                t(snapshot.transport === 'host' ? 'status.host' : 'status.local'))))),
        toast ? h('div', { className: 'cf-toast', role: 'status' }, toast) : null,
        dialog && dialog.kind === 'name' ? h(NameDialog, {
          key: dialog.mode + ':' + (dialog.folderId || ''),
          title: dialog.mode === 'create' ? t('folder.createTitle') : t('folder.renameTitle'),
          hint: dialog.mode === 'create' ? t('folder.createHint') : t('folder.renameHint'),
          initialName: renameTarget ? renameTarget.name : '',
          existingNames: derived.folders
            .filter(folder => !renameTarget || folder.id !== renameTarget.id)
            .map(folder => folder.name),
          submitLabel: dialog.mode === 'create' ? t('common.create') : t('common.save'),
          onSubmit: (name) => submitFolderName(dialog.mode, dialog.folderId, name),
          onClose: () => setDialog(null),
          t,
        }) : null,
        dialog && dialog.kind === 'delete' && deleteTarget ? h(ConfirmDialog, {
          title: t('folder.deleteTitle'),
          body: deleteCount > 0
            ? t('folder.deleteBody', { name: deleteTarget.name, n: deleteCount })
            : t('folder.deleteBodyEmpty', { name: deleteTarget.name }),
          onConfirm: () => confirmDelete(deleteTarget.id),
          onClose: () => setDialog(null),
          confirmLabel: t('folder.deleteConfirm'),
          t,
        }) : null,
        dialog && dialog.kind === 'move' && moveTarget ? h(MoveDialog, {
          session: moveTarget,
          folders: derived.folderViews,
          currentFolderId: moveFolder ? moveFolder.id : null,
          onPick: (folderId) => { setDialog(null); moveSession(moveTarget.id, folderId) },
          onClose: () => setDialog(null),
          t,
        }) : null)
    }

    function SessionFolderBadge(props) {
      const snapshot = useFolders(props.store)
      const folder = findFolder(snapshot.folders, props.sessionId)
      if (!folder) return null
      return h('span', {
        className: 'cf-badge',
        role: 'img',
        title: props.t('session.badge', { name: folder.name }),
        'aria-label': props.t('session.badge', { name: folder.name }),
      }, h(FolderGlyph, { size: 13 }))
    }

    function SessionFolderHover(props) {
      const snapshot = useFolders(props.store)
      const workspaces = props.useWorkspaces(value => value)
      const folder = findFolder(snapshot.folders, props.sessionId)
      if (folder) {
        return h('div', { className: 'cf-hover-line' },
          h(FolderGlyph, { size: 12 }),
          h('span', null, props.t('session.hoverFolder', { name: folder.name })))
      }
      if (snapshot.folders.length === 0) return null
      const workspace = workspaces.items.find(item => item.sessionIds.includes(props.sessionId))
      if (!workspace || !snapshot.folders.some(item => item.workspaceId === workspace.workspaceId)) return null
      return h('div', { className: 'cf-hover-line' },
        h(FolderGlyph, { size: 12 }),
        h('span', null, props.t('session.hoverHint')))
    }

    function installStyles() {
      const existing = document.querySelector('style[data-dsh-conversation-folders]')
      if (existing) existing.remove()
      const element = document.createElement('style')
      element.dataset.dshConversationFolders = 'true'
      element.textContent = CSS
      document.head.appendChild(element)
      return () => { element.remove() }
    }

    function apply(ctx) {
      ctx.effect(() => installStyles(), 'conversation-folders: styles')
      ctx.effect(() => ctx.locale.register(NS, 'zh', zh), 'conversation-folders: zh dictionary')
      ctx.effect(() => ctx.locale.register(NS, 'en', en), 'conversation-folders: en dictionary')

      const store = createStore()
      ctx.effect(() => {
        store.start()
        return () => store.stop()
      }, 'conversation-folders: store lifecycle')

      // The previous build exposed a standalone panel. If it was selected,
      // return to the Conversation now that the panel no longer exists.
      const layout = ctx.get('layout')
      if (layout?.panelInfo?.getSnapshot().activePanelId === 'conversation-folders') {
        try { layout.selectPanel(null) } catch { /* the layout owner is being replaced */ }
      }

      const sessions = ctx.sessions

      // A DSH fork carries no durable source relationship: the Host creates the
      // child as an ordinary Session, so its catalogue row has no parentId. File
      // the child by observing the shared Client fork entry point instead of
      // waiting for parent metadata that never arrives.
      const pendingForkFolders = []
      const FORK_WRAPPER = Symbol.for('conversation-folders.fork-wrapper')
      const forkFailure = (error) => {
        console.warn('[conversation-folders] could not file the forked session', error)
      }

      function inheritForkFolder(parentId, childId) {
        if (typeof parentId !== 'string' || parentId === ''
          || typeof childId !== 'string' || childId === '') return
        const snapshot = store.getSnapshot()
        if (!snapshot.ready) {
          if (!pendingForkFolders.some(entry => entry.parentId === parentId && entry.childId === childId)) {
            pendingForkFolders.push({ parentId, childId })
          }
          return
        }
        const parentFolder = snapshot.folders.find(folder => folder.sessionIds.includes(parentId))
        if (parentFolder === undefined) return
        if (snapshot.folders.some(folder => folder.sessionIds.includes(childId))) return
        store.assign(childId, parentFolder.id)
      }

      function flushPendingForkFolders() {
        if (pendingForkFolders.length === 0 || !store.getSnapshot().ready) return
        const entries = pendingForkFolders.splice(0, pendingForkFolders.length)
        for (const entry of entries) inheritForkFolder(entry.parentId, entry.childId)
      }

      // Replace one service method in place and return the matching restore.
      // Cordis hands plugins a traceable proxy around a service, so writes must
      // target the original instance and the check must read that same object.
      function replaceMethod(service, name, make) {
        let target = service
        try {
          target = service?.[Symbol.for('cordis.original')] ?? service
        } catch {
          target = service
        }
        const original = target && target[name]
        if (typeof original !== 'function' || original[FORK_WRAPPER] === true) return undefined
        const hadOwn = target !== null && typeof target === 'object'
          && Object.prototype.hasOwnProperty.call(target, name)
        const wrapped = make(original)
        Object.defineProperty(wrapped, FORK_WRAPPER, { value: true })
        try {
          target[name] = wrapped
        } catch {
          return undefined
        }
        if (target[name] !== wrapped) return undefined
        return () => {
          if (target[name] !== wrapped) return
          try {
            if (hadOwn) target[name] = original
            else delete target[name]
          } catch { /* the service owner was replaced */ }
        }
      }

      function installForkInheritance() {
        // `sessions.fork` is the single shared entry point behind both the
        // sidebar action and the fork shortcut. `uiWorkspace.forkSession` is
        // the narrower fallback when the controller service cannot be patched.
        const viaSessions = replaceMethod(sessions, 'fork', original => (
          function forkWithFolderInheritance(options) {
            const parentId = options && options.sessionId
            const originalCreated = options && options.onCreated
            return original.call(this, {
              ...options,
              onCreated(childId) {
                try { inheritForkFolder(parentId, childId) } catch (error) { forkFailure(error) }
                if (typeof originalCreated === 'function') originalCreated(childId)
              },
            })
          }
        ))
        if (viaSessions !== undefined) return viaSessions

        const uiWorkspace = ctx.get('uiWorkspace')
        const viaWorkspace = replaceMethod(uiWorkspace, 'forkSession', original => (
          function forkSessionWithFolderInheritance(sessionId, onCreated, options) {
            return original.call(this, sessionId, (childId) => {
              try { inheritForkFolder(sessionId, childId) } catch (error) { forkFailure(error) }
              if (typeof onCreated === 'function') onCreated(childId)
            }, options)
          }
        ))
        return viaWorkspace ?? (() => {})
      }

      ctx.effect(() => {
        const restore = installForkInheritance()
        const offStore = store.subscribe(flushPendingForkFolders)
        flushPendingForkFolders()
        return () => {
          offStore()
          restore()
          pendingForkFolders.length = 0
        }
      }, 'conversation-folders: inherited fork folders')

      const t = ctx.locale.bind(NS)
      const dialogStore = createValueStore(null)
      const actionMenuStore = createValueStore(null)
      const openFolderMenu = (folderId, point) => {
        actionMenuStore.set({ folderId, x: point.x, y: point.y })
      }
      const notify = (message) => {
        try { ctx.contextMenus.notify(message) } catch { /* the menu service is optional */ }
      }
      const openCreate = (workspaceId, workspaceTitle, sessionId) => {
        dialogStore.set({ kind: 'create', workspaceId, workspaceTitle, sessionId })
      }
      const openRename = (folderId) => {
        actionMenuStore.set(null)
        dialogStore.set({ kind: 'rename', folderId })
      }
      const openDelete = (folderId) => {
        actionMenuStore.set(null)
        dialogStore.set({ kind: 'delete', folderId })
      }

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'conversation-folders.dialog',
        locale: NS,
        inject: () => ({ folderStore: store, dialogStore }),
      }, FolderDialogHost))

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'conversation-folders.menu',
        locale: NS,
        inject: () => ({
          folderStore: store,
          actionMenuStore,
          onRename: openRename,
          onDelete: openDelete,
        }),
      }, FolderActionMenu))

      ctx.slots.inject('contextMenu.icon', function* () {
        yield ctx.slots.register({ name: 'contextMenu.icon', key: 'cf.folder.new' }, FolderNewContextIcon)
        yield ctx.slots.register({ name: 'contextMenu.icon', key: 'cf.folder.move' }, FolderMoveContextIcon)
      })

      ctx.effect(() => ctx.contextMenus.register({
        id: 'conversation-folders.create',
        target: 'workspace',
        order: 200,
        resolve: (target) => isFolderWorkspaceId(target.workspaceId)
          ? []
          : [{
            id: 'create-folder',
            label: t('folder.newMenu'),
            icon: { key: 'cf.folder.new' },
            run: () => openCreate(target.workspaceId, target.displayTitle),
          }],
      }), 'conversation-folders: new folder menu action')

      ctx.effect(() => ctx.contextMenus.register({
        id: 'conversation-folders.move-session',
        target: 'session',
        order: 250,
        resolve: ({ sessionId }) => {
          const workspaces = ctx.workspaces.list.getSnapshot()
          const owner = workspaces.items.find(workspace => workspace.sessionIds.includes(sessionId))
          if (owner === undefined) return []
          const folders = store.getSnapshot().folders.filter(folder => folder.workspaceId === owner.workspaceId)
          if (folders.length === 0) return []
          const current = folders.find(folder => folder.sessionIds.includes(sessionId))
          const children = []
          if (current !== undefined) {
            children.push({
              id: 'unfile',
              label: t('folder.removeFrom'),
              icon: { key: 'cf.folder.move' },
              run: () => store.unassign(sessionId),
            })
          }
          for (const folder of folders) {
            children.push({
              id: 'file:' + folder.id,
              label: folder.name,
              disabled: current !== undefined && current.id === folder.id,
              run: () => store.assign(sessionId, folder.id),
            })
          }
          children.push({
            id: 'new-folder',
            label: t('folder.new'),
            separatorBefore: true,
            icon: { key: 'cf.folder.new' },
            run: () => openCreate(owner.workspaceId, owner.title, sessionId),
          })
          return [{
            id: 'move-to-folder',
            label: t('session.move'),
            icon: { key: 'cf.folder.move' },
            children,
          }]
        },
      }), 'conversation-folders: session move menu action')

      ctx.slots.inject('sidebar.workspaces', () => {
        const entry = ctx.slots.entries('sidebar.workspaces').find(candidate => candidate !== undefined
          && typeof candidate.component === 'function'
          && candidate.store !== undefined)
        if (entry === undefined) {
          console.warn('[conversation-folders] native workspace browser was not found')
          return () => {}
        }
        let NativeWorkspaceBrowser = entry.component
        while (NativeWorkspaceBrowser && NativeWorkspaceBrowser.__conversationFoldersOriginal) {
          NativeWorkspaceBrowser = NativeWorkspaceBrowser.__conversationFoldersOriginal
        }

        function FolderedWorkspaceBrowser(props) {
          const foldersSnapshot = useFolders(store)
          const realSnapshot = props.useWorkspaces(value => value)
          const sessionsSnapshot = props.useSessions(value => value)
          const mapped = React.useMemo(
            () => foldersSnapshot.folders.length === 0
              ? realSnapshot
              : mapFolderWorkspaces(realSnapshot, foldersSnapshot.folders),
            [realSnapshot, foldersSnapshot.folders],
          )
          const dataRef = React.useRef(null)
          dataRef.current = {
            real: realSnapshot,
            sessions: sessionsSnapshot,
            folders: foldersSnapshot.folders,
          }
          const groupBy = props.useStore(value => value.groupBy)
          const expansion = props.useStore(value => value.groupExpansion)
          const actions = React.useMemo(() => ({
            ...props.actions,
            setGroupBy(mode) {
              if (foldersSnapshot.folders.length > 0 && mode !== 'workspace-tree') return
              props.actions.setGroupBy(mode)
            },
          }), [props.actions, foldersSnapshot.folders.length])
          const previousGroupBy = React.useRef(null)

          React.useEffect(() => {
            if (foldersSnapshot.folders.length > 0) {
              if (groupBy !== 'workspace-tree') {
                if (previousGroupBy.current === null) previousGroupBy.current = groupBy
                actions.setGroupBy('workspace-tree')
              }
              return
            }
            if (previousGroupBy.current !== null) {
              const restore = previousGroupBy.current
              previousGroupBy.current = null
              if (groupBy === 'workspace-tree') actions.setGroupBy(restore)
            }
          }, [actions, foldersSnapshot.folders.length, groupBy])

          React.useEffect(() => {
            for (const folder of foldersSnapshot.folders) {
              const key = folderWorkspaceId(folder.id)
              if (expansion[key] === undefined) actions.setGroupExpanded(key, true)
            }
          }, [actions, expansion, foldersSnapshot.folders])

          React.useEffect(() => {
            let marked = null
            const clearMark = () => {
              if (marked !== null) {
                marked.removeAttribute('data-cf-drop')
                marked = null
              }
            }
            const rowOf = (target) => {
              if (!(target instanceof Element)) return null
              const element = target.closest('[data-row-key]')
              if (!element || !element.closest('[data-sidebar-list-area]')) return null
              const key = element.getAttribute('data-row-key') || ''
              if (key.startsWith('session:')) return { kind: 'session', element }
              if (!key.startsWith('workspace:')) return null
              const workspaceId = key.slice('workspace:'.length)
              return isFolderWorkspaceId(workspaceId)
                ? { kind: 'folder', element, folderId: folderIdOfWorkspace(workspaceId) }
                : { kind: 'workspace', element, workspaceId }
            }
            const onDragOver = (event) => {
              if (!event.dataTransfer || !Array.from(event.dataTransfer.types).includes('text/plain')) return
              const row = rowOf(event.target)
              if (!row) return
              if (row.kind === 'session') {
                event.preventDefault()
                event.stopPropagation()
                return
              }
              if (row.kind !== 'folder') return
              event.preventDefault()
              event.stopPropagation()
              event.dataTransfer.dropEffect = 'move'
              if (marked !== row.element) {
                clearMark()
                marked = row.element
                marked.setAttribute('data-cf-drop', '')
              }
            }
            const onDrop = (event) => {
              const row = rowOf(event.target)
              if (!row) return
              if (row.kind === 'session') {
                event.preventDefault()
                event.stopPropagation()
                return
              }
              if (row.kind !== 'folder') return
              event.preventDefault()
              event.stopPropagation()
              clearMark()
              const sessionId = event.dataTransfer ? event.dataTransfer.getData('text/plain') : ''
              const current = dataRef.current
              const summary = current.sessions.byId[sessionId]
              if (!summary || summary.blank) return
              const folder = current.folders.find(candidate => candidate.id === row.folderId)
              if (folder === undefined) return
              const owner = current.real.items.find(workspace => workspace.sessionIds.includes(sessionId))
              if (owner === undefined) {
                notify(t('session.noWorkspace'))
                return
              }
              if (owner.workspaceId !== folder.workspaceId) {
                notify(t('session.belongsOtherWorkspace'))
                return
              }
              store.assign(sessionId, folder.id)
              actions.setGroupExpanded(folderWorkspaceId(folder.id), true)
            }
            const onDragEnd = () => { clearMark() }
            document.addEventListener('dragover', onDragOver, true)
            document.addEventListener('drop', onDrop, true)
            document.addEventListener('dragend', onDragEnd, true)
            return () => {
              document.removeEventListener('dragover', onDragOver, true)
              document.removeEventListener('drop', onDrop, true)
              document.removeEventListener('dragend', onDragEnd, true)
              clearMark()
            }
          }, [actions, t])

          function useMappedWorkspaces(selector) {
            return selector(mapped)
          }

          function useMappedContextMenu() {
            const bindings = props.useContextMenu()
            return React.useMemo(() => {
              function folderIdOfTarget(target) {
                if (!target || target.kind !== 'workspace' || !target.value) return null
                return isFolderWorkspaceId(target.value.workspaceId)
                  ? folderIdOfWorkspace(target.value.workspaceId)
                  : null
              }
              function openForFolder(folderId, point) {
                openFolderMenu(folderId, point)
              }
              return {
                ...bindings,
                getTriggerProps(target, handlers) {
                  const resolved = typeof target === 'function' ? target() : target
                  const folderId = folderIdOfTarget(resolved)
                  if (folderId === null) return bindings.getTriggerProps(target, handlers)
                  return {
                    tabIndex: 0,
                    onContextMenu: (event) => {
                      handlers?.onContextMenu?.(event)
                      if (event.defaultPrevented) return
                      event.preventDefault()
                      event.stopPropagation()
                      openForFolder(folderId, { x: event.clientX, y: event.clientY })
                    },
                    onKeyDown: (event) => {
                      handlers?.onKeyDown?.(event)
                      if (event.defaultPrevented) return
                      if (event.key !== 'ContextMenu' && !(event.shiftKey && event.key === 'F10')) return
                      event.preventDefault()
                      const rect = event.currentTarget.getBoundingClientRect()
                      openForFolder(folderId, { x: rect.left + 24, y: rect.bottom })
                    },
                  }
                },
              }
            }, [bindings])
          }

          return h(NativeWorkspaceBrowser, {
            ...props,
            useWorkspaces: useMappedWorkspaces,
            useContextMenu: useMappedContextMenu,
            actions,
          })
        }

        FolderedWorkspaceBrowser.__conversationFoldersOriginal = NativeWorkspaceBrowser
        entry.component = FolderedWorkspaceBrowser
        ctx.emit?.('slots/changed', 'sidebar.workspaces')
        return () => {
          if (entry.component === FolderedWorkspaceBrowser) {
            entry.component = NativeWorkspaceBrowser
            ctx.emit?.('slots/changed', 'sidebar.workspaces')
          }
        }
      })

      ctx.effect(() => {
        const factory = ctx.slots._core?.factory?.('contextMenu.button')
        if (!factory || typeof factory.component !== 'function') return
        let NativeContextMenuButton = factory.component
        while (NativeContextMenuButton && NativeContextMenuButton.__conversationFoldersOriginal) {
          NativeContextMenuButton = NativeContextMenuButton.__conversationFoldersOriginal
        }
        function FolderContextMenuButton(props) {
          if (!props.target || props.target.kind !== 'workspace'
            || !isFolderWorkspaceId(props.target.value?.workspaceId)) {
            return h(NativeContextMenuButton, props)
          }
          const folderId = folderIdOfWorkspace(props.target.value.workspaceId)
          return h('button', {
            type: 'button',
            className: props.className,
            'aria-label': props.label,
            title: props.label,
            'aria-haspopup': 'menu',
            onPointerDown: (event) => { event.stopPropagation() },
            onClick: (event) => {
              event.preventDefault()
              event.stopPropagation()
              const rect = event.currentTarget.getBoundingClientRect()
              openFolderMenu(folderId, { x: rect.left, y: rect.bottom })
            },
          }, h(MoreGlyph, { size: 16 }))
        }
        FolderContextMenuButton.__conversationFoldersOriginal = NativeContextMenuButton
        try {
          factory.component = FolderContextMenuButton
        } catch {
          return
        }
        ctx.emit?.('slots/changed', 'sidebar.workspaces')
        return () => {
          if (factory.component === FolderContextMenuButton) {
            try { factory.component = NativeContextMenuButton } catch { /* factory was replaced */ }
            ctx.emit?.('slots/changed', 'sidebar.workspaces')
          }
        }
      }, 'conversation-folders: folder row menu button')

      ctx.slots.inject('sidebar.session.row.trailing', () => ctx.slots.register({
        name: 'sidebar.session.row.trailing',
        id: 'conversation-folders',
        order: 30,
        locale: NS,
        inject: () => ({ store }),
      }, SessionFolderBadge))

      ctx.slots.inject('sidebar.session.row.hover', () => ctx.slots.register({
        name: 'sidebar.session.row.hover',
        id: 'conversation-folders',
        order: 30,
        locale: NS,
        inject: () => ({ store }),
      }, SessionFolderHover))
    }

    return { inject: ['slots', 'locale', 'uiWorkspace', 'contextMenus', 'workspaces', 'sessions'], apply }
  },
})
