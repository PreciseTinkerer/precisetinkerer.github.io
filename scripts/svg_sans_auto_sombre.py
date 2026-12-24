#!/usr/bin/env python3
"""draw.io écrit ses SVG avec light-dark(clair, sombre-calculé) : un navigateur en thème sombre prendrait la
seconde couleur, inversée automatiquement. Nos schémas sont déjà sombres : garder la première, partout."""
import re, sys
ARG = r'(?:[^(),]|\([^()]*\))+'
for p in sys.argv[1:]:
    s = open(p, encoding='utf-8').read()
    s = re.sub(r'light-dark\(\s*(' + ARG + r')\s*,\s*(' + ARG + r')\s*\)', r'\1', s)
    s = re.sub(r'\s*color-scheme:\s*light dark;?', '', s)
    open(p, 'w', encoding='utf-8').write(s)
