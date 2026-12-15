---
name: AP-RTK X20D
ndaa: true
tagline: "Dual-antenna RTK positioning and heading · DroneCAN"
image: /images/products/gnss_AP-RTK-X20D.png
order: 22
manuals:
  - { label: "한국어", file: /manuals/gnss_AP-RTK-X20D_manual_ko.pdf }
  - { label: English, file: /manuals/gnss_AP-RTK-X20D_manual_en.pdf }
specs:
  - { key: Receiver, value: "u-blox ZED-X20D — single module, dual antenna, HDG 2.00" }
  - { key: GNSS Bands, value: "All-band GNSS on both antennas (L1 / L2 / L5 / L6)" }
  - { key: MCU, value: "STM32F412Rx, ARM Cortex-M4, 512 KB flash" }
  - { key: Compass, value: "PNI RM3100 · 3-axis magnetometer on I2C3" }
  - { key: Heading, value: "Receiver ANT1-to-ANT2 baseline (UBX-NAV-DAHEADING v2) sent as RelPosHeading; the autopilot computes heading with GPS1_MB_OFS as for AP-RTK dual (firmware v1.0.6+)" }
  - { key: Update Rate, value: "Firmware requests 5 Hz navigation at 230400 baud; end-to-end CAN rate requires measurement" }
  - { key: Comm. Protocol, value: "DroneCAN — position, ardupilot.gnss.RelPosHeading (v1.0.6+) and separate magnetometer data" }
  - { key: I/O Ports, value: "2× MMCX antenna · CAN · UART (RTCM input) · USB-C (MCU) — PPS/EVENT and DEBUG (SWD + console) stay on the board, closed by the case" }
  - { key: PCB, value: "R4 · 33.00 × 45.17 mm · 4 layers · 1.2 mm" }
  - { key: Altitude Reference, value: "AMSL on the Korean national geoid KNGeoid24 inside its grid (about 33–39°N, 124–132°E), firmware v1.1.0+ (node parameter GPS_GEOID); the receiver's EGM96 elsewhere" }
  - { key: Firmware, value: "AP_Periph · novaX 1.1.1 · board ID 6205" }
  - { key: Validation Status, value: "Development and validation complete (2026-11-24). Bench checks 2026-09-22: 230400 save, USB and CAN update, heading through the flight controller. v1.1.1 (KNGeoid24, 2026-12-03): all 180,320 official geoid nodes checked in the firmware" }
  - { key: Size, value: "49.1 × 37.0 × 16.3 mm (V1.1 case, CAD)" }
  - { key: Images, value: "V1.1 enclosure renders · gallery includes R3 PCB renders" }
  - { key: Release Scope, value: "Firmware 1.1.1 is for engineering evaluation only. It is not production or flight qualified." }
  - { key: Operating Voltage, value: "5 V supply via CAN (nominal)" }
description: |
  The AP-RTK X20D uses two antennas to determine position and heading, even when stationary. It sends heading and separate compass readings to the flight controller over DroneCAN. The flight controller handles yaw fusion.
