---
name: AE-6S 60A FOC TI
ndaa: true
tagline: TI C2000 Sensorless-FOC ESC · 6S LiPo
order: 27
manuals:
  - { label: "한국어", file: /manuals/esc_AE-6S-60A-FOC-TI_manual_ko.pdf }
  - { label: English, file: /manuals/esc_AE-6S-60A-FOC-TI_manual_en.pdf }
specs:
  - { key: MCU, value: "TI TMS320F280049C (C2000 · 100 MHz · FPU/TMU)" }
  - { key: Control, value: "Sensorless FOC (InstaSPIN-FAST)" }
  - { key: Voltage Range, value: "6S LiPo (max 25.2 V)" }
  - { key: Constant Current, value: "60 A" }
  - { key: Power Stage, value: "TI DRV8300 3-phase gate driver · onsemi NVMFS5C612NL MOSFETs" }
  - { key: Interface, value: "DroneCAN (CAN 2.0 · 1 Mbit)" }
  - { key: Position Sensor, value: "MT6701 magnetic encoder (prop parking)" }
  - { key: Telemetry, value: "DroneCAN ESC status + flight recorder (on-board flash)" }
  - { key: Protection, value: "CMPSS hardware overcurrent, trip-zone safe-off, stall supervision" }
  - { key: Firmware, value: "novaX FOC (TI) v1.0.46" }
  - { key: Size, value: "50.12 × 39 mm (esc6288 Rev A PCB outline, CAD)" }
description: |
  The AE-6S 60A FOC TI uses a TI C2000 processor for sensorless motor control with a 20 kHz current loop. DroneCAN carries commands and telemetry, and a magnetic encoder lets the controller park the propeller at a chosen angle.

  Firmware v1.0.46 completed the 95% duty staircase bench test at full 6S charge (25 V). Initial programming uses the BootApp .hex with both flash banks via UniFlash over SWD/JTAG. Subsequent updates use the application .bin over DroneCAN.
firmware:
  - kind: "BootApp (Intel HEX · SWD/JTAG)"
    file: /firmware/esc/ae-6s-60a-foc-ti/novaX_AE-6S-60A-FOC-TI_v1.0.46_BootApp_JTAG.hex
    version: "1.0.46"
    date: "2026-09-02"
    size: "357.4 KB"
    sha256: "a755fb01d79a79bd7fa9788cc48ec85a144ee181adac1c071e54fc7b273e66d7"
    notes: "Bootloader (Bank0) + CRC-stamped application (Bank1) merged into ONE Intel HEX in the C28x word-addressed form that UniFlash / DSLite programs directly. Flash over SWD/JTAG (XDS110) as a single file — both banks in one program cycle, so a board can never sit half-flashed; disconnect the probe before power-cycling. Ship build of v1.0.46 (25 V high-duty stability package: est_freq_sf 1.5 + 2 A flux-weakening floor, bench-verified 95% staircase completion). Do not flash TI-TXT (.txt) images with UniFlash — the loader reads their byte addresses as word addresses and silently drops them."
  - kind: "Application (flat .bin · DroneCAN OTA)"
    file: /firmware/esc/ae-6s-60a-foc-ti/novaX_AE-6S-60A-FOC-TI_v1.0.46_App_CAN.bin
    version: "1.0.46"
    date: "2026-09-02"
    size: "102.8 KB"
    sha256: "1846884e9c32fbbc41b5e94186ed2514d7e17a2c37cd013dcde5ddaad9b96257"
    notes: "Application-only flat binary for the DroneCAN OTA path: the resident bootloader receives it over CAN, CRC-validates it and reflashes Bank1 — no JTAG needed. Requires a board that already runs a working bootloader + application pair (a blank board takes the BootApp .hex above once)."
firmwareNotes: 'Firmware downloads are hosted on this site (the source repository is private); the active product-family source is novaX-ALUX/esc.'
---
