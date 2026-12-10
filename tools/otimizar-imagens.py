"""Gera variantes AVIF/WebP/JPG das fotos oficiais.

Uso: python tools/otimizar-imagens.py
Lê ../assets-originais (fora do repositório) e grava em site/assets/img.
"""
from pathlib import Path
from PIL import Image, ImageOps

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ.parent / "assets-originais"
DESTINO = RAIZ / "site" / "assets" / "img"
LARGURAS = (640, 1024, 1600)

# nome final -> arquivo original
FOTOS = {
    "tradizione": "images_tradizione.jpg",
    "qualita": "images_qualita-.jpg",
    "progettazione": "images_progettazione.jpg",
    "realizzazione": "images_realizzazione.jpg",
    "allestimento": "images_allestimento.jpg",
    "complementi": "images_complementi-d-arredo.jpg",
    "storico-bar-1": "images_bar02.jpg",
    "storico-bar-2": "images_bar03.jpg",
    "storico-bar-3": "images_bar04.jpg",
    "storico-nascimben": "images_cafe-nascimben.jpg",
    "video-pastamadre": "vimeo-603405235-32f77dd51fff33458aad4aaca701eb135dfccea4a12019c9e2db28fb63c71a89.jpg",
    "video-vendramin": "vimeo-652797507-4ba2eee521eafee61acb36e060bd74d20881e6382e2cc2646f97cdb56c8b7b96.jpg",
}
GALERIAS = {
    "hotels": ["01hotels", "02hotels", "03hotels", "04bhotels"],
    "ristoranti": ["01ristoranti", "02ristoranti", "03ristoranti", "04bristoranti"],
    "bistrot": ["01bistrot", "02bistrot", "03bistrot", "04bbistrot"],
    "gelaterie": ["01gelaterie", "02gelaterie", "03gelaterie", "04bgelaterie"],
    "alternativi": ["01alternativi", "02alternativi", "03alternativi", "04balternativi"],
    "newyork": ["01newyork", "02newyork", "03newyork", "04bnewyork"],
    "parigi": ["01parigi", "02parigi", "03parigi", "04parigi", "05parigi", "06bparigi"],
}
for nome, arquivos in GALERIAS.items():
    for i, a in enumerate(arquivos, 1):
        FOTOS[f"{nome}-{i}"] = f"assets_{a}.jpg"


def gerar(nome: str, original: str) -> None:
    img = ImageOps.exif_transpose(Image.open(ORIGEM / original)).convert("RGB")
    if nome.startswith("video-"):
        img = img.crop((0, 74, img.width, 646))  # remove as faixas pretas do quadro do Vimeo
    for w in LARGURAS:
        if w > img.width and w != LARGURAS[0]:
            continue
        alvo = img if img.width <= w else img.resize((w, round(img.height * w / img.width)), Image.LANCZOS)
        base = DESTINO / f"{nome}-{w}"
        alvo.save(f"{base}.avif", quality=52)
        alvo.save(f"{base}.webp", quality=74, method=6)
        alvo.save(f"{base}.jpg", quality=78, optimize=True, progressive=True)
    print(f"{nome}: {img.width}x{img.height}")


if __name__ == "__main__":
    DESTINO.mkdir(parents=True, exist_ok=True)
    for nome, original in FOTOS.items():
        gerar(nome, original)
