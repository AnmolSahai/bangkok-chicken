"""Build the offline Bangkok Chicken page with the Python standard library."""
from base64 import b64encode
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'src'
ASSETS = ROOT / 'assets'
VENDOR = ROOT / 'vendor'
OUT = ROOT / 'dist' / 'index.html'

# These classic scripts share a scope. Load configuration before booting the game.
MODULES = (
    'core', 'moves', 'gadgets', 'encounters', 'ink', 'audio', 'motion', 'camera', 'fallback', 'scenery', 'engine',
    'thai', 'critters', 'cast', 'skins', 'platforms', 'floors', 'fixtures', 'diorama', 'objects', 'exteriors', 'interiors',
    'world', 'market', 'app',
)
EFFECTS = ('pop', 'bounce', 'launch', 'coin', 'hit', 'spice')


def read(path):
    return path.read_text(encoding='utf-8')


def encode(path):
    return b64encode(path.read_bytes()).decode('ascii')


def font_face(name, weight):
    font_dir = ASSETS / 'fonts'
    stem = name.lower()
    notice = read(font_dir / (stem + '-OFL.txt'))
    data = encode(font_dir / (stem + '.woff2'))
    return (
        f'/*{notice}*/\n@font-face{{font-family:"{name}";font-weight:{weight};'
        f'src:url(data:font/woff2;base64,{data}) format("woff2");font-display:swap}}\n'
    )


def build():
    styles = font_face('Bangers', '400') + font_face('Nunito', '700 900')
    sounds = {key: encode(ASSETS / 'sounds' / (key + '.mp3')) for key in EFFECTS}
    notice = read(VENDOR / 'three-LICENSE.txt')
    library = read(VENDOR / 'three.min.js')
    code = (
        f"'use strict';\n/*{notice}*/\n{library};\n"
        f"const audioData={json.dumps(sounds)};\n"
    )
    code += '\n'.join(read(SOURCE / (module + '.js')) for module in MODULES)
    page = read(SOURCE / 'game.html')
    for key, data in [('FONTS', styles), ('UPGRADES', read(SOURCE / 'extras.css')), ('ENGINE', code)]:
        marker = f'/*{key}*/'
        if page.count(marker) != 1:
            raise ValueError(f'Expected exactly one {marker} in game.html')
        page = page.replace(marker, data)
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_bytes(page.encode('utf-8'))
    print(f'Built {OUT.relative_to(ROOT)} ({OUT.stat().st_size:,} bytes)')


if __name__ == '__main__':
    build()
