---
name: AM-4116 Combo
ndaa: true
tagline: "KV480 motor with integrated 6S controller · DroneCAN"
image: /images/products/motor_AM4116-Combo.png
order: 81
gallery:
  - { src: /images/products/motor_AM4116-Combo_iso.png, caption: Isometric }
  - { src: /images/products/motor_AM4116-Combo_front.png, caption: Front (nav light) }
  - { src: /images/products/motor_AM4116-Combo_back.png, caption: Back (arm clamp) }
  - { src: /images/products/motor_AM4116-Combo_left.png, caption: Left (motor leads) }
  - { src: /images/products/motor_AM4116-Combo_right.png, caption: Right }
  - { src: /images/products/motor_AM4116-Combo_top.png, caption: Top }
  - { src: /images/products/motor_AM4116-Combo_bottom.png, caption: Bottom }
specs:
  - { key: Motor, value: "AM-4116 · 12N14P · Ø45.8 × 41.5 mm (motor only, CAD)" }
  - { key: KV Value, value: "KV480" }
  - { key: ESC, value: "AE-6S 60A FOC TI — TI C2000 sensorless FOC · 60 A continuous" }
  - { key: Voltage Range, value: "6S LiPo (max 25.2 V)" }
  - { key: Interface, value: "DroneCAN (CAN 2.0 · 1 Mbit)" }
  - { key: Position Sensor, value: "MT6701 magnetic encoder (prop parking)" }
  - { key: Nav Light, value: "Front LED behind a clear lens" }
  - { key: Max Thrust, value: "5.0 kg (100 % · 16 × 5.4 inch prop · 24.3 V · ~49 A · ~8,830 rpm)" }
  - { key: Throttle Limit, value: "Above 80 %: 10 s at a time" }
  - { key: Recommended Prop, value: "16 × 5.4 inch" }
  - { key: Leads, value: "Power 80 mm with XT60 male · CAN lead 500 mm" }
  - { key: Size, value: "70 × 123 × 65 mm (case and motor, leads not included)" }
testConditions: 6S LiPo, 20%–100% throttle. 100% measured on static thrust stand, 20%–80% calculated; rated specs may differ.
thrust:
  - propeller: 16 × 5.4
    rows:
      - { throttle: 20%, voltage: '25.39', thrust: '366',  torque: '0.063', current: '1.50',  power: '38',   eff: '9.6', temp: '—' }
      - { throttle: 40%, voltage: '25.24', thrust: '1447', torque: '0.249', current: '7.38',  power: '186',  eff: '7.8', temp: '—' }
      - { throttle: 60%, voltage: '24.85', thrust: '3155', torque: '0.544', current: '22.50', power: '560',  eff: '5.6', temp: '—' }
      - { throttle: 80%, voltage: '24.30', thrust: '4787', torque: '0.825', current: '43.79', power: '1064', eff: '4.5', temp: '—' }
      - { throttle: 100%, voltage: '24.30', thrust: '4787', torque: '0.825', current: '43.79', power: '1064', eff: '4.5', temp: '37.6' }
description: |
  The AM-4116 Combo pairs a KV480 motor with the AE-6S 60A FOC TI controller in an arm-end case. Limit operation above 80% throttle to 10 seconds at a time.

  The motor leads enter the case through a three-hole grommet. Power and CAN leads exit through the arm clamp. The thrust measurement used a 16 × 5.4 inch propeller at 24.3 V.
---
