// Stream the original gzip payloads. Each scene-N.bin is a consecutive slice
// of a single gzip member, so one decoder must receive them in file order.
let flightPackage = (async () => {
  const scene = [2450000, 2450000, 2450000, 2450000, 2450000, 2447244]
    .map((size, i) => ['scene-' + (i + 1) + '.bin', size]);
  const lights = ['lights.bin', 156006];
  const ao = ['ao.bin', 315811];
  const meta = ['scene.json', 101044];
  const images = [
    ['limestone.png', 4353989], ['astride.png', 1936135],
    ['grain.jpg', 872443], ['ashlar.jpg', 667028], ['sky.jpg', 174821]
  ];
  const total = [...scene, lights, ao, meta, ...images].reduce((sum, [, n]) => sum + n, 0);
  const caption = document.querySelector('#loading span');
  const active = new Set();
  let received = 0, percent = -1, failed = false;

  // Limit the number of competing transfers on slower mobile/CDN connections.
  const queue = [];
  let transfers = 0;
  async function read(file) {
    if (transfers >= 3) await new Promise(resolve => queue.push(resolve));
    transfers++;
    try { return await transfer(file); }
    finally { transfers--; queue.shift()?.(); }
  }

  async function transfer([file, size]) {
    // Count each byte once, even if a dropped connection forces a retry.
    const bytes = new Uint8Array(size);
    let offset = 0, best = 0, etag = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      if (failed) throw new Error('Flight loading stopped');
      const controller = new AbortController();
      active.add(controller);
      const abort = () => controller.abort();
      const deadline = setTimeout(abort, 240000);
      let idle = setTimeout(abort, 20000 + attempt * 18000);
      try {
        // Continue interrupted binary responses only when the server confirms
        // this is the same file. A host without range support returns a full 200.
        const resume = etag && offset > 0 && offset < size;
        // GitHub Pages otherwise re-encodes .bin payloads and issues a weak ETag.
        const headers = resume ? {Range: 'bytes=' + offset + '-', 'If-Range': etag}
          : file.endsWith('.bin') ? {Range: 'bytes=0-'} : {};
        const url = './' + file + (attempt && !resume ? '?retry=' + attempt : '');
        const response = await fetch(url, {
          signal: controller.signal, headers, cache: attempt ? 'reload' : 'default'
        });
        if (!response.ok) throw new Error(file + ': HTTP ' + response.status);
        if (response.status === 206) {
          const range = response.headers.get('content-range');
          if (!resume) offset = 0;
          if (range !== 'bytes ' + offset + '-' + (size-1) + '/' + size ||
              (resume && response.headers.get('etag') !== etag)) {
            etag = null;
            throw new Error('Unexpected partial response for ' + file);
          }
        } else {
          offset = 0;
        }
        const tag = response.headers.get('etag');
        etag = !response.headers.has('content-encoding') && tag?.startsWith('"') ? tag : null;
        const reader = response.body.getReader();
        for (;;) {
          const {done, value} = await reader.read();
          if (done) break;
          clearTimeout(idle);
          idle = setTimeout(abort, 20000 + attempt * 18000);
          bytes.set(value, offset);
          offset += value.byteLength;
          if (offset > best) {
            received += offset - best;
            best = offset;
            const next = Math.floor(100 * received / total);
            if (next !== percent && !failed) {
              percent = next;
              caption.textContent = '正在载入城堡 · ' + percent + '%';
            }
          }
        }
        if (offset !== size) throw new Error(file + ': incomplete response');
        return bytes;
      } catch (error) {
        abort();
        if (attempt === 2 || failed) throw error;
        await new Promise(resolve => setTimeout(resolve, 500));
      } finally {
        clearTimeout(deadline);
        clearTimeout(idle);
        active.delete(controller);
      }
    }
  }

  async function unpack(files, expected) {
    let index = 0;
    const pending = [];
    const stream = new ReadableStream({
      async pull(controller) {
        // Limit lookahead so the whole compressed model is never held in memory.
        while (index < files.length && pending.length < 3) {
          const part = read(files[index++]);
          part.catch(() => {}); // A later part may reject before its turn.
          pending.push(part);
        }
        controller.enqueue(await pending.shift());
        if (!pending.length) controller.close();
      }
    });
    const data = await new Response(stream.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    if (data.byteLength !== expected) throw new Error('Invalid flight resource length');
    return data;
  }

  async function textures() {
    const queue = images.slice();
    const blobs = {};
    async function worker() {
      while (queue.length) {
        const item = queue.shift();
        const type = item[0].endsWith('.png') ? 'image/png' : 'image/jpeg';
        blobs[item[0]] = new Blob([await read(item)], {type});
      }
    }
    await Promise.all([worker(), worker()]);
    return blobs;
  }

  try {
    const [json, model, lightMap, ambient, maps] = await Promise.all([
      read(meta), unpack(scene, 42477840), unpack([lights], 1462272),
      unpack([ao], 1818558), textures()
    ]);
    const data = JSON.parse(new TextDecoder().decode(json));
    const urls = Object.fromEntries(Object.entries(maps).map(([name, blob]) => [name, URL.createObjectURL(blob)]));
    return {data, model, lightMap, ambient, urls};
  } catch (cause) {
    failed = true;
    for (const controller of active) controller.abort();
    const error = new Error('城堡资源未能完整载入，请检查网络后重试。', {cause});
    error.name = 'FlightResourceError';
    throw error;
  }
})();
// The engine runs as the next deferred script and handles any failure in its own retry UI.
flightPackage.catch(() => {});