pinoutImage: /images/products/gnss_AP-RTK-X20D_pinout.png
pinoutNotes: 'Listed from pin 1 (the Pinout image shows each connector as seen and marks pin 1; final R4 board, standard order): ① UART (5V · RX · TX · GND) · ② CAN (5V · CAN_H · CAN_L · GND) · ANT1 · ANT2 (MMCX). PPS/EVENT and DEBUG are on the board only; the case closes them.'
firmware:
  - kind: "AP_Periph (DroneCAN update)"
    file: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.1.1.bin
    version: "1.1.1"
    date: "2026-12-03"
    size: "308 KB"
    sha256: "31316dc5f999a3e92f093d7d7e396474fcfa42fab69d158f35de62116aa5af9b"
    notes: "Application binary for a DroneCAN update: Mission Planner DroneCAN screen → MAVlink-CAN1 → Update firmware (about 2.5 min expected). Mission Planner reports done after sending the last chunk; afterwards its DroneCAN screen shows Name AP-RTK X20D v1.1.1 and SW Version 1.1.1. Reports AMSL on the Korean KNGeoid24 geoid."
  - kind: "AP_Periph (.apj package)"
    file: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.1.1.apj
    version: "1.1.1"
    date: "2026-12-03"
    size: "341 KB"
    sha256: "0a2fd34b047cdd6b2c25cc79680d1d90a78e860985ea94c7157789eb578516e4"
    notes: "Board ID 6205 application package for the catalog Web Updater → Firmware Update, or any ArduPilot-compatible uploader, over the X20D USB-C port."
    method: ardupilot
    webPath: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.1.1.apj
  - kind: "Bootloader + App (merged HEX)"
    file: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.1.1_with_bl.hex
    version: "1.1.1"
    date: "2026-12-03"
    size: "1024 KB"
    sha256: "5c984a450407180a821556ba12bd7be13023fbfab0fe075a36894764e1d993a4"
    notes: "First-article image at 0x08000000 with the unchanged v1.0.5 bootloader, for the catalog Web Updater → DFU Recovery or SWD/ST-Link on a blank board. Raw DFU/SWD does not enforce board ID."
    method: dfu
    webPath: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.1.1_with_bl.hex
  - kind: "Release verification (JSON)"
    file: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.1.1-verification.json
    version: "1.1.1"
    date: "2026-12-03"
    size: "9 KB"
    sha256: "15b1c247de9f95a0b6a8ae59907509d10b8c96d8802554e80fabc25c345473cc"
    notes: "File sizes and SHA-256 hashes, source patches, KNGeoid24 source and host checks (all 180,320 official geoid nodes exact), and the planned bench checks. Not a flashable image."
  - kind: "AP_Periph (DroneCAN update)"
    file: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.0.6.bin
    version: "1.0.6"
    date: "2026-09-22"
    size: "202 KB"
    sha256: "a3cebac9e31272eb0211065c70c1568d9af6bc13549abb8e1cc6bc519ed315b1"
    notes: "Previous release (rollback). Application binary for a DroneCAN update: Mission Planner DroneCAN → MAVlink-CAN1 → Update firmware (MAVCAN bench: 202 KB in 91–94 s)."
  - kind: "AP_Periph (.apj package)"
    file: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.0.6.apj
    version: "1.0.6"
    date: "2026-09-22"
    size: "202 KB"
    sha256: "cb5dd563e7402711ab647a65e19e84fa42de9965196d94ab82c38868ed6d35b8"
    notes: "Board ID 6205 application package for the catalog Web Updater → Firmware Update, or any ArduPilot-compatible uploader, over the X20D USB-C port (bench: about 6 s). The peripheral answers the MAVLink reboot-to-bootloader command, so no button is needed."
    method: ardupilot
    webPath: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.0.6.apj
  - kind: "Bootloader + App (merged HEX)"
    file: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.0.6_with_bl.hex
    version: "1.0.6"
    date: "2026-09-22"
    size: "731 KB"
    sha256: "2ead38ac0865ab67d1c5db27fcaf67ccad5aa4f86a657feb463f38429619d5de"
    notes: "First-article image at 0x08000000 with the v1.0.5 bootloader, for the catalog Web Updater → DFU Recovery (🛠 Enter DFU works buttonless on this board) or SWD/ST-Link on a blank board. Raw DFU/SWD does not enforce board ID; verify X20D R3 hardware before programming."
    method: dfu
    webPath: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.0.6_with_bl.hex
  - kind: "Release verification (JSON)"
    file: /firmware/gnss/AP-RTK-X20D/AP-RTK_X20D-v1.0.6-verification.json
    version: "1.0.6"
    date: "2026-09-22"
    size: "8 KB"
    sha256: "11fac41410e6fc7a6ee122c8e07fc1bfe923e2c9c17c8a7c2980d34169fd2460"
    notes: "File sizes and SHA-256 hashes, source patches, bench results (heading through the flight controller moving-baseline path) and Windows build provenance. Not a flashable image."
