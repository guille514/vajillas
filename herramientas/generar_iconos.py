"""Genera los iconos PNG de la app (un plato sobre fondo terracota). Sin dependencias."""
import math, struct, sys, zlib
from pathlib import Path

def png(path, size):
    bg = (138, 59, 46); plate = (250, 246, 240); rim = (226, 205, 190); gold = (201, 162, 39)
    c = size / 2
    rings = [  # (radio relativo, color) de fuera hacia dentro
        (0.36, plate), (0.335, gold), (0.325, plate), (0.24, rim), (0.232, plate),
    ]
    rows = []
    ss = 3  # supermuestreo para bordes suaves
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            acc = [0, 0, 0]
            for sy in range(ss):
                for sx in range(ss):
                    px = x + (sx + .5) / ss - c; py = y + (sy + .5) / ss - c
                    d = math.hypot(px, py) / size
                    col = bg
                    for r, rc in rings:
                        if d <= r: col = rc
                    for i in range(3): acc[i] += col[i]
            row += bytes(v // (ss * ss) for v in acc)
        rows.append(bytes(row))
    raw = zlib.compress(b"".join(rows), 9)
    def chunk(t, d): return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    data = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0)) + chunk(b"IDAT", raw) + chunk(b"IEND", b"")
    Path(path).write_bytes(data)

out = Path(sys.argv[1])
for s in (180, 192, 512):
    png(out / f"icono-{s}.png", s)
print("ok")
