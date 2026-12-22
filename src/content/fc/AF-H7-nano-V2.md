---
name: AF-H7 nano V2
ndaa: true
tagline: "H743 flight controller · Dual IMUs · 2–8S LiPo"
image: /images/products/fc_AF-H7-nano-V2.png
order: 21
manuals:
  - { label: "User Guide (booklet)", file: /manuals/fc_AF-H7-nano-V2_user_guide.pdf }
specs:
  - { key: MCU, value: "STM32H743VIH6, 480 MHz (1 MB RAM, 2 MB Flash)" }
  - { key: IMU, value: "2× ICM-42688-P" }
  - { key: Barometer, value: "DPS368" }
  - { key: Compass, value: "IST8310 (onboard)" }
  - { key: OSD, value: "Analog OSD — camera in, VTX out" }
  - { key: Operating Voltage, value: "2–8S LiPo (up to 33.6 V) · both regulators rated 60 V, 36 V TVS on the battery input" }
  - { key: Output Voltage, value: "5 V / 1.5 A with 6.5 V or more at the FC battery input · 12 V / 1.2 A with 13.5 V or more at the FC battery input (VTX, DJI O3) — below that the output follows the battery · 5 V port rail for GPS, receiver and CAN that also runs from USB alone (unplug those devices, or use a USB-C supply of 1.5 A or more)" }
  - { key: ESC Port, value: "10-pin JST-SH: VBAT · VBAT · GND · GND · M1–M4 · CUR · TEL — straight 1:1 cable to the novaX AE-8S-60A 4-in-1 V2 ESC" }
  - { key: Current & Telemetry, value: "ESC current on the ESC port (PC1, 101 A per volt in ArduPilot, 99 in Betaflight — matched to the ESC) · ESC telemetry on SERIAL7 (UART7 RX)" }
  - { key: PWM Output, value: "10 motor/servo channels (M1–M4 on the ESC port and pads, S5–S10 on pads) + 1 WS2812 LED pad" }
  - { key: Motor Order, value: "Betaflight order out of the box — 1 rear right · 2 front right · 3 rear left · 4 front left; ArduPilot default FRAME_TYPE 12 (BetaFlightX), so the 1:1 ESC cable needs no remapping" }
  - { key: Power Select Pads, value: "Camera 5 V or VBAT (JP1 on the bottom) · analog VTX 12 V or VBAT (JP2 on the top) — 3-pad solder jumpers: cut 1-2, then bridge 2-3 (never all three); VBAT only for devices rated for the pack" }
  - { key: Buzzer / Switch, value: "BZ+ pad (5 V or 12 V by solder jumper) and BZ− on a 30 V 5.8 A MOSFET — a buzzer, or on/off for another device (ArduPilot relay · Betaflight PINIO)" }
  - { key: Production Pads, value: "VBUS · D+ · D− · GND · BOOT0 · 3V3 test pads on a 2.54 mm row — flashing jigs program several boards over one USB hub, no button" }
  - { key: Serial Mapping, value: "SERIAL1 = USART1 · SERIAL2 = USART2 · SERIAL3 = USART3 · SERIAL4 = UART4 · SERIAL6 = USART6 · SERIAL7 = UART7 · SERIAL8 = UART8 (USB = SERIAL0)" }
  - { key: Ports, value: "GPS + compass · ELRS/RC · analog VTX · analog camera · DJI O3 · OpenIPC · CAN (JST-GH, Pixhawk order) · SWD pads" }
  - { key: CAN, value: "1 port · TI TCAN3413 3.3 V CAN FD transceiver — works on USB power" }
  - { key: USB Input, value: "USB-C (firmware & power) · 5.1 kΩ CC resistors, so C-to-C cables and chargers power it" }
  - { key: Blackbox, value: "microSD card — ArduPilot reads FAT32 and exFAT cards; Betaflight reads FAT32 only (use 32 GB or smaller, or format a larger card as FAT32)" }
  - { key: Size, value: "38.5 × 38.5 mm" }
  - { key: Mount Hole, value: "30.5 × 30.5 mm / Ø4 mm" }
  - { key: Core Chips, value: "MCU ST · IMU TDK · barometer Infineon · regulators MPS (USA) · LDOs and CAN TI · capacitors Samsung / Murata · resistors Yageo · 27 MHz crystal TXC — non-Chinese makers; the analog OSD chip (no non-Chinese part is made), the two 100 V input capacitors, the 12 V coil, the OR diodes, a few connectors, the LEDs, the boot button and the SD / USB-C sockets are the exceptions until the next board revision" }
  - { key: Validation Status, value: "Development and validation complete (2026-11-24) — schematic, placement and routing (2026-11-04) checked pin for pin" }
  - { key: Firmware, value: "ArduPilot 4.7.3 (Copter · Plane, board ID 6208) and Betaflight 2026.12.2" }
