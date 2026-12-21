import assert from 'node:assert/strict';
import { test } from 'node:test';
import { statSync } from 'node:fs';
import { readFirmwareMetadata } from '../src/lib/firmware-metadata.mjs';

const publicDir = new URL('../public/', import.meta.url);
test('firmware metadata uses the explicit public root and preserves signed/unsigned distinction', () => {
  const signed = '/firmware/fc/af-f4-nano-v2/AF-F4_nano_v2-v1.0.11.apj';
  assert.deepEqual(readFirmwareMetadata(publicDir, signed), {
    size: `${Math.round(statSync(new URL(`.${signed}`, publicDir)).size / 1024).toLocaleString('en-US')} KB`,
    signed: true,
    apName: 'ArduPilot',
    apVersion: '4.6.3',
  });
  assert.equal(readFirmwareMetadata(publicDir, '/firmware/fc/af-f4-nano/AF-F4_nano-v1.2.3.apj').signed, false);
});
test('the ArduPilot base comes from the image itself (apj, merged hex, raw bin), empty for other firmware', () => {
  const ap = (p) => { const m = readFirmwareMetadata(publicDir, p); return `${m.apName} ${m.apVersion}`.trim(); };
  assert.equal(ap('/firmware/fc/af-h7e/AF-H7E-v2.0.0-Copter.apj'), 'ArduPilot 4.7.3');
  assert.equal(ap('/firmware/fc/af-h7e/AF-H7E-v1.3.0-Plane_with_bl.hex'), 'ArduPilot 4.6.3');
  assert.equal(ap('/firmware/fc/af-h7e-cr/AF-H7E_CR-v1.0.2-Plane.apj'), 'ArduPilot 4.6.3');
  assert.equal(ap('/firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.1.1.bin'), 'AP_Periph 1.8.0-dev');
  assert.equal(ap('/firmware/fc/af-h7-nano-v2/AF-H7_nano_v2-v0.1.0-Betaflight-2026.12.2.hex'), '');
});
test('missing assets and paths outside the firmware directory fail the build', () => {
  for (const path of ['/firmware/missing.apj', '/firmware/', '/firmware/../../package.json', '/firmware/../admin/index.html', '/firmware/%2e%2e/secret', '/firmware/..\\secret', 'https://evil.example/fw.apj']) {
    assert.throws(() => readFirmwareMetadata(publicDir, path));
  }
});
