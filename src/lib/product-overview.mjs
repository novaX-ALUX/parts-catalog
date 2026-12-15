// Only choose already documented rows. Keep their values and qualifications intact.
const priority = {
  battery: ['Capacity', 'Cell Count', 'Nominal Voltage', 'Nominal Energy', 'Discharge Rating', 'Weight'],
  gnss: ['Size', 'Compass', 'GNSS Bands', 'Comm. Protocol', 'MCU', 'Weight', 'Receiver', 'Chipset'],
  motor: ['KV Value', 'Rated Voltage', 'Shaft / Thread', 'Mounting Hole', 'Overall Size', 'Recommended Prop', 'Motor Weight'],
  combo: ['KV Value', 'Voltage Range', 'Interface', 'ESC', 'Size', 'Recommended Prop'],
  fc: ['MCU', 'IMU', 'Barometer', 'Blackbox', 'Size', 'Mount Hole', 'Weight', 'Operating Voltage'],
  esc: ['Voltage Range', 'Constant Current', 'Burst Current', 'Interface', 'Supported Protocols', 'Size', 'Weight', 'MCU', 'Control'],
  pmu: ['Battery Input', 'Continuous Current', 'Size', 'PCB', 'FC Power Port', 'Digital Monitor', 'Battery Outputs', 'ESC Outputs'],
  camera: ['Resolution', 'Frame Rate', 'Interface', 'Pixel Pitch', 'FOV (Horizontal)', 'Module Size', 'Detector Type', 'NETD', 'Output (SoC)', 'Output (FPGA)', 'Camera', 'Control Mode', 'Stabilization', 'Max. Control Range', 'Voltage', 'Power Consumption'],
  rc: ['Firmware', 'Internal RF', 'Frequency', 'Channels', 'Output Protocol', 'Power', 'Power Input', 'Size', 'Display', 'Ports', 'MCU']
};

export function overview(category, product) {
  const { specs, description = '' } = product;
  const type = category === 'motor' && specs.some(row => row.key === 'ESC') ? 'combo' : category;
  const notice = specs.find(row => row.key === 'Release Scope');
  const rows = specs.filter(row => row !== notice);
  const keys = priority[type] ?? [];
  const short = rows.filter(row => row.value.length <= 85);
  const ordered = keys.map(key => short.find(row => row.key === key)).filter(Boolean);
  const main = (ordered.length >= 4 ? ordered : [...ordered, ...short.filter(row => !ordered.includes(row))]).slice(0, 6);
  const details = rows.filter(row => !main.includes(row));
  const [intro, ...notes] = description.trim().split(/\r?\n[ \t]*\r?\n/);
  return { intro, notes, main, details, notice };
}
