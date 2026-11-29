"""Regenerate the lightweight website assets from the original artwork (Pillow)."""
from pathlib import Path
from PIL import Image

images = Path(__file__).resolve().parents[1] / 'public/assets/img'
with Image.open(images / 'bg/bg-home-sku.jpg') as hero:
    hero.save(images / 'bg/bg-home-sku.webp', quality=80, method=6)
with Image.open(images / 'sku-logo.png') as logo:
    logo = logo.convert('RGBA')
    logo.resize((240, 80), Image.Resampling.LANCZOS).save(images / 'sku-logo-small.webp', quality=90)
    card = Image.new('RGB', (1200, 630), 'white')
    logo.thumbnail((960, 400), Image.Resampling.LANCZOS)
    card.paste(logo, ((1200-logo.width)//2, (630-logo.height)//2), logo)
    card.save(images / 'sku-social.png', optimize=True)