firmwareNotes: |
  v1.1.1 (2026-12-03): inside Korea the node reports AMSL = ellipsoid height − KNGeoid24 (NGII national geoid, the official grid built in losslessly) instead of the receiver's low-resolution EGM96 — Seoul −43 cm, Incheon −52 cm, Jeju +23 cm, Ulleungdo −1.15 m. The node parameter GPS_GEOID = 0 restores the receiver value. No flight-controller change; keep GPS_DRV_OPTIONS bit 4 (16) off so the autopilot uses AMSL. From v1.1.1 the Mission Planner DroneCAN screen shows the version (Name AP-RTK X20D v1.1.1, SW Version 1.1.1). Bootloader unchanged. v1.0.6 stays listed for rollback.
  Heading works like AP-RTK dual: the X20D sends its ANT1 → ANT2 baseline (RelPosHeading) and the autopilot computes the heading from GPS1_MB_OFS — see Configuration (ANT1 front, the AP-RTK dual parameters). Earlier versions (v1.0.5 and before) reported heading with ANT1 at the rear. The receiver is moved to 230400 baud once and saved; boards with an older bootloader get the new one from Mission Planner's bootloader update over the X20D USB port. Native Windows GCC 10.2.1 build (Cygwin, no WSL). Product firmware string: novaX AP-RTK X20D v1.1.1; DroneCAN GetNodeInfo reports 1.1.1 (v1.0.6 and earlier reported the upstream AP_Periph numeric version 1.8). Board ID 6205; never substitute dual (1085) or G5H (6206) images. Raw DFU/SWD does not enforce board ID. The catalog Web Updater is enabled for this target over the USB-C port: Firmware Update takes the .apj (bench 2026-09-22: MAVLink reboot to bootloader, program, CRC match, 40 parameters preserved) and DFU Recovery takes the merged .hex (bench: buttonless 🛠 Enter DFU reached 0483:DF11 in 2.1 s, then erase, write and verify). The field path is a DroneCAN update with the .bin from Mission Planner's DroneCAN screen over MAVlink-CAN1 (not SLCAN, which takes over the flight controller link): 202 KB took 91–94 s on the bench; v1.1.1 (308 KB) about 2.5 min.
configImages:
  - { src: /images/products/gnss_AP-RTK-X20D_antenna-setup.png, caption: "Antenna placement & wiring — Master (ANT1) front, Slave (ANT2) rear, ≥ 500 mm apart" }
  - { src: /images/products/gnss_AP-RTK-dual_offset-convention.png, caption: "Moving-baseline offset sign convention (X / Y / Z)" }
configParams:
  - { name: CAN_P1_DRIVER, value: "1", section: "DroneCAN connection & heading", note: "Enable the autopilot (H7E) CAN1 port (reboot required after change)" }
  - { name: CAN_D1_PROTOCOL, value: "1", section: "DroneCAN connection & heading", note: "DroneCAN protocol on the CAN1 driver" }
  - { name: GPS1_TYPE, value: "9", section: "DroneCAN connection & heading", note: "DroneCAN GPS. On firmware older than 4.6 the parameter is GPS_TYPE = 9" }
  - { name: GPS_AUTO_CONFIG, value: "2", section: "DroneCAN connection & heading", note: "Automatically configure the DroneCAN GPS" }
  - { name: GPS1_MB_TYPE, value: "1", section: "DroneCAN connection & heading", note: "Enable dual-antenna moving baseline (unlocks the offsets below). Pre-4.6: GPS_MB1_TYPE = 1" }
  - { name: GPS1_MB_OFS_X, value: "0.50", section: "DroneCAN connection & heading", note: "Master(ANT1) is 0.50 m in front of Slave(ANT2) → +0.50 (positive = Master in front). Set to your measured separation. Pre-4.6: GPS_MB1_OFS_X" }
  - { name: GPS1_MB_OFS_Y, value: "0", section: "DroneCAN connection & heading", note: "0 on the centerline (positive = Master to the right of Slave). Pre-4.6: GPS_MB1_OFS_Y" }
  - { name: GPS1_MB_OFS_Z, value: "0", section: "DroneCAN connection & heading", note: "0 at equal height (positive = Master below Slave). Pre-4.6: GPS_MB1_OFS_Z" }
  - { name: EK3_SRC1_YAW, value: "3", section: "DroneCAN connection & heading", note: "GPS yaw with compass fallback (use 2 for GPS-only yaw)" }
  - { name: AHRS_EKF_TYPE, value: "3", section: "DroneCAN connection & heading", note: "Heading works only when AHRS uses EKF3" }
  - { name: EK3_ENABLE, value: "1", section: "DroneCAN connection & heading", note: "Enable EKF3" }
  - { name: GPS1_POS_X, value: "0.25", section: "Position offset · Master antenna → vehicle CoG (example — measure on your airframe)", note: "Master antenna fore/aft offset from the center of gravity in meters (positive = in front of CoG). Example: with the CoG at the midpoint of the 500 mm baseline, the front Master antenna is half the baseline ahead → +0.25 m. Pre-4.6: GPS_POS1_X" }
  - { name: GPS1_POS_Y, value: "0.00", section: "Position offset · Master antenna → vehicle CoG (example — measure on your airframe)", note: "Lateral offset (positive = to the right of CoG). Example: the Master antenna sits on the airframe centerline (Figure 1), so 0. Pre-4.6: GPS_POS1_Y" }
  - { name: GPS1_POS_Z, value: "-0.10", section: "Position offset · Master antenna → vehicle CoG (example — measure on your airframe)", note: "Vertical offset (positive = below CoG). Example: the antenna is mounted 0.10 m above the CoG → −0.10 m. Pre-4.6: GPS_POS1_Z" }
