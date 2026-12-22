---
name: AF-H7E CR
tagline: Secure-Boot Firmware for AF-H7E · Coastal Reconnaissance
image: /images/products/fc_CUAV_V6X.jpg
pictureKey: fc_CUAV_V6X
order: 42
hidden: true   # 이사님 2026-10-08: 제품으로는 공개하지 않고 펌웨어만 (update 탭 목록은 유지)
specs:
  - key: Hardware
    value: AF-H7E — same boards, connectors, pinout and dimensions (see the AF-H7E page)
  - key: MCU
    value: STM32H753, ARM Cortex-M7, 480 MHz
  - key: Secure Boot
    value: The bootloader checks the firmware signature on every power-up and every upload (EdDSA, Curve25519 + BLAKE2b); only novaX-signed firmware runs
  - key: Signing Key
    value: novaX key only (the ArduPilot public keys are left out)
  - key: Rejected Firmware
    value: Unsigned, modified (even a single byte) or signed with another key — the upload tool reports the failure and the board stays in the bootloader; uploading the genuine firmware again restores it
  - key: Supported F/W
    value: novaX ArduPilot Plane (VTOL / QuadPlane) v1.0.7 on ArduPilot 4.6.3
  - key: Board ID
    value: 6202 (same as AF-H7E)
  - key: USB
    value: Same as AF-H7E (MAVLink + SLCAN); USB name AF-H7E-CR, bootloader AF-H7E-CR-Secure-BL-v10
  - key: Disabled Update Paths
    value: DFU entry from the flight firmware, firmware from the SD card
