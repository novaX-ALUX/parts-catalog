import { existsSync, readFileSync, statSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// ArduPilot keeps THISFIRMWARE ("ArduCopter V4.6.3") in the image even when a custom firmware
// string renames the build, so the base version is read from the file, never from catalog text.
const AP_VERSION = /(ArduCopter|ArduPlane|ArduRover|ArduSub|AP_Periph) V(\d+\.\d+\.\d+(?:-[a-z0-9]+)?)/;

// The bytes the board runs: .apj = zlib image in JSON, .hex = Intel HEX data records
// (in file order; merged images can overlap), anything else = raw.
function firmwareImage(filename) {
  const ext = path.extname(filename).toLowerCase();
  if (ext === '.apj') return inflateSync(Buffer.from(JSON.parse(readFileSync(filename, 'utf8')).image, 'base64'));
  if (ext === '.hex') {
    const parts = [];
    for (const line of readFileSync(filename, 'latin1').split(/\r?\n/)) {
      if (line[0] === ':' && line.slice(7, 9) === '00') parts.push(Buffer.from(line.slice(9, 9 + 2 * parseInt(line.slice(1, 3), 16)), 'hex'));
    }
    return Buffer.concat(parts);
  }
  return readFileSync(filename);
}

// '' when the file is not an ArduPilot build (AM32, Betaflight, ESC images).
export function readArduPilotVersion(filename) {
  const m = AP_VERSION.exec(firmwareImage(filename).toString('latin1'));
  if (!m) return { apName: '', apVersion: '' };
  return { apName: m[1] === 'AP_Periph' ? 'AP_Periph' : 'ArduPilot', apVersion: m[2] };
}

// publicDir comes from Astro's resolved config, never the bundled module location.
export function readFirmwareMetadata(publicDir, webPath) {
  if (typeof webPath !== 'string' || !webPath.startsWith('/firmware/') || /[\\?#%]/.test(webPath) || webPath.split('/').includes('..')) {
    throw new Error(`Invalid public firmware path: ${webPath}`);
  }
  const root = path.resolve(fileURLToPath(new URL(publicDir)));
  const filename = path.resolve(root, `.${webPath}`);
  if (!filename.startsWith(`${root}${path.sep}`)) throw new Error('Firmware path escapes publicDir');
  const stat = statSync(filename); // Missing input must stop the build, not silently downgrade it.
  if (!stat.isFile() || !stat.size) throw new Error(`Empty/non-file firmware: ${webPath}`);
  return {
    size: `${Math.round(stat.size / 1024).toLocaleString('en-US')} KB`,
    signed: existsSync(`${filename}.aff4t10.json`),
    ...readArduPilotVersion(filename),
  };
}