description: |
  The AF-H7 nano V2 connects to the AE-8S 60A 4IN1 V2 with one 10-pin cable for power, four motor signals, current and telemetry. It retains the 30.5 mm mounting pattern and two motion sensors.

  The GPS, receiver and CAN ports also run from USB. Unplug these devices or use a USB-C supply rated for at least 1.5 A.
pinoutImages:
  - /images/products/fc_AF-H7-nano-V2_pinout.png
pinoutNotes: |
  Figure: top connectors, then the bottom solder pads seen from below (left and right swapped). Pin numbers are the connector's own pin 1, marked with a red 1.
  The 5 V on GPS, RC and CAN is the USB-or-battery rail; the camera 5 V is the battery 5 V regulator; 12 V and VBAT come only from the battery. The camera and VTX supplies can be moved to VBAT with their solder jumpers (JP1 on the bottom, JP2 on the top). JP2 moves only the analog VTX; the digital (DJI) VTX port stays on 12 V. UART4 goes to both the DJI O3 and OpenIPC connectors — use one of them. Motor pads M1–M4 are the ESC port's M1–M4 (Betaflight order).
  Battery floor: 12 V / 1.2 A with 13.5 V or more at the FC battery input, 5 V / 1.5 A with 6.5 V or more at the FC battery input; below that the outputs follow the battery. The OSD shows the battery from the FC's own divider, and the OSD battery reading can be about 6.0 % high before calibration (calculated at 6.5 V at the FC battery input) — keep 14.5 V / 7.0 V on an uncalibrated OSD. Below the floor the 12 V output gives an analog VTX at most 9.9 W on an empty 3S.
pinTable:
  - name: ESC
    type: JST-SH 1.0 mm 10P (JST SM10B-SRSS-TB)
    mapping: Straight 1:1 cable to the AE-8S-60A 4-in-1 V2 ESC · M1–M4 = PWM1–4 · CUR to PC1 (101 A per volt in ArduPilot, 99 in Betaflight) · TEL to SERIAL7 (UART7 RX)
    pins:
      - { pin: 1, signal: VBAT, function: "Battery voltage from the ESC" }
      - { pin: 2, signal: VBAT, function: "Battery voltage from the ESC" }
      - { pin: 3, signal: GND, function: "Ground" }
      - { pin: 4, signal: GND, function: "Ground" }
      - { pin: 5, signal: M1, function: "Motor 1 (PWM1 · PB0)" }
      - { pin: 6, signal: M2, function: "Motor 2 (PWM2 · PB1)" }
      - { pin: 7, signal: M3, function: "Motor 3 (PWM3 · PA0)" }
      - { pin: 8, signal: M4, function: "Motor 4 (PWM4 · PA1)" }
      - { pin: 9, signal: CUR, function: "ESC current sense to PC1" }
      - { pin: 10, signal: TEL, function: "ESC telemetry to UART7 RX (SERIAL7_PROTOCOL 16)" }
  - name: GPS
    type: JST-SH 1.0 mm 6P
    mapping: SERIAL3 (USART3) + I2C1 — GPS with compass, novaX AP-M10 order
    pins:
      - { pin: 1, signal: SDA, function: "I2C1 data (compass)" }
      - { pin: 2, signal: SCL, function: "I2C1 clock (compass)" }
      - { pin: 3, signal: RX, function: "USART3 RX — from the GPS TX" }
      - { pin: 4, signal: TX, function: "USART3 TX — to the GPS RX" }
      - { pin: 5, signal: 5V, function: "5 V (also on USB alone: unplug devices or use a 1.5 A USB-C supply)" }
      - { pin: 6, signal: GND, function: "Ground" }
  - name: RC
    type: JST-SH 1.0 mm 4P
    mapping: SERIAL6 (USART6) — ELRS / CRSF or SBUS receiver
    pins:
      - { pin: 1, signal: 5V, function: "5 V (also on USB alone: unplug devices or use a 1.5 A USB-C supply)" }
      - { pin: 2, signal: GND, function: "Ground" }
      - { pin: 3, signal: RX, function: "USART6 RX — receiver TX / SBUS" }
      - { pin: 4, signal: TX, function: "USART6 TX — receiver RX" }
  - name: VTX
    type: JST-SH 1.0 mm 4P
    mapping: SERIAL1 TX (USART1) — 12 V analog VTX, OSD video out and VTX control
    pins:
      - { pin: 1, signal: 12V, function: "12 V by default, or VBAT with solder jumper JP2 (top)" }
      - { pin: 2, signal: GND, function: "Ground" }
      - { pin: 3, signal: VIDEO, function: "Video out (with OSD)" }
      - { pin: 4, signal: TX, function: "USART1 TX — SmartAudio / Tramp" }
  - name: CAMERA
    type: JST-SH 1.0 mm 3P
    mapping: Analog camera in — the OSD overlays it
    pins:
      - { pin: 1, signal: 5V, function: "5 V by default (battery 5 V regulator), or VBAT with solder jumper JP1 (bottom)" }
      - { pin: 2, signal: GND, function: "Ground" }
      - { pin: 3, signal: VIDEO, function: "Camera video in" }
  - name: DJI O3
    type: JST-SH 1.0 mm 6P
    mapping: SERIAL4 (UART4) MSP · SBUS = SERIAL2 RX (USART2) — 12 V digital VTX
    pins:
      - { pin: 1, signal: 12V, function: "12 V (battery only)" }
      - { pin: 2, signal: GND, function: "Ground" }
      - { pin: 3, signal: TX, function: "UART4 TX — to the air unit RX" }
      - { pin: 4, signal: RX, function: "UART4 RX — from the air unit TX" }
      - { pin: 5, signal: GND, function: "Ground" }
      - { pin: 6, signal: SBUS, function: "SBUS from the air unit — USART2 RX" }
  - name: OpenIPC
    type: JST-GH 1.25 mm 6P
    mapping: SERIAL4 (UART4) — battery voltage for the camera; UART4 is shared with DJI O3
    pins:
      - { pin: 1, signal: VBAT, function: "Battery voltage" }
      - { pin: 2, signal: VBAT, function: "Battery voltage" }
      - { pin: 3, signal: TX, function: "UART4 TX" }
      - { pin: 4, signal: RX, function: "UART4 RX" }
      - { pin: 5, signal: GND, function: "Ground" }
      - { pin: 6, signal: GND, function: "Ground" }
  - name: CAN
    type: JST-GH 1.25 mm 4P
    mapping: CAN1 (FDCAN1) — Pixhawk CAN order, TI TCAN3413
    pins:
      - { pin: 1, signal: 5V, function: "5 V (also on USB alone: unplug devices or use a 1.5 A USB-C supply)" }
      - { pin: 2, signal: CAN_H, function: "CAN high" }
      - { pin: 3, signal: CAN_L, function: "CAN low" }
      - { pin: 4, signal: GND, function: "Ground" }
  - name: SWD
    type: 4 solder pads (top, beside USB-C)
    mapping: Debug and recovery — Betaflight SWD pad order
    pins:
      - { pin: 1, signal: 3V3, function: "MCU 3.3 V" }
      - { pin: 2, signal: GND, function: "Ground" }
      - { pin: 3, signal: SWDIO, function: "SWD data" }
      - { pin: 4, signal: SWCLK, function: "SWD clock" }
