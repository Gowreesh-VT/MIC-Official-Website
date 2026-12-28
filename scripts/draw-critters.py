"""Draws the Projects page critters as animated pixel-art SVGs in public/critters.

Run from the repo root: python3 scripts/draw-critters.py
Each critter is a list of layers. A layer is rasterised on a small grid, shaded from
the top left and outlined, then written as flat paths, so it stays sharp at any size.
"""
import math
from pathlib import Path

N = 40
OUT = Path("public/critters")


def ell(cx, cy, rx, ry, ramp, rot=0):
    c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))

    def at(x, y):
        dx, dy = x + 0.5 - cx, y + 0.5 - cy
        u, v = (dx * c + dy * s) / rx, (-dx * s + dy * c) / ry
        if u * u + v * v > 1:
            return None
        lit = dx / rx * 0.45 + dy / ry * 0.85
        return ramp[0] if lit < -0.42 else ramp[2] if lit > 0.45 else ramp[1]

    return at


def poly(points, ramp, tone=1):
    def at(x, y):
        px, py, inside = x + 0.5, y + 0.5, False
        for (x1, y1), (x2, y2) in zip(points, points[1:] + points[:1]):
            if (y1 > py) != (y2 > py) and px < (x2 - x1) * (py - y1) / (y2 - y1) + x1:
                inside = not inside
        return ramp[tone] if inside else None

    return at


def raster(parts, ink):
    """Later parts cover earlier ones; every part gets a one-cell ink edge."""
    grid = {}
    for part, edged in parts:
        cells = {(x, y): t for y in range(N) for x in range(N) if (t := part(x, y))}
        # A circle's tips can end in a single stray cell; drop those.
        cells = {(x, y): t for (x, y), t in cells.items() if (x + 1, y) in cells or (x - 1, y) in cells}
        for (x, y), tone in cells.items():
            edge = edged and any((x + a, y + b) not in cells for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))
            grid[x, y] = ink if edge else tone
    return grid


def dots(rows):
    return {(x + i, y): colour for x, y, width, colour in rows for i in range(width)}


def paths(grid):
    runs = {}
    for y in range(N):
        x = 0
        while x < N:
            colour, start = grid.get((x, y)), x
            while x < N and grid.get((x, y)) == colour:
                x += 1
            if colour:
                runs.setdefault(colour, []).append(f"M{start} {y}h{x - start}v1h-{x - start}z")
    return "".join(f'<path fill="{c}" d="{"".join(d)}"/>' for c, d in runs.items())


STYLE = (
    ".h{animation:h 1.2s steps(1) infinite}.t{animation:t .6s steps(1) infinite}.b{opacity:0;animation:b 4s steps(1) infinite}"
    "@keyframes h{50%{transform:translateY(1px)}}@keyframes t{50%{transform:translateY(-1px)}}@keyframes b{94%{opacity:1}}"
    "@media(prefers-reduced-motion:reduce){*{animation:none!important}}"
)


def save(name, tail, body, head, face, blink):
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {N} {N}" shape-rendering="crispEdges"><style>{STYLE}</style>'
        f'<g class="t">{paths(tail)}</g>{paths(body)}<g class="h">{paths(head)}{paths(dots(face))}<g class="b">{paths(dots(blink))}</g></g></svg>\n'
    )
    (OUT / f"{name}.svg").write_text(svg)
    print(name, len(svg), "bytes")


def eyes(xl, xr, y, ink, skin, shine="#fff"):
    """3x5 eyes with a highlight, and the closed version that covers them."""
    open_ = [(x, y + i, 3, ink) for x in (xl, xr) for i in range(5)] + [(x, y + i, 1, shine) for x in (xl, xr) for i in (0, 1)]
    shut = [(x, y + i, 3, ink if i == 3 else skin) for x in (xl, xr) for i in range(5)]
    return open_, shut


