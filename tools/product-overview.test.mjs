import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import yaml from 'js-yaml';
import { overview } from '../src/lib/product-overview.mjs';

const root = new URL('../', import.meta.url);
const catalog = globSync('src/content/*/*.md', { cwd: root }).map(file => {
  const path = file.replaceAll('\\', '/');
  const source = readFileSync(new URL(path, root), 'utf8');
  return { category: path.split('/')[2], data: yaml.load(source.split(/^---\s*$/m)[1]) };
}).filter(item => !item.data.hidden);

test('every visible family uses the shared product overview', () => {
  const categories = new Set(catalog.map(p => p.category));
  assert.ok(categories.size > 0);
  for (const category of categories) {
    const page = readFileSync(new URL(`src/pages/${category}/[slug].astro`, root), 'utf8');
    assert.ok(page.includes(`<ProductOverview category="${category}"`), category);
    assert.doesNotMatch(page, /class="detail-hero"|<h1\b/, 'Only ProductOverview owns the title');
  }
});

test('one shared title band precedes the photo, facts and family tabs', () => {
  const view = readFileSync(new URL('src/components/ProductOverview.astro', root), 'utf8');
  assert.equal(view.match(/<h1\b/g)?.length, 1);
  const fields = ['class="detail-hero"', 'class="crumbs"', 'class="meta"', '<h1>{title}',
    'class="tag">{product.tagline}', 'class="detail-body"', 'data-overview=', '<slot />'];
  let position = -1;
  for (const field of fields) {
    const next = view.indexOf(field);
    assert.ok(next > position, field);
    position = next;
  }
  assert.match(view, /Battery · Design rendering/);
});

test('visible products keep an introduction, 4–6 key facts and every original row exactly once', () => {
  for (const { category, data } of catalog) {
    const { intro, notes, main, details, notice } = overview(category, data);
    assert.ok(intro && intro.split(/\s+/).length <= 60, data.name);
    assert.ok(data.tagline && data.tagline.length <= 80, data.name);
    assert.equal([intro, ...notes].join('\n\n'), data.description.trim().replaceAll('\r', ''), data.name);
    assert.ok(main.length >= 4 && main.length <= 6, data.name);
    const rows = [...main, ...details, ...(notice ? [notice] : [])];
    assert.equal(rows.length, data.specs.length, data.name);
    assert.equal(new Set(rows.map(row => row.key)).size, rows.length, data.name);
    assert.ok(data.specs.every(row => rows.includes(row)), data.name);
    if (category === 'motor' && !rows.some(row => row.key === 'ESC')) {
      for (const key of ['Overall Size', 'Shaft / Thread', 'Mounting Hole']) {
        assert.ok(rows.some(row => row.key === key), data.name + ' ' + key);
      }
    }
  }
});

test('release conditions and long qualifications remain separate from the key facts', () => {
  const note = { key: 'Release Scope', value: 'Evaluation only' };
  const long = { key: 'Size', value: 'Revision and measurement conditions '.repeat(4) };
  const view = overview('gnss', { specs: [long, note], description: 'Headline.\n\nAdditional conditions.' });
  assert.equal(view.notice, note);
  assert.deepEqual(view.main, []);
  assert.deepEqual(view.details, [long]);
  assert.deepEqual(view.notes, ['Additional conditions.']);
});