firmware:
  - kind: "ArduPilot Copter 4.7.3 (.apj package)"
    file: /firmware/fc/af-h7-nano-v2/AF-H7_nano_v2-v0.1.0-Copter.apj
    version: "0.1.0"
    date: "2026-12-21"
    size: "1.4 MB"
    sha256: "5eaec0396e4626e1ede56276f1e55d605ee0e509df2098d708ca1febec1d46cf"
    notes: "First V2 release: ArduPilot Copter app on ArduPilot 4.7.3, board_id 6208. V1 AF-H7 nano images (board_id 6200) are not for V2. Copter and Plane share board_id 6208 - select by file name. Upload via the USB-C bootloader (Mission Planner) or the catalog Web Updater → Firmware Update."
    method: ardupilot
    webPath: /firmware/fc/af-h7-nano-v2/AF-H7_nano_v2-v0.1.0-Copter.apj
  - kind: "ArduPilot Copter 4.7.3 - Bootloader + App (merged HEX / DFU / SWD)"
    file: /firmware/fc/af-h7-nano-v2/AF-H7_nano_v2-v0.1.0-Copter_with_bl.hex
    version: "0.1.0"
    date: "2026-12-21"
    size: "5.3 MB"
    sha256: "ec2a34f88b13f7d6b599fc6dc1e3e12417c19a4da7b09dcc4f854e8e0a368a3b"
    notes: "Copter bootloader + application combined image based at 0x08000000. For a new board or to switch from Betaflight: hold the BOOT button while plugging in USB, then the catalog Web Updater → DFU Recovery, or SWD/ST-Link. Copter and Plane share board_id 6208 - select by file name."
    method: dfu
    webPath: /firmware/fc/af-h7-nano-v2/AF-H7_nano_v2-v0.1.0-Copter_with_bl.hex
  - kind: "ArduPilot Plane 4.7.3 (.apj package)"
    file: /firmware/fc/af-h7-nano-v2/AF-H7_nano_v2-v0.1.0-Plane.apj
    version: "0.1.0"
    date: "2026-12-21"
    size: "1.4 MB"
    sha256: "d164396f9b41fac28723676499d58520ff7646578a09eda1b9cecc083ab70010"
    notes: "First V2 release: ArduPilot Plane app on ArduPilot 4.7.3, board_id 6208. V1 AF-H7 nano images (board_id 6200) are not for V2. Copter and Plane share board_id 6208 - select by file name. Upload via the USB-C bootloader (Mission Planner) or the catalog Web Updater → Firmware Update."
    method: ardupilot
    webPath: /firmware/fc/af-h7-nano-v2/AF-H7_nano_v2-v0.1.0-Plane.apj
  - kind: "ArduPilot Plane 4.7.3 - Bootloader + App (merged HEX / DFU / SWD)"
    file: /firmware/fc/af-h7-nano-v2/AF-H7_nano_v2-v0.1.0-Plane_with_bl.hex
    version: "0.1.0"
    date: "2026-12-21"
    size: "5.3 MB"
    sha256: "16fd40a8c1d36be583d55797f2ed730f42c5dea8115ad1a200d1a16d11e89fd1"
    notes: "Plane bootloader + application combined image based at 0x08000000. For a new board or to switch from Betaflight: hold the BOOT button while plugging in USB, then the catalog Web Updater → DFU Recovery, or SWD/ST-Link. Copter and Plane share board_id 6208 - select by file name."
    method: dfu
    webPath: /firmware/fc/af-h7-nano-v2/AF-H7_nano_v2-v0.1.0-Plane_with_bl.hex
  - kind: "Betaflight (.hex for Betaflight App 2026.12 or newer)"
    file: /firmware/fc/af-h7-nano-v2/AF-H7_nano_v2-v0.1.0-Betaflight-2026.12.2.hex
    version: "0.1.0"
    date: "2026-12-21"
    size: "1.7 MB"
    sha256: "307dd2e65c5413319533dfd46e4d54036974aca850acf5bae5f4936c39933a4c"
    notes: "Betaflight 2026.12.2 (source f2dcc029b) with the AF-H7_nano_v2 target config (BOARD_NAME AF-H7_nano_v2 · manufacturer NOVX): 2× ICM-42688-P, DPS310, IST8310, AT7456E OSD, SD-card blackbox (FAT16/FAT32 cards only: Betaflight cannot read exFAT, the factory format of every 64 GB and larger card - use a card of 32 GB or less, or format a larger one as FAT32), CRSF receiver on UART6, ESC telemetry on UART7. The SPI line from the 5 V OSD chip has the MCU pull-up switched off. The board reports firmware version 2026.12.2 - the Betaflight version. Full image from 0x08000000 - hold the BOOT button while plugging in USB, then Betaflight App 2026.12 or newer → Firmware Flasher → Load Firmware [Local]."
