// USpeak & HuaSpeak — Smart Archive Store ("Cất bài đã học tốt" để giao diện luôn gọn gàng)
// Tự động cất các bài đã hoàn thành tốt + cho phép cất thủ công 1 chạm và mở lại ôn bất cứ lúc nào.

function keyFor(scope) {
  return scope === 'zh' ? 'huaspeak_archive_v1' : 'uspeak_archive_v1';
}

function loadStore(scope) {
  try {
    const raw = localStorage.getItem(keyFor(scope));
    if (!raw) return { hideCompleted: true, archivedIds: [], restoredIds: [] };
    const parsed = JSON.parse(raw);
    return {
      hideCompleted: parsed.hideCompleted !== false,
      archivedIds: Array.isArray(parsed.archivedIds) ? parsed.archivedIds : [],
      restoredIds: Array.isArray(parsed.restoredIds) ? parsed.restoredIds : [],
    };
  } catch (_) {
    return { hideCompleted: true, archivedIds: [], restoredIds: [] };
  }
}

function saveStore(scope, data) {
  try {
    localStorage.setItem(keyFor(scope), JSON.stringify(data));
  } catch (_) {}
}

export function isHideCompletedEnabled(scope = 'en') {
  return loadStore(scope).hideCompleted !== false;
}

export function toggleHideCompleted(scope = 'en') {
  const s = loadStore(scope);
  s.hideCompleted = !s.hideCompleted;
  saveStore(scope, s);
  return s.hideCompleted;
}

export function isItemArchived(scope, itemKey, isCompleted = false) {
  const s = loadStore(scope);
  const k = String(itemKey);
  if (s.archivedIds.includes(k)) return true;
  if (s.restoredIds.includes(k)) return false;
  return Boolean(s.hideCompleted && isCompleted);
}

export function archiveItem(scope, itemKey) {
  const s = loadStore(scope);
  const k = String(itemKey);
  if (!s.archivedIds.includes(k)) s.archivedIds.push(k);
  s.restoredIds = s.restoredIds.filter((x) => x !== k);
  saveStore(scope, s);
}

export function restoreItem(scope, itemKey) {
  const s = loadStore(scope);
  const k = String(itemKey);
  s.archivedIds = s.archivedIds.filter((x) => x !== k);
  if (!s.restoredIds.includes(k)) s.restoredIds.push(k);
  saveStore(scope, s);
}

/**
 * Render a sleek collapsible "📦 Đã cất" drawer so archived/completed items stay completely out of the way
 * until the user wants to review or restore them.
 */
export function renderArchiveDrawer({ title, items, esc, openActionAttr, openLabel = '↺ Ôn lại' }) {
  if (!items || !items.length) return '';
  return `
    <details class="archive-drawer">
      <summary class="archive-drawer-summary">
        <span>📦 ${esc(title)} (<strong>${items.length}</strong>)</span>
        <span class="archive-drawer-hint">Bấm mở ôn lại</span>
      </summary>
      <div class="archive-drawer-list">
        ${items
          .map(
            (it) => `
          <div class="archive-item-row">
            <div class="archive-item-info">
              <strong class="archive-item-title">${esc(it.title)}</strong>
              ${it.meta ? `<span class="archive-item-meta">${esc(it.meta)}</span>` : ''}
            </div>
            <div class="archive-item-actions">
              <button type="button" class="btn btn-secondary btn-sm" ${openActionAttr}="${esc(it.openValue)}">${esc(openLabel)}</button>
              <button type="button" class="btn btn-ghost btn-sm" data-restore-archive="${esc(it.archiveKey)}" title="Đưa trở lại danh sách chính">↩ Hiện lại</button>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </details>
  `;
}
