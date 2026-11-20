"""Builds the favicon set from the logo (public/Pico-icon.png: white leaf mark on a green squircle).

Outputs:
  public/brand/favicon-light.png  green leaf mark, transparent, for light browser UI
  public/brand/favicon-dark.png   pale leaf mark, transparent, for dark browser UI
  public/favicon.ico              16/32/48, green mark (fallback for crawlers and old browsers)
  public/brand/apple-icon.png     180x180 opaque, full logo (iOS home screen)
The mark is cut from the logo by brightness (the leaf is near-white, the squircle is green), so the
eyes become transparent holes. No glow or shadow. Light and dark are the same shape, recoloured for contrast.
Run through scripts/share-card/render.sh or: python3 scripts/share-card/icons.py
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "public" / "Pico-icon.png"
BRAND = ROOT / "public" / "brand"
FAVICON_SIZE = 192
APPLE_SIZE = 180
LEAF_ALPHA_LOW, LEAF_ALPHA_HIGH = 165, 205  # red-channel ramp separating leaf from green squircle
INNER_BOX = (120, 100, 904, 924)  # region of the 1024px logo that holds the leaf
GREEN = (63, 150, 52)  # light-UI mark, matches the logo green, darkened for contrast on white
PALE = (232, 248, 220)  # dark-UI mark, matches the leaf tint
APPLE_BACKGROUND = (106, 178, 86, 255)  # logo squircle green, fills the corners iOS rounds off


def leaf_mask() -> Image.Image:
    """Returns the leaf as an alpha mask, trimmed to its bounding box."""
    red = Image.open(SOURCE).convert("RGB").getchannel("R")
    span = LEAF_ALPHA_HIGH - LEAF_ALPHA_LOW
    mask = red.point(lambda v: max(0, min(255, round((v - LEAF_ALPHA_LOW) * 255 / span))))
    inner = mask.crop(INNER_BOX)  # drops the squircle's bright rim, which would otherwise read as leaf
    return inner.crop(inner.getbbox())


def square(mask: Image.Image, color: tuple, size: int, padding: float) -> Image.Image:
    """Colours the mask and centres it on a transparent square with even padding."""
    inner = int(size * (1 - 2 * padding))
    scale = inner / max(mask.size)
    resized = mask.resize((round(mask.width * scale), round(mask.height * scale)), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(Image.new("RGBA", resized.size, color + (255,)), ((size - resized.width) // 2, (size - resized.height) // 2), resized)
    return canvas


mask = leaf_mask()
square(mask, GREEN, FAVICON_SIZE, 0.06).save(BRAND / "favicon-light.png", optimize=True)
square(mask, PALE, FAVICON_SIZE, 0.06).save(BRAND / "favicon-dark.png", optimize=True)
square(mask, GREEN, 48, 0.04).save(ROOT / "public" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

logo = Image.open(SOURCE).convert("RGBA").resize((APPLE_SIZE, APPLE_SIZE), Image.LANCZOS)
apple = Image.new("RGBA", (APPLE_SIZE, APPLE_SIZE), APPLE_BACKGROUND)
apple.alpha_composite(logo)
apple.convert("RGB").save(BRAND / "apple-icon.png", optimize=True)

print("Wrote favicon-light.png, favicon-dark.png, public/favicon.ico, apple-icon.png")
