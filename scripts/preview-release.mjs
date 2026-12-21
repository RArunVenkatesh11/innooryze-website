// Local article release preview: the site as it will look once the release candidates in src/content/articles are
// published. Builds into .preview-release (ignored by Git, never deployed), validates it and serves it on
// http://127.0.0.1:4174. Candidates appear on a provisional date: IDEAS_PREVIEW_DATE=YYYY-MM-DD, default today in
// Singapore. The real publication date is set in each article module at release. Always noindex.
//
//   npm run preview:release              build, validate and serve
//   npm run preview:release -- --no-serve
import {spawnSync, spawn} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const env = {...process.env, IDEAS_PREVIEW: 'release', SITE_OUT: '.preview-release', SITE_INDEXABLE: 'false'};
const run = script => { const r = spawnSync(process.execPath, [path.join(root, 'scripts', script)], {env, stdio: 'inherit', cwd: root}); if (r.status) process.exit(r.status); };
run('build.mjs');
run('validate.mjs');
if (!process.argv.includes('--no-serve')) spawn(process.execPath, [path.join(root, 'scripts', 'serve.mjs')], {env, stdio: 'inherit', cwd: root});