# Bolt: an amber fox cub with a lightning tail.
ink, fur, cream, spark = "#3A1A08", ("#FFC46B", "#F7942E", "#D26A17"), ("#FFFFFF", "#FFF0D6", "#EBCFA6"), ("#FFF3A0", "#FFD83D", "#E0A81C")
o, c = eyes(11, 21, 16, ink, fur[1])
save(
    "bolt",
    raster([(poly([(27, 33), (33, 28), (29, 26), (35, 17), (33, 16), (39, 8), (39, 21), (36, 22), (38, 27), (30, 36)], spark), True)], ink),
    raster([(ell(18, 31, 9, 7.5, fur), True), (ell(18, 32.5, 5, 5, cream), False), (ell(12.5, 37, 4, 2.8, fur), True), (ell(23.5, 37, 4, 2.8, fur), True)], ink),
    raster([
        (poly([(4, 15), (4, 1), (15, 9)], fur), True), (poly([(6.5, 11), (6.5, 6), (11, 9.5)], ("", "#8A3B12", "")), False),
        (poly([(31, 15), (31, 1), (20, 9)], fur), True), (poly([(28.5, 11), (28.5, 6), (24, 9.5)], ("", "#8A3B12", "")), False),
        (ell(17.5, 17, 15, 11, fur), True), (ell(17.5, 23, 7.5, 4, cream), False),
    ], ink),
    o + [(16, 20, 3, ink), (17, 21, 1, ink), (15, 23, 2, ink), (18, 23, 2, ink), (17, 22, 1, ink), (6, 21, 3, "#FF7A5C"), (26, 21, 3, "#FF7A5C"), (6, 22, 3, "#FF7A5C"), (26, 22, 3, "#FF7A5C")],
    c,
)

# Puff: a pink cloud sheep.
ink, wool, skin = "#5A1F4A", ("#FFE3F1", "#FFB3D6", "#EE86B8"), ("#FFF6EC", "#FFE2CC", "#F0C3A6")
o, c = eyes(13, 23, 19, ink, skin[1])
save(
    "puff",
    raster([(ell(34, 27, 4, 4, wool), True)], ink),
    raster([(ell(13, 36.5, 3.2, 3, skin), True), (ell(26, 36.5, 3.2, 3, skin), True), (ell(8.5, 28, 6, 6, wool), True), (ell(31, 28, 6, 6, wool), True), (ell(19.5, 29, 12.5, 7.5, wool), True)], ink),
    raster([
        (ell(5.5, 20, 5, 3, skin, 25), True), (ell(33.5, 20, 5, 3, skin, -25), True),
        (ell(19.5, 20, 11.5, 9.5, skin), True),
        (ell(10.5, 12, 5, 5, wool), True), (ell(28.5, 12, 5, 5, wool), True), (ell(19.5, 9.5, 7.5, 6.5, wool), True),
        (ell(19.5, 12, 9, 3.2, wool), False),
    ], ink),
    o + [(18, 24, 3, ink), (17, 23, 1, ink), (21, 23, 1, ink), (9, 24, 3, "#FF9BB5"), (27, 24, 3, "#FF9BB5"), (10, 25, 2, "#FF9BB5"), (27, 25, 2, "#FF9BB5")],
    c,
)

# Hex: a teal turtle whose shell carries the club's hexagon.
ink, skin, shell, rim = "#0C2A4A", ("#B4F1E4", "#63D3C6", "#2FA3A6"), ("#6FB2FF", "#2F7DE1", "#1C56AE"), ("#FFF3C9", "#F6D67E", "#D3A94A")
o, c = eyes(5, 13, 13, ink, skin[1])
save(
    "hex",
    raster([(poly([(33, 31), (39.5, 28), (35, 35)], skin), True)], ink),
    raster([
        (ell(13, 35.5, 4, 4, skin), True), (ell(29, 35.5, 4, 4, skin), True),
        (ell(22, 25, 14, 12, shell), True), (ell(22, 32.5, 14.5, 3.5, rim), True),
        (poly([(28.5, 16), (33, 19), (33, 25), (28.5, 28), (24, 25), (24, 19)], ("", "#FFD23F", "")), True),
    ], ink),
    raster([(ell(11.5, 16, 10, 9.5, skin), True)], ink),
    o + [(8, 20, 1, ink), (9, 21, 4, ink), (13, 20, 1, ink), (3, 19, 2, "#FF9B8A"), (16, 19, 3, "#FF9B8A")],
    c,
)
