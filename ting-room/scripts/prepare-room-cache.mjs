import {readFile, writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';

const output = path.resolve('dist/client');
const hash = value => createHash('sha256').update(value).digest('hex');
const files = ['models/Room_Portfolio.glb',
  ...['first','second','third','fourth'].map(name => `textures/room/day/${name}_texture_set_day.webp`)];
const manifest = {};
const hashes = {};
for (const file of files) {
  const bytes = await readFile(path.join(output, file));
  hashes['/'+file] = hash(bytes);
  manifest['/'+file] = {hash: hashes['/'+file], size: bytes.length};
}
// Keep existing visitors' IndexedDB entries valid when only the UI or loader changes.
const revision = hash(JSON.stringify(hashes)).slice(0,16);
const helperPath = path.join(output, 'assets/room-loader.js');
const helper = (await readFile(helperPath, 'utf8'))
  .replace('__TING_ROOM_REVISION__', revision)
  .replace('__TING_ROOM_MANIFEST__', JSON.stringify(manifest));
await writeFile(helperPath, helper);
const version = hash(helper).slice(0,12);
const runtimePath = path.join(output, 'assets/index-960pW9w5.js');
const runtime = (await readFile(runtimePath, 'utf8')).replace('__TING_LOADER_VERSION__', version);
await writeFile(runtimePath, runtime);
const htmlPath = path.join(output, 'index.html');
const html = (await readFile(htmlPath, 'utf8'))
  .replaceAll('__TING_LOADER_VERSION__', version)
  .replace('<script type="module" src="/assets/room-loader.js', '<script type="module" async src="/assets/room-loader.js')
  .replace(/(src="\/assets\/index-960pW9w5\.js\?)[^"]+/, '$1v='+hash(runtime).slice(0,12));
await writeFile(htmlPath, html);
console.log('Prepared validated full-quality room cache:', revision);
