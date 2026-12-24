#!/usr/bin/env python3
"""Site public (dist-public) : retire les modèles 3D et schémas qu'aucune page n'utilise, puis refuse tout lien mort."""
import re, shutil, sys
from pathlib import Path
from urllib.parse import unquote

D = Path(__file__).resolve().parent.parent / 'dist-public'
pages = list(D.rglob('*.html'))
texte = '\n'.join(p.read_text(encoding='utf-8') for p in pages)

# 1. Élagage : un dossier de modeles/ ou un fichier de schemas/ non cité par une page part
for dossier in sorted((D / 'modeles').iterdir()):
    if f'/modeles/{dossier.name}/' not in texte:
        shutil.rmtree(dossier); print('retiré  modeles/' + dossier.name)
for f in sorted((D / 'schemas').iterdir()):
    if f'/schemas/{f.name}' not in texte:
        f.unlink(); print('retiré  schemas/' + f.name)

# 2. Liens internes : chaque href / src local doit exister
morts = []
for p in pages:
    for url in re.findall(r'(?:href|src)="(/[^"#?]*)', p.read_text(encoding='utf-8')):
        c = D / unquote(url).lstrip('/')
        if not (c.is_file() or (c / 'index.html').is_file()):
            morts.append(f'{p.relative_to(D)} -> {url}')
# 3. Les modèles chargés par Vue3D : leur dossier doit avoir son manifeste
for d in set(re.findall(r'data-dossier="(/modeles/[^"]+)"', texte)):
    if not any((D / d.lstrip('/')).iterdir()):
        morts.append(f'vue 3D vide : {d}')

print(f'{len(pages)} pages, {len(morts)} lien(s) mort(s)')
for m in sorted(set(morts)): print('  ' + m)
sys.exit(1 if morts else 0)
