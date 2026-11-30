---
name: AE-8S 60A 4IN1 V2
ndaa: true
# 2026-11-30 이사님 "이것도 스킬활용해서 깃노바엑스카탈로그에 업로드하고 이전버전은 삭제해. 핀아웃 제대로 만들고" —
# 옛 AE-8S 60A(V1 · AT32F415) 페이지 · 그림 · 매뉴얼은 지우고 이 V2 페이지로. 근거 = esc/AE-8S-60A-4IN1-V2 v0.0.13 hardware/final_V2
tagline: 8S 4-in-1 ESC for X-Blade 10/15 · V2 board · current and telemetry to the FC
image: /images/products/esc_AE-8S-60A-4IN1-V2.png
gallery:
  - { src: /images/products/esc_AE-8S-60A-4IN1-V2_iso.png, caption: Isometric }
  - { src: /images/products/esc_AE-8S-60A-4IN1-V2_front.png, caption: Front }
  - { src: /images/products/esc_AE-8S-60A-4IN1-V2_back.png, caption: Back }
  - { src: /images/products/esc_AE-8S-60A-4IN1-V2_left.png, caption: Left }
  - { src: /images/products/esc_AE-8S-60A-4IN1-V2_right.png, caption: Right }
  - { src: /images/products/esc_AE-8S-60A-4IN1-V2_top.png, caption: Top }
  - { src: /images/products/esc_AE-8S-60A-4IN1-V2_bottom.png, caption: Bottom }
order: 30
manuals:
  - { label: "한국어", file: /manuals/esc_AE-8S-60A-4IN1-V2_manual_ko.pdf }
  - { label: English, file: /manuals/esc_AE-8S-60A-4IN1-V2_manual_en.pdf }
specs:
  - { key: MCU, value: "STM32F051K8U6 × 4 (ST, one per motor)" }
  - { key: Gate Driver, value: "DRV8300 × 4 (Texas Instruments)" }
  - { key: MOSFET, value: "NTMFS5C628NL × 48 (onsemi, two per switch)" }
  - { key: Size, value: "56.2 × 57.8 mm (power board with battery tab)" }
  - { key: Mounting Hole, value: "30.5 × 30.5 mm / Φ 4 mm" }
  - { key: Voltage Range, value: "4 – 8S LiPo (16.8 – 33.6 V)" }
  - { key: Constant Current, value: "60 A per motor" }
  - { key: Burst Current, value: "70 A per motor" }
  - { key: Current Sensor, value: "INA240A3 on a 0.1 mΩ shunt in the battery input — CUR pin to the FC, 10 mV per A (1 V = 100 A)" }
  - { key: Telemetry, value: "AM32 ESC telemetry of all four motors on one TEL pin (UART)" }
  - { key: BEC Output, value: None }
  - { key: FC Connector, value: "JST-SH 1.0 mm 10-pin — straight 1:1 cable to the AF-H7 nano V2 ESC port" }
  - { key: PWM Frequency, value: "24 – 48 kHz" }
  - { key: Supported Protocols, value: "DShot150 / 300 / 600, bidirectional DShot, MultiShot, OneShot, PWM" }
  - { key: Firmware, value: "AM32 2.21 (novaX_AE8S_F051)" }
description: |
  AE-8S 60A 4IN1 V2 is the V2 board of the 8S 4-in-1 ESC for X-Blade 10/15: four motors at 60 A each from one 56 × 58 mm stack (power board with the MOSFETs, control board with four STM32F051 and DRV8300 on top). V2 sends the battery current and the telemetry of all four motors to the flight controller over one 10-pin cable and runs AM32 2.21 with the novaX do-mi-sol startup tone.
pinoutImage: /images/products/esc_AE-8S-60A-4IN1-V2_pinout.png
pinoutNotes: "Seen from the top, with the FC connector at the front. Motor pads and the battery tab are on both faces of the power board. Motors 1–4 are numbered in Betaflight order: 1 rear right · 2 front right · 3 rear left · 4 front left, spinning 1 CW · 2 CCW · 3 CCW · 4 CW with the factory setting (legend on the board). Solder all four motors the same way round — the phase pads run A → B → C clockwise at every corner — then reverse all four in the ESC settings if every motor spins the wrong way."
pinTable:
  - name: FC
    type: JST-SH 1.0 mm 10P (JST SM10B-SRSS-TB)
    mapping: Straight 1:1 cable to the AF-H7 nano V2 ESC port · M1–M4 = motors 1–4 in Betaflight order
    pins:
      - { pin: 1, signal: VBAT, function: "Battery + after the current shunt" }
      - { pin: 2, signal: VBAT, function: "Battery + after the current shunt" }
      - { pin: 3, signal: GND, function: "Ground" }
      - { pin: 4, signal: GND, function: "Ground" }
      - { pin: 5, signal: M1, function: "Motor 1 signal — rear right" }
      - { pin: 6, signal: M2, function: "Motor 2 signal — front right" }
      - { pin: 7, signal: M3, function: "Motor 3 signal — rear left" }
      - { pin: 8, signal: M4, function: "Motor 4 signal — front left" }
      - { pin: 9, signal: CUR, function: "Battery current out, 10 mV per A" }
      - { pin: 10, signal: TEL, function: "ESC telemetry of all four motors (UART TX)" }
  - name: SWD
    type: 4 pads per motor on the control board
    mapping: For a blank or bricked channel only — flash the BootApp image once per motor with an ST-Link
    pins:
      - { pin: 1, signal: 3V3, function: "3.3 V (do not power the ESC from the ST-Link)" }
      - { pin: 2, signal: GND, function: "Ground" }
      - { pin: 3, signal: SWDIO, function: "SWD data" }
      - { pin: 4, signal: SWCLK, function: "SWD clock" }
configNotes: "First power-up: use a 12 V bench supply limited to 0.3 A before the 8S battery and check the startup tone on every motor. All four channels ship with the same AM32 settings (normal direction, coasting, Motor KV 1140, 14 poles)."
firmware:
  - kind: "Application (AM32 · 4-way passthrough)"
    file: /firmware/esc/ae-8s-60a-4in1-v2/novaX_AE8S_F051_2.21.hex
    version: "2.21"
    date: "2026-10-28"
    size: "62.1 KB"
    sha256: "003475b1db30db179d7544725a6f936dc059b106ef5840a5117fbb107cef8cc0"
    notes: "Official AM32 v2.21 with the novaX_AE8S_F051 target (STM32F051, signal input PB4, battery voltage on channel D, telemetry on USART1) and the do-mi-sol startup tone. Update over an existing bootloader through the flight controller (4-way passthrough, AM32 configurator); settings are kept. One image for all four motors."
  - kind: "Bootloader + App (merged HEX · SWD)"
    file: /firmware/esc/ae-8s-60a-4in1-v2/novaX_AE8S_F051_2.21_BootApp_PB4_V19.hex
    version: "2.21 / V19"
    date: "2026-10-28"
    size: "70.7 KB"
    sha256: "562efd0d33baeebd82d36379830d38c2b53cc456ef0ec473139c0ac09009d6f2"
    notes: "Official AM32 F051 bootloader V19 (PB4) + application 2.21 + the factory settings, for a blank or bricked channel. Flash it once per motor over that motor's SWD pads with an ST-Link; this resets that channel's settings to the factory values. SWD only — never over 4-way passthrough."
firmwareNotes: 'Downloads are hosted in this catalog under /firmware/esc/. The V1 AE-8S 60A (AT32F415) firmware does not run on this V2 board.'
---
