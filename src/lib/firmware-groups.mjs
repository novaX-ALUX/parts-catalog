// One catalog line per firmware "family" with a version picker, so each new build adds an
// option instead of a line. A family is the file name with the entry's own version taken out:
// Copter / Plane, the signed secure-boot builds (_CR, _SB) and each file type (.apj,
// _with_bl.hex, .bin, -verification.json) differ outside the version, so they stay on separate
// lines without a hand-kept list. Shared by the product pages (FirmwareTable) and the Update tab.

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const bare = (v) => String(v ?? '').trim().replace(/^v/i, '');

export function familyKey(file, version) {
  const name = String(file).split('/').pop() || '';
  const v = bare(version);
  if (!v) return name;
  // Whole token only: version 1.0.1 must not eat the "1.0.1" of v1.0.12.
  return name.replace(new RegExp(`(?:^|[-_])v?${escapeRe(v)}(?=$|[-_.])`, 'i'), '');
}

// Newest first, numeric (1.0.10 > 1.0.9).
export const byNewest = (a, b) => bare(b).localeCompare(bare(a), 'en', { numeric: true });

// [{ key, items: [newest, …] }] in the order each family first appears.
export function groupFamilies(items, fileOf = (x) => x.file, versionOf = (x) => x.version, scopeOf = () => '') {
  const groups = new Map();
  for (const it of items) {
    const key = `${scopeOf(it)}|${familyKey(fileOf(it), versionOf(it))}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(it);
  }
  return [...groups].map(([key, list]) => ({ key, items: [...list].sort((a, b) => byNewest(versionOf(a), versionOf(b))) }));
}

// Option text: "v2.0.0 · ArduPilot 4.7.3 (latest)". The ArduPilot base is read from the image
// (firmware-metadata.mjs), never typed into the catalog.
export function versionLabel(version, apName, apVersion, latest) {
  const v = String(version ?? '');
  const shown = /^\d/.test(v) ? `v${v}` : v;
  const ap = apVersion ? ` · ${apName || 'ArduPilot'} ${apVersion}` : '';
  return `${shown}${ap}${latest ? ' (latest)' : ''}`;
}

// Signed secure-boot builds (AF-H7E CR, AF-F4 nano v2 SB) carry _CR / _SB in the file name.
export const isSecureBoot = (file) => /(?:^|[-_])(?:CR|SB)(?=$|[-_.])/.test(String(file).split('/').pop() || '');
