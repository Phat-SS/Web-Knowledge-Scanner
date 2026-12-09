import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { parse } from 'yaml';

const root = new URL('../knowledge/siliconstack-dev-adelaide/', import.meta.url);
const json = async url => JSON.parse(await fs.readFile(url, 'utf8'));
const encode = value => gzipSync(JSON.stringify(value)).toString('base64');
const blobs = Object.create(null);
const revisions = [];
for (const [role, folder] of [['QA', 'published'], ['super-admin', 'super-admin']]) {
  const base = new URL(folder + '/', root);
  const current = (await json(new URL('current', base))).revision;
  for (const entry of await fs.readdir(new URL('runs/', base), { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
    const dir = new URL('runs/' + entry.name + '/', base);
    const checks = await json(new URL('checksums.json', dir));
    const index = parse(await fs.readFile(new URL('index.yaml', dir), 'utf8'));
    const pages = [], states = {};
    let edges;
    for (const [name, digest] of Object.entries(checks)) {
      if (!/^(pages\/|states\/|transitions\.yaml$)/.test(name)) continue;
      if (!Object.hasOwn(blobs, digest)) {
        const bytes = await fs.readFile(new URL(name, dir));
        if (createHash('sha256').update(bytes).digest('hex') !== digest)
          throw Error('Checksum mismatch: ' + entry.name + '/' + name);
        blobs[digest] = encode(parse(bytes.toString('utf8')));
      }
      if (name.startsWith('pages/')) pages.push(digest);
      else if (name.startsWith('states/')) states[name.slice(7, -5)] = digest;
      else edges = digest;
    }
    revisions.push({ role, revision: entry.name, current: current === entry.name,
      date: index.observedAt, pages, states, edges });
  }
}
const atlasDir = new URL('published/atlas/', root);
const atlas = {};
for (const name of await fs.readdir(atlasDir)) {
  if (name.endsWith('.json')) atlas[name] = encode(await json(new URL(name, atlasDir)));
}
const template = await fs.readFile(new URL('knowledge-view.html', import.meta.url), 'utf8');
await fs.writeFile(new URL('tra-cuu.html', root), template.replace('/*__KNOWLEDGE__*/null',
  () => JSON.stringify({ revisions, blobs, atlas }).replaceAll('<', '\\u003c')));
console.log('Built offline viewer:', revisions.length, 'revisions,', Object.keys(atlas).length, 'atlas files');
