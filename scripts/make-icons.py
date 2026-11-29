"""Draws the app icons (a peacock-feather eye) using only the standard library."""
import struct
import zlib
from pathlib import Path

BACKGROUND = (0x5B, 0x3F, 0xD6)
# (colour, half width, half height, vertical centre) as fractions of the icon size
RINGS = [
    ((0x1F, 0x9D, 0x6B), 0.25, 0.34, 0.50),
    ((0xE8, 0xB5, 0x3A), 0.19, 0.25, 0.52),
    ((0x1C, 0x8F, 0xB8), 0.14, 0.18, 0.54),
    ((0x23, 0x30, 0x6E), 0.09, 0.11, 0.56),
]


def pixel(x, y):
    colour = BACKGROUND
    for ring, rx, ry, cy in RINGS:
        if ((x - 0.5) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1:
            colour = ring
    return colour


def chunk(kind, data):
    body = kind + data
    return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body))


def png(size, samples=3):
    rows = bytearray()
    for j in range(size):
        rows.append(0)  # no row filter
        for i in range(size):
            total = [0, 0, 0]
            for a in range(samples):
                for b in range(samples):
                    colour = pixel((i + (a + 0.5) / samples) / size, (j + (b + 0.5) / samples) / size)
                    total = [t + c for t, c in zip(total, colour)]
            rows.extend(t // samples**2 for t in total)
    header = struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0)
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header)
            + chunk(b"IDAT", zlib.compress(bytes(rows), 9)) + chunk(b"IEND", b""))


if __name__ == "__main__":
    folder = Path(__file__).resolve().parent.parent / "icons"
    folder.mkdir(exist_ok=True)
    for size in (192, 512):
        (folder / f"icon-{size}.png").write_bytes(png(size))
        print(f"wrote icons/icon-{size}.png")
