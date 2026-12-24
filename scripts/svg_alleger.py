#!/usr/bin/env python3
"""Allège un SVG exporté de draw.io : retire les copies bitmap de secours des textes.

draw.io écrit chaque texte deux fois : en HTML (<foreignObject>, ce qu'affichent tous les navigateurs) puis en
image PNG de secours (<image> juste après, dans le même <switch>), pour les logiciels qui ne lisent pas le HTML.
Ces images font 85 à 95 % du poids. Le site les retire ; le .drawio publié à côté reste la source modifiable.
    python3 svg_alleger.py fichier.svg [...]
"""
import re, sys

SECOURS = re.compile(r'(</foreignObject>)\s*<image\b[^>]*?/>', re.S)

for f in sys.argv[1:]:
    s = open(f, encoding='utf-8').read(); avant = len(s)
    s, n = SECOURS.subn(r'\1', s)
    open(f, 'w', encoding='utf-8').write(s)
    print(f'{f} : {n} images de secours retirées, {avant // 1024} Ko -> {len(s) // 1024} Ko')
