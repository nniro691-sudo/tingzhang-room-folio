// All views of a project start with the same complete, uncropped image.
// Replace it only after the corresponding full-size WebP has decoded.
export function connectCovers(work) {
  const covers = new Map();
  for (const img of work.querySelectorAll('img[data-cover]')) {
    const url = img.dataset.cover;
    if (!covers.has(url)) covers.set(url, { url, images: [], attempts: 0, state: 'waiting' });
    covers.get(url).images.push(img);
  }

  const scroller = work.querySelector('.project-scroll');
  let open = false;
  let pending = 0;

  function queue() {
    if (!open || pending >= 3) return;
    const viewport = scroller.getBoundingClientRect();
    const waiting = [];
    for (const cover of covers.values()) {
      if (cover.state !== 'waiting') continue;
      let distance = Infinity;
      for (const img of cover.images) {
        if (img.closest('[hidden], details:not([open])')) continue;
        const rect = img.getBoundingClientRect();
        distance = Math.min(distance, Math.max(0, rect.top - viewport.bottom, viewport.top - rect.bottom));
      }
      if (distance !== Infinity) waiting.push({ cover, distance });
    }
    waiting.sort((a, b) => a.distance - b.distance);
    for (const { cover, distance } of waiting.slice(0, 3 - pending)) {
      upgrade(cover, distance === 0);
    }
  }

  async function upgrade(cover, visible) {
    pending++;
    cover.state = 'loading';
    const url = new URL(cover.url, document.baseURI);
    if (cover.attempts++) url.searchParams.set('retry', '1');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    let source;
    try {
      const response = await fetch(url, {
        signal: controller.signal,
        priority: visible ? 'high' : 'low',
      });
      if (!response.ok) throw new Error(`Cover HTTP ${response.status}`);
      // Keep one decoded source for the archive and the case, even with caching off.
      source = URL.createObjectURL(await response.blob());
      const image = new Image();
      image.src = source;
      await image.decode();
      for (const img of cover.images) img.src = source;
      cover.state = 'ready';
    } catch {
      if (source) URL.revokeObjectURL(source);
      cover.state = 'failed';
      if (cover.attempts < 2) {
        setTimeout(() => {
          if (cover.state !== 'failed') return;
          cover.state = 'waiting';
          queue();
        }, 900);
      }
    } finally {
      clearTimeout(timeout);
      pending--;
      queue();
    }
  }

  function retryFailed() {
    for (const cover of covers.values()) {
      if (cover.state !== 'failed') continue;
      cover.attempts = 0;
      cover.state = 'waiting';
    }
    queue();
  }

  // Both entry points show this modal. Its display only changes once per
  // transition, even when the navigation state flickers during a close.
  function syncPanel() {
    const next = work.style.display === 'block';
    if (next === open) return;
    open = next;
    if (open) retryFailed();
  }
  new MutationObserver(syncPanel).observe(work, {
    attributes: true, attributeFilter: ['style'],
  });
  work.querySelector('.work-filters').addEventListener('click', queue);
  work.addEventListener('toggle', queue, true);
  window.addEventListener('online', retryFailed);
  syncPanel();
}
