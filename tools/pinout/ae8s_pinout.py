# -*- coding: utf-8 -*-
"""AE-8S 60A 4IN1 V2 핀아웃 한 장 — 윗면 3D 렌더(전원판 위에 제어판) + FC 커넥터 · 모터 패드 · 배터리 탭 표, 같은 그림에 SWD 패드 표.

2026-11-30 이사님 "이것도 스킬활용해서 깃노바엑스카탈로그에 업로드하고 이전버전은 삭제해. 핀아웃 제대로 만들고".
근거(정본 = esc/AE-8S-60A-4IN1-V2 저장소 v0.0.13 hardware/final_V2 — 전원판 A1 · 제어판 A2, 판 mm = 전원판 좌표):
  FC 커넥터 P2(전원판 윗면 · 180°) 패드 1 = x 153.03 … 10 = x 144.03 → 위에서 보면 왼 → 오 = 10 … 1(1 번 끝 = 오른쪽).
  P2 넷 1·2 VBAT · 3·4 GND · 5 SIGNAL_C · 6 SIGNAL_D · 7 SIGNAL_B · 8 SIGNAL_A · 9 CUR · 10 TEL = md pinTable FC
  (docs/pinmap_V2 §5: C = M1 뒤오른쪽 · D = M2 앞오른쪽 · B = M3 뒤왼쪽 · A = M4 앞왼쪽, 앞 = FC 커넥터 쪽).
  모터 패드 J(1.5 mm 낱개, 앞뒤 면 같은 자리): 왼쪽 x 122.1 = A(위 C · B · A) · B(위 C · B · A), 오른쪽 x 174.9 = D(위 A · B · C) · C(위 A · B · C)
  → 판을 시계 방향으로 돌면 모서리마다 A → B → C. 배터리 탭 = 칠 열림 BAT_IN 138.4–147.4 · GND 149.4–158.5 (y 129.2–133.2, 앞뒤 면).
  SWD 패드(제어판, 전원판 좌표 = 제어판 + (0.09, −2.63)): P1 = A(M4) · P4 = B(M3) · P3 = D(M2) · P2 = C(M1), 핀 1 3V3 · 2 GND · 3 SWDIO · 4 SWCLK.
바탕 = public/images/products/esc_AE-8S-60A-4IN1-V2_top.png (catalog-render 스킬 렌더 1600 × 1200, 정면 직교).
  mm → px: 판 테두리(board_bbox.py) ↔ 전원판 Edge.Cuts 120.387…176.615 · 76.126…133.882 mm — 아래 PX0 · PY0 · S.
실행: python ae8s_pinout.py [출력 폴더]   → esc_AE-8S-60A-4IN1-V2_pinout.png
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from pinout_style import INK, RED, Sheet, load_rgb, pin_table, region, subtitle, word_color  # noqa: E402

CAT = os.path.normpath(os.path.join(HERE, "..", ".."))
IMG = os.path.join(CAT, "public", "images", "products")
MD = os.path.join(CAT, "src", "content", "esc", "AE-8S-60A-4IN1-V2.md")
OUT = sys.argv[1] if len(sys.argv) > 1 else IMG
X0, Y0, X1, Y1 = 120.387, 76.126, 176.615, 133.882          # 전원판 Edge.Cuts(mm)
PX0, PY0, PX1, PY1 = 249, 34, 1350, 1165                     # 판 테두리 px(board_bbox.py, 2026-11-30 렌더 catalog-ae8s60a-1130b) · 19.58 px/mm 가로 = 세로
CROP = (0, 1600, 0, 1200)


def box(x0, y0, x1, y1):
    """판 mm 상자 → 렌더 px (x0, x1, y0, y1)."""
    sx, sy = (PX1 - PX0) / (X1 - X0), (PY1 - PY0) / (Y1 - Y0)
    return (round(PX0 + (x0 - X0) * sx - CROP[0]), round(PX0 + (x1 - X0) * sx - CROP[0]),
            round(PY0 + (y0 - Y0) * sy - CROP[2]), round(PY0 + (y1 - Y0) * sy - CROP[2]))


def color(w):
    return RED if w in ("VBAT", "3V3") else INK if w == "GND" else word_color(w)


def table(entry, order, kind):
    """md pinTable 한 커넥터 → 표(kind 'h' 왼 → 오 · 'v' 위 → 아래, order = 그림에서 보이는 핀 번호 차례)."""
    sig = dict(entry["pins"])
    return (kind, [(str(p), sig[str(p)], color(sig[str(p)])) for p in order])


def words(s, kind):
    return (kind, [("", w, color(w)) for w in s.split()])


# 모터 패드: (이름, 부제, 판 mm 상자, 위 → 아래 상, 표 자리)
MOTORS = [
    ("Motor 4", "front left · CW", (120.96, 76.85, 123.26, 99.69), "C B A", "L"),
    ("Motor 3", "rear left · CCW", (120.96, 102.25, 123.26, 126.74), "C B A", "L"),
    ("Motor 2", "front right · CCW", (173.80, 76.77, 176.10, 99.69), "A B C", "R"),
    ("Motor 1", "rear right · CW", (173.80, 104.16, 176.10, 126.87), "A B C", "R"),
]
# SWD 패드(제어판): (이름, 판 mm 상자(전원판 좌표), 위 → 아래 핀 번호, 표 자리)
SWD = [
    ("SWD · motor 4", (139.75, 92.82, 140.95, 97.04), (4, 3, 2, 1), "L"),
    ("SWD · motor 3", (139.80, 108.14, 141.00, 112.37), (4, 3, 2, 1), "L"),
    ("SWD · motor 2", (156.17, 87.15, 157.37, 91.38), (1, 2, 3, 4), "R"),
    ("SWD · motor 1", (156.31, 101.78, 157.51, 106.01), (1, 2, 3, 4), "R"),
]


def main():
    if not PX1:
        raise SystemExit("PX0 · PY0 · PX1 · PY1 이 비어 있다 — 새 렌더에 board_bbox.py 를 돌려 채운다")
    pins = pin_table(MD)
    top = load_rgb(os.path.join(IMG, "esc_AE-8S-60A-4IN1-V2_top.png"))
    sh = Sheet()
    sh.header("AE-8S 60A 4IN1 V2 Pinout",
              "Seen from the top, FC connector at the front. Each table lists the pins as you see them in the picture: "
              "left → right, side pads top → bottom.",
              [("1", RED), "= pin 1, the red 1 in its table", "red = power    black = GND    blue = signal"])
    sh.caption("Top — FC connector, motor pads and battery tab (motor and battery pads are on both faces)")
    items = [{"box": box(141.60, 76.19, 155.46, 82.81), "name": "FC", "sub": subtitle(pins["FC"]),
              "table": table(pins["FC"], range(10, 0, -1), "h"), "p1": "R", "side": "T"}]
    items += [{"box": box(*b), "name": n, "sub": s + " · phases A B C", "table": words(w, "v"), "p1": None, "side": sd}
              for n, s, b, w, sd in MOTORS]
    items.append({"box": box(138.37, 129.23, 158.47, 133.23), "name": "Battery", "sub": "solder tab · 4 – 8S LiPo",
                  "table": words("VBAT GND", "h"), "p1": None, "side": "B"})
    sh.board(region(top, *CROP), items, img_w=760)
    sh.caption("Top — SWD pads on the control board (one set per motor, for a blank or bricked channel)")
    sh.board(region(top, *CROP),
             [{"box": box(*b), "name": n, "sub": "ST-Link · BootApp image", "table": table(pins["SWD"], o, "v"), "p1": None, "side": sd}
              for n, b, o, sd in SWD], img_w=760)
    sh.note(["M1–M4 = Betaflight motors 1–4: 1 rear right · 2 front right · 3 rear left · 4 front left.",
             "Factory direction 1 CW · 2 CCW · 3 CCW · 4 CW (legend printed on the board).",
             "Solder all four motors the same way round — the phase pads run A → B → C clockwise at every corner.",
             "CUR = battery current, 10 mV per A. TEL = telemetry of all four motors on one wire (UART).",
             "The FC cable is straight 1:1 to the AF-H7 nano V2 ESC port."])
    out = os.path.join(OUT, "esc_AE-8S-60A-4IN1-V2_pinout.png")
    rep = sh.save(out)
    print(out, rep["shown_px"], "min font on screen %.1f px (%r)" % (rep["min_font_screen_px"], rep["smallest_text"]))


if __name__ == "__main__":
    main()
