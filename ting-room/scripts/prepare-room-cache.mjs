import {transformWithEsbuild} from 'vite';
import {readFile, writeFile, unlink} from 'node:fs/promises';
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
// Inline the small cache reader before styles or the 3D bundle can block it.
// The development server still uses standard ESM imports for the same code.
const {code} = await transformWithEsbuild(helper, helperPath, {
  format: 'iife', globalName: '__tingLoader', target: 'es2020', minify: true,
  charset: 'utf8', sourcemap: false
});
const version = hash(code).slice(0,12);
const runtimePath = path.join(output, 'assets/index-960pW9w5.js');
const runtimeSource = await readFile(runtimePath, 'utf8');
const bootstrap = /^import (\{[^}]+\}) from "\.\/room-loader\.js\?v=__TING_LOADER_VERSION__";/;
const runtime = runtimeSource.replace(bootstrap, 'const $1 = window.__tingLoader;');
const tag = '<script type="module" src="/assets/room-loader.js?v=__TING_LOADER_VERSION__"></script>';
const htmlPath = path.join(output, 'index.html');
const source = await readFile(htmlPath, 'utf8');
if (runtime === runtimeSource || !source.includes(tag) || /<\/script/i.test(code)) {
  throw new Error('Cannot safely inline the versioned room loader');
}
const html = source
  .replace(tag, () => `<script>\n${code}\n//# sourceURL=assets/room-loader.js?v=${version}\n</script>`)
  .replace(/(src="\/assets\/index-960pW9w5\.js\?)[^"]+/, '$1v='+hash(runtime).slice(0,12)+'&amp;loader='+version);
await writeFile(htmlPath, html);
await writeFile(runtimePath, runtime);
await unlink(helperPath);
console.log('Prepared validated full-quality room cache:', revision);
