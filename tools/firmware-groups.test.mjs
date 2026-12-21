import assert from 'node:assert/strict';
import { test } from 'node:test';
import { familyKey, groupFamilies, versionLabel, isSecureBoot } from '../src/lib/firmware-groups.mjs';

test('a family is the file name without its own version: vehicle, CR/SB and file type stay apart', () => {
  assert.equal(familyKey('/firmware/fc/af-h7e/AF-H7E-v2.0.0-Copter.apj', '2.0.0'), 'AF-H7E-Copter.apj');
  assert.equal(familyKey('AF-H7E-v1.3.0-Copter.apj', '1.3.0'), 'AF-H7E-Copter.apj');
  assert.notEqual(familyKey('AF-H7E-v2.0.0-Plane.apj', '2.0.0'), familyKey('AF-H7E-v2.0.0-Copter.apj', '2.0.0'));
  assert.notEqual(familyKey('AF-H7E-v2.0.0-Copter_with_bl.hex', '2.0.0'), familyKey('AF-H7E-v2.0.0-Copter.apj', '2.0.0'));
  assert.notEqual(familyKey('AF-H7E_CR-v1.0.2-Plane.apj', '2.0.0'), familyKey('AF-H7E-v2.0.0-Plane.apj', '2.0.0'));
  assert.notEqual(familyKey('AF-F4_nano_v2_SB-v1.1.0-Copter.apj', '1.1.0'), familyKey('AF-F4_nano_v2-v1.0.12.apj', '1.0.12'));
  // whole token only: 1.0.1 must not eat part of 1.0.12
  assert.equal(familyKey('X-v1.0.12.apj', '1.0.1'), 'X-v1.0.12.apj');
  assert.equal(familyKey('novaX_12S_F415_2.29_Bootloader_PB4_32K_V16.hex', 'V16'), 'novaX_12S_F415_2.29_Bootloader_PB4_32K.hex');
});

test('families keep first-seen order and list versions newest first (numeric)', () => {
  const items = ['1.0.9', '1.0.10', '2.0.0'].flatMap((v) => [
    { file: `/f/A-v${v}-Copter.apj`, version: v },
    { file: `/f/A-v${v}-Plane.apj`, version: v },
  ]);
  const g = groupFamilies(items);
  assert.equal(g.length, 2);
  assert.deepEqual(g[0].items.map((i) => i.version), ['2.0.0', '1.0.10', '1.0.9']);
  assert.ok(g[0].items.every((i) => i.file.endsWith('Copter.apj')));
  // scope keeps two boards apart even if a file name repeats
  assert.equal(groupFamilies([{ file: 'a.bin', version: '1', p: 'A' }, { file: 'a.bin', version: '1', p: 'B' }], undefined, undefined, (x) => x.p).length, 2);
});

test('option text carries the ArduPilot base; secure-boot builds are recognised by name', () => {
  assert.equal(versionLabel('2.0.0', 'ArduPilot', '4.7.3', true), 'v2.0.0 · ArduPilot 4.7.3 (latest)');
  assert.equal(versionLabel('1.0.2', 'ArduPilot', '4.6.3', false), 'v1.0.2 · ArduPilot 4.6.3');
  assert.equal(versionLabel('V16', '', '', false), 'V16');
  assert.ok(isSecureBoot('/firmware/fc/af-h7e-cr/AF-H7E_CR-v1.0.2-Plane.apj'));
  assert.ok(isSecureBoot('AF-F4_nano_v2_SB-v1.1.0-Copter.apj'));
  assert.ok(!isSecureBoot('AF-H7E-v2.0.0-Plane.apj'));
  assert.ok(!isSecureBoot('AF-H7_nano_v2-v0.1.0-Copter.apj'));
});