firmwareNotes: |
  ArduPilot 4.7.3 (Copter and Plane, board ID 6208) and Betaflight 2026.12.2 for AF-H7 nano V2, built on Windows from the novaX FC repository. V2 keeps the AF-H7 nano serial mapping above, adds the ESC current (PC1) and telemetry (SERIAL7) inputs, and defaults to the Betaflight motor order (FRAME_TYPE 12). V1 AF-H7 nano images (board ID 6200) are not for V2.
  To flash a new board or change between ArduPilot and Betaflight, hold the BOOT button while plugging in USB (DFU), then load the ArduPilot merged HEX in the Web Updater → DFU Recovery, or the Betaflight .hex in Betaflight App 2026.12 or newer → Firmware Flasher → Load Firmware [Local]. Later ArduPilot updates go over the USB-C bootloader with the .apj.
  These images match the V2 schematic pin map (ArduPilot 74 and Betaflight 66 pins, no mismatch) but have not yet run on a V2 board.
gallery:
  - { src: /images/products/fc_AF-H7-nano-V2_iso.png, caption: "Isometric — 3D render, design stage" }
  - { src: /images/products/fc_AF-H7-nano-V2_front.png, caption: Front }
  - { src: /images/products/fc_AF-H7-nano-V2_back.png, caption: Back }
  - { src: /images/products/fc_AF-H7-nano-V2_left.png, caption: Left }
  - { src: /images/products/fc_AF-H7-nano-V2_right.png, caption: Right }
  - { src: /images/products/fc_AF-H7-nano-V2_top.png, caption: Top }
  - { src: /images/products/fc_AF-H7-nano-V2_bottom.png, caption: Bottom }
---