description: AF-H7E CR (Coastal Reconnaissance) is the secure-boot firmware for the AF-H7E flight controller. The hardware is the AF-H7E unchanged; its bootloader is replaced by a secure bootloader that holds only the novaX public key and verifies the signature of the flight firmware every time the board powers up and every time firmware is uploaded, so only firmware signed by novaX runs. An unsigned image, an image with even one byte changed, or an image signed with any other key is refused — the upload tool reports the failure and the board stays in the bootloader until the genuine signed firmware is uploaded again. USB works as on the AF-H7E; entering DFU from the flight firmware and loading firmware from the SD card are disabled, so the signed upload is the only way in. Pinout, connectors and specifications are those of the AF-H7E.
firmware:   # 이사님 2026-12-21: CR v2.0.0(ArduPilot 4.7.3) 뺌 — 쓰지 않음. CR 은 4.6.3(v1.0.x)만, v2.x 다시 넣지 않는다 · 2026-12-22 이사님 «전부 수정 … 버전업 해서 배포»: v1.0.7(exFAT 켬) 추가, v1.0.2 는 되돌림용
  - kind: "ArduPilot Plane (.apj package, signed)"
    file: /firmware/fc/af-h7e-cr/AF-H7E_CR-v1.0.7-Plane.apj
    version: "1.0.7"
    date: "2026-12-22"
    size: "1.7 MB"
    sha256: "ac08461a156d3f15fd04539c012c1605ec2b42172002585411c9747b6d7dd2e7"
    notes: "Signed ArduPilot Plane (VTOL) app on ArduPilot 4.6.3 for a board that already runs the AF-H7E CR secure bootloader. The bootloader is the same as in v1.0.2, so only the app changes and the parameters are kept. New in v1.0.7: exFAT microSD cards log again - every 64 GB and larger (SDXC) card is exFAT from the factory and v1.0.2 could not mount it; the FatFs exFAT flaw CVE-2026-6683 is now closed in code (a volume with no clusters is refused at mount) instead of by turning exFAT off. Also in this release since v1.0.2 (v1.0.4-v1.0.6): fixes from the purchase-test source review - crafted SD card size and mount checks, one far file seek capped at 64 MiB, SERIAL_CONTROL ignored while armed and limited to 200 ms, u-blox config index and MANUAL_CONTROL range checks, developer failure-creation commands off - plus lwIP CVE-2026-147165/147166 and ChibiOS allocator size checks. Upload over USB with Mission Planner or the catalog Web Updater -> Firmware Update, like the AF-H7E. Any unsigned or modified image is refused with a failure message."
    method: ardupilot
    webPath: /firmware/fc/af-h7e-cr/AF-H7E_CR-v1.0.7-Plane.apj
  - kind: "ArduPilot Plane - Secure Bootloader + App (merged HEX / DFU / SWD)"
    file: /firmware/fc/af-h7e-cr/AF-H7E_CR-v1.0.7-Plane_with_bl.hex
    version: "1.0.7"
    date: "2026-12-22"
    size: "5.5 MB"
    sha256: "8debebcff66fe7222bc721471595250760e99c669d76aeff7362ea11e9303b9d"
    notes: "Turns a standard AF-H7E into an AF-H7E CR once: secure bootloader (the same as v1.0.2) + signed v1.0.7 app based at 0x08000000. While the board still runs the standard AF-H7E firmware, use the catalog Web Updater -> DFU Recovery, click Enter DFU, then flash this file. Unplug and re-plug USB afterwards; if the board comes back as the STM32 DFU device instead of AF-H7E-CR, restore the boot address with STM32CubeProgrammer (STM32_Programmer_CLI -c port=USB1 -ob BOOT_CM7_ADD0=0x0800) and re-plug. Once converted, DFU is refused, so later updates use the signed .apj. A blank board is flashed via SWD/ST-Link."
    method: dfu
    webPath: /firmware/fc/af-h7e-cr/AF-H7E_CR-v1.0.7-Plane_with_bl.hex
  - kind: "ArduPilot Plane (.apj package, signed)"
    file: /firmware/fc/af-h7e-cr/AF-H7E_CR-v1.0.2-Plane.apj
    version: "1.0.2"
    date: "2026-10-12"
    size: "1.7 MB"
    sha256: "9a34685750e7cab717f972b2c7ee8ef3bb94a550a421ed44f8206cd8a34934a3"
    notes: "Signed ArduPilot Plane (VTOL) app for a board that already runs the AF-H7E CR secure bootloader. v1.0.2 fixes CVE-2026-38971 (SERIAL_CONTROL write length, upstream PR #32587) and the FatFs CVE-2026-6682/6683/6686/6688 (exFAT off). Kept for rollback: v1.0.2 cannot read exFAT microSD cards (every 64 GB and larger card from the factory). Upload over USB with Mission Planner or the catalog Web Updater -> Firmware Update, like the AF-H7E. Any unsigned or modified image is refused with a failure message."
    method: ardupilot
    webPath: /firmware/fc/af-h7e-cr/AF-H7E_CR-v1.0.2-Plane.apj
  - kind: "ArduPilot Plane - Secure Bootloader + App (merged HEX / DFU / SWD)"
    file: /firmware/fc/af-h7e-cr/AF-H7E_CR-v1.0.2-Plane_with_bl.hex
    version: "1.0.2"
    date: "2026-10-12"
    size: "5.5 MB"
    sha256: "b9b1f33ca0538e366b622fe717d685afd4754889d9f8a7e50ea7358cbf926071"
    notes: "Turns a standard AF-H7E into an AF-H7E CR once: secure bootloader + signed app based at 0x08000000. While the board still runs the standard AF-H7E firmware, use the catalog Web Updater -> DFU Recovery, click Enter DFU, then flash this file. Unplug and re-plug USB afterwards; if the board comes back as the STM32 DFU device instead of AF-H7E-CR, restore the boot address with STM32CubeProgrammer (STM32_Programmer_CLI -c port=USB1 -ob BOOT_CM7_ADD0=0x0800) and re-plug. Once converted, DFU is refused, so later updates use the signed .apj. A blank board is flashed via SWD/ST-Link."
    method: dfu
    webPath: /firmware/fc/af-h7e-cr/AF-H7E_CR-v1.0.2-Plane_with_bl.hex
firmwareNotes: 'AF-H7E CR runs only firmware signed by novaX. Update over USB-C like the AF-H7E: open the catalog Web Updater, stay on Firmware Update, click Connect, pick the AF-H7E CR .apj, then Update firmware. The first conversion of a standard AF-H7E uses DFU Recovery with the _with_bl.hex (see its notes); after that, DFU from the firmware is refused by design. Copter images and standard AF-H7E images do not run on an AF-H7E CR. Flight logs go to the microSD card: v1.0.7 reads FAT32 and exFAT cards, v1.0.2 reads FAT32 only.'
configNotes: ''
---