configNotes: |
  Recommended layout (Figure 1): ANT1 Master at the front, ANT2 Slave at the rear, both on the airframe centerline at equal height, with the baseline parallel to the flight direction (heading). The example below uses a 500 mm (0.50 m) separation. Parameter names follow ArduPilot 4.6+ (GPS1_…); the equivalent pre-4.6 names are noted in each row. Layout and parameters are the same as AP-RTK dual from X20D firmware v1.0.6: the X20D sends its ANT1 → ANT2 baseline (RelPosHeading) and the autopilot computes the heading from the offsets below. X20D firmware v1.0.5 and earlier reports heading with ANT1 at the rear and ignores these offsets.

  1. Wiring — Connect the module's CAN port to the autopilot (H7E) CAN1 port with the supplied cable, as shown in Figure 1. The module is powered from the same connector (5 V).
  2. Antenna mounting — Following Figure 1, mount ANT1 (Master) toward the nose and ANT2 (Slave) toward the tail on the centerline. Connect the cables by the port names engraved on the case — on the X20D the ANT1 port is the other MMCX connector than on AP-RTK dual. Keep at least 500 mm between antennas at equal height with a clear, unobstructed sky view (avoid windows and obstructions). A longer baseline gives a more accurate heading.
  3. Offset parameters — Offsets run from the Slave to the Master antenna in body frame: +X = Master in front, +Y = Master to the right, +Z = Master below the Slave (see Figure 2 for the sign convention). For the recommended layout: GPS1_MB_OFS_X = 0.50, GPS1_MB_OFS_Y = 0, GPS1_MB_OFS_Z = 0. Set GPS1_MB_OFS_X to the separation you actually measured (in meters), then reboot the autopilot. If the offsets differ from the measured antenna separation by more than 20 %, the autopilot rejects the heading.
  4. Heading check — In Mission Planner's flight data screen watch the gpsyaw value: rotate the airframe and confirm the reported heading follows. The onboard RM3100 compass is detected automatically over DroneCAN and serves as fallback (EK3_SRC1_YAW = 3); calibrate it in Mission Planner.
  5. RTK corrections — Inject RTCM corrections from an RTK base station or an NTRIP (CORS) service via the ground station. Wait for the GPS status to reach RTK Fixed for centimeter-level positioning.
  6. Antenna position offset (Position offset table) — The X20D reports its position at ANT1. Measure the Master (ANT1) antenna position relative to the vehicle's center of gravity and enter it in GPS1_POS_X/Y/Z (pre-4.6: GPS_POS1_X/Y/Z): +X forward, +Y right, +Z below the CoG. The table values (0.25 / 0.00 / −0.10) are only an example for the Figure 1 layout — Master on the centerline, 0.25 m (half the 500 mm baseline) ahead of a CoG at the baseline midpoint, antenna 0.10 m above it — so measure your own airframe. This improves position accuracy and is independent of the heading offsets in step 3.
gallery:
  - { src: /images/products/gnss_AP-RTK-X20D_iso.png, caption: Isometric }
  - { src: /images/products/gnss_AP-RTK-X20D_front.png, caption: Front }
  - { src: /images/products/gnss_AP-RTK-X20D_back.png, caption: Back }
  - { src: /images/products/gnss_AP-RTK-X20D_left.png, caption: Left }
  - { src: /images/products/gnss_AP-RTK-X20D_right.png, caption: Right }
  - { src: /images/products/gnss_AP-RTK-X20D_top.png, caption: Top }
  - { src: /images/products/gnss_AP-RTK-X20D_bottom.png, caption: Bottom }
  - /images/products/gnss_AP-RTK-X20D_R3_top_isometric.png
  - /images/products/gnss_AP-RTK-X20D_R3_bottom_isometric.png
  - /images/products/gnss_AP-RTK-X20D_R3_top.png
  - /images/products/gnss_AP-RTK-X20D_R3_bottom.png
---
