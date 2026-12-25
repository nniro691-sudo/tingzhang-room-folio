// The main module imports this same URL. Start I/O before the 3D runtime parses.
const REVISION = '__TING_ROOM_REVISION__';
const expected = (() => {
  try { return JSON.parse('__TING_ROOM_MANIFEST__'); } catch { return {}; }
})();
const pending = new Map();
const received = new Map();
const state = window.__tingRoomLoading = {phase: 'loading', completed: 0, cached: 0, retries: 0};
const total = Object.values(expected).reduce((sum, file) => sum + file.size, 0);
const cached = new Set();
const pathFor = url => new URL(url, location.href).pathname;
const cacheKey = url => REVISION + ':' + pathFor(url);

function message(text) {
  const caption = document.querySelector('.room-loading-caption');
  if (caption) caption.textContent = text;
}

let scheduled = false;
function progress(url, bytes) {
  if (!total) return;
  received.set(url, bytes);
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    if (state.phase !== 'loading') return;
    const track = document.querySelector('.room-loading-track');
    if (!track) return;
    const loaded = [...received.values()].reduce((a,b) => a+b, 0);
    track.dataset.measured = '';
    track.style.setProperty('--progress', String(loaded / total));
    const caption = loaded === total ? '正在准备场景画面…' :
      '正在载入高清场景 · ' + Math.floor(loaded * 100 / total) + '%';
    if (state.caption !== caption) { state.caption = caption; message(caption); }
  });
}

export function roomStep() {
  state.completed++;
  if (!total && state.phase === 'loading') message('正在载入高清场景 · ' + state.completed + '/5');
}

// Bypass blocked or disabled storage without delaying the rest of the scene.
let database;
function openCache() {
  if (!database) database = new Promise(resolve => {
    if (!total) return resolve(null);
    const timer = setTimeout(() => resolve(null), 400);
    const finish = db => { clearTimeout(timer); resolve(db); };
    try {
      const request = indexedDB.open('ting-room-original-assets', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('files');
      request.onsuccess = () => finish(request.result);
      request.onerror = request.onblocked = () => finish(null);
    } catch { finish(null); }
  });
  return database;
}

async function readCache(url) {
  const db = await openCache();
  if (!db) return null;
  return new Promise(resolve => {
    const timer = setTimeout(() => resolve(null), 500);
    const finish = value => { clearTimeout(timer); resolve(value); };
    try {
      const request = db.transaction('files').objectStore('files').get(cacheKey(url));
      request.onsuccess = () => finish(request.result);
      request.onerror = () => finish(null);
    } catch { finish(null); }
  });
}

// Called only after the original bytes have passed validation and decoding.
export async function cacheRoomBuffer(url, buffer) {
  if (cached.has(pathFor(url))) return;
  const db = await openCache();
  if (!db) return;
  try {
    db.transaction('files', 'readwrite').objectStore('files').put(buffer, cacheKey(url));
  } catch { /* Storage is optional. */ }
}

export async function finishRoomCache() {
  if (state.cached === Object.keys(expected).length) return;
  const db = await openCache();
  if (!db) return;
  try {
    const store = db.transaction('files', 'readwrite').objectStore('files');
    const request = store.openKeyCursor();
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor) return;
      if (!String(cursor.key).startsWith(REVISION + ':')) store.delete(cursor.key);
      cursor.continue();
    };
  } catch { /* Do not block entry on cache maintenance. */ }
}

async function valid(url, buffer) {
  if (!(buffer instanceof ArrayBuffer)) return false;
  const file = expected[url];
  if (!file) return true; // Vite development server
  if (buffer.byteLength !== file.size) return false;
  if (!globalThis.crypto?.subtle) return true;
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return [...new Uint8Array(digest)].map(n => n.toString(16).padStart(2, '0')).join('') === file.hash;
}

async function download(url, attempt) {
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 180000);
  let idle;
  const resetIdle = () => {
    clearTimeout(idle);
    idle = setTimeout(() => controller.abort(), 30000);
  };
  resetIdle();
  try {
    const response = await fetch(url, {
      signal: controller.signal, credentials: 'same-origin', priority: 'high',
      cache: attempt ? 'reload' : 'default'
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    resetIdle();
    const size = expected[url]?.size;
    // Fetch yields decompressed chunks, even if the server sent a gzip Content-Length.
    if (!size || !response.body?.getReader) return await response.arrayBuffer();
    const reader = response.body.getReader();
    const bytes = new Uint8Array(size);
    let offset = 0;
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      resetIdle();
      if (offset + value.length > size) {
        controller.abort();
        throw new Error('Unexpected room asset size');
      }
      bytes.set(value, offset);
      offset += value.length;
      progress(url, offset);
    }
    if (offset !== size) throw new Error('Incomplete room asset');
    return bytes.buffer;
  } finally {
    clearTimeout(idle);
    clearTimeout(deadline);
  }
}

async function acquire(url) {
  const saved = await readCache(url);
  if (saved && await valid(url, saved)) {
    cached.add(url);
    state.cached++;
    progress(url, saved.byteLength);
    return saved;
  }
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const buffer = await download(url, attempt);
      if (!await valid(url, buffer)) throw new Error('Room asset validation failed');
      progress(url, buffer.byteLength);
      return buffer;
    } catch (error) {
      if (attempt) throw error;
      state.retries++;
      if (state.phase === 'loading') message('网络较慢，正在重新连接高清资源…');
    }
  }
}

export function loadRoomBuffer(url) {
  const path = pathFor(url);
  const request = pending.get(path);
  pending.delete(path);
  return request || acquire(path);
}

export function roomFailure(error) {
  state.phase = 'error';
  message('高清场景未能加载，请检查网络后重试');
  const host = document.querySelector('.room-loading-status');
  if (host && !host.querySelector('.room-loading-retry')) {
    const button = document.createElement('button');
    button.className = 'room-loading-retry';
    button.textContent = '重新加载';
    button.addEventListener('click', () => location.reload());
    host.append(button);
  }
  console.warn('Room loading did not complete:', error);
}

export function roomReady() {
  state.phase = 'ready';
  message('准备好了，即将进入…');
}

export function roomDeadline(promise, ms = 25000) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Scene decoding timed out')), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

for (const url of Object.keys(expected)) {
  const request = acquire(url);
  // The scene module consumes the original promise, including any rejection.
  request.catch(() => {});
  pending.set(url, request);
}
