"""Build the offline Bangkok Chicken page with the Python standard library."""
from base64 import b64encode
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'src'
ASSETS = ROOT / 'assets'
VENDOR = ROOT / 'vendor'
OUT = ROOT / 'dist' / 'index.html'
RUN = ROOT / 'run'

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


# The flat one-button prototype shares the art and nothing else.
RUN_MODULES = (
    'run/sim', 'run/stage', 'run/levels/1', 'run/levels/2', 'run/levels/3', 'run/levels/4', 'run/levels/5',
    'run/levels/6', 'run/levels/7', 'run/levels/8', 'run/levels/9', 'run/levels/10',
    'ink', 'audio', 'motion', 'fallback', 'scenery', 'engine', 'thai', 'critters', 'cast', 'skins', 'platforms', 'diorama',
    'run/view', 'run/places', 'run/play',
)


def source(module):
    return ROOT / (module + '.js') if '/' in module else SOURCE / (module + '.js')


def build(modules=MODULES, page=SOURCE / 'game.html', extras=SOURCE / 'extras.css', out=OUT):
    styles = font_face('Bangers', '400') + font_face('Nunito', '700 900')
    sounds = {key: encode(ASSETS / 'sounds' / (key + '.mp3')) for key in EFFECTS}
    notice = read(VENDOR / 'three-LICENSE.txt')
    library = read(VENDOR / 'three.min.js')
    code = (
        f"'use strict';\n/*{notice}*/\n{library};\n"
        f"const audioData={json.dumps(sounds)};\n"
    )
    code += '\n'.join(read(source(module)) for module in modules)
    page = read(page)
    for key, data in [('FONTS', styles), ('UPGRADES', read(extras)), ('ENGINE', code)]:
        marker = f'/*{key}*/'
        if page.count(marker) != 1:
            raise ValueError(f'Expected exactly one {marker} in the page')
        page = page.replace(marker, data)
    out.parent.mkdir(exist_ok=True)
    out.write_bytes(page.encode('utf-8'))
    print(f'Built {out.relative_to(ROOT)} ({out.stat().st_size:,} bytes)')


if __name__ == '__main__':
    build()
    build(RUN_MODULES, RUN / 'page.html', RUN / 'page.css', ROOT / 'dist' / 'run.html')
