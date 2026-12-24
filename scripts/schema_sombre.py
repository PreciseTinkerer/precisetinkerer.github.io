#!/usr/bin/env python3
"""Version sombre d'un schéma draw.io, aux couleurs du design system (palette « Racines »).

    python3 schema_sombre.py entree.drawio sortie.drawio

Le .drawio d'origine (clair) ne change pas : il reste le fichier modifiable proposé au téléchargement.
Règles (design system, « Images et schémas ») : fond surface, boîtes surface-raised, texte ink ;
les teintes claires deviennent les fonds « soft » de leur famille (eau, vivant, cuivre, alerte) ;
les traits et textes colorés foncés sont éclaircis en gardant leur teinte, pour que la couleur des fils
(rouge = +, bleu, jaune…) garde son sens ; les noirs (masse) passent en gris clair.
"""
import base64, colorsys, re, sys, urllib.parse, zlib

SURFACE, RAISED, PANEL = '#132620', '#1c3129', '#0c1a15'
INK, MUTED, LINE_STRONG, LINE_DOUX = '#f4ebe1', '#a3b0a8', '#6a8576', '#3d574b'
SOFT = {'eau': '#1d3344', 'vivant': '#1f3a2a', 'cuivre': '#3a2c17', 'alerte': '#3a2222'}


def hls(c):
    c = c.lstrip('#')
    if len(c) == 3: c = ''.join(x * 2 for x in c)
    r, g, b = (int(c[i:i + 2], 16) / 255 for i in (0, 2, 4))
    return colorsys.rgb_to_hls(r, g, b)


def hexa(h, l, s):
    return '#%02x%02x%02x' % tuple(round(v * 255) for v in colorsys.hls_to_rgb(h, l, s))


def famille(h):
    d = h * 360
    if 175 <= d < 255: return 'eau'
    if 70 <= d < 175: return 'vivant'
    if 18 <= d < 70: return 'cuivre'
    if d >= 330 or d < 18: return 'alerte'
    return None  # violets : teinte gardée


def fond(c):
    h, l, s = hls(c)
    if s < 0.15:                       # neutres
        if l >= 0.85: return RAISED
        if l <= 0.2: return PANEL
        return c
    if l >= 0.8:                       # teintes pâles -> fond soft de la famille
        f = famille(h)
        return SOFT[f] if f else hexa(h, 0.2, 0.3)
    return c                           # couleurs franches (LED, fils, modules colorés) : gardées


def trait(c):
    h, l, s = hls(c)
    if s < 0.15:
        if l < 0.3: return MUTED       # noir : masse, contours forts
        if l > 0.7: return LINE_DOUX   # gris clair discret
        return LINE_STRONG
    return hexa(h, max(l, 0.65), min(s, 0.75)) if l < 0.65 else c


def texte(c):
    h, l, s = hls(c)
    if s < 0.15: return INK if (l < 0.5 or l > 0.95) else MUTED
    return hexa(h, max(l, 0.75), min(s, 0.8)) if l < 0.75 else c


def style(st, arete):
    d = {}
    for m in st.split(';'):
        if '=' in m:
            k, v = m.split('=', 1); d[k] = v
    texte_seul = st.startswith('text') or 'edgeLabel' in st or d.get('shape') == 'image'
    if not arete and not texte_seul and 'fillColor' not in d and 'group' not in st: st += ';fillColor=#ffffff'
    if 'strokeColor' not in d and not texte_seul: st += ';strokeColor=#000000'
    if 'fontColor' not in d: st += ';fontColor=#000000'
    def rem(k, f):
        return lambda m: f'{k}={f(m.group(1))}' if m.group(1).startswith('#') else m.group(0)
    st = re.sub(r'(?<![A-Za-z])fillColor=([^;]+)', rem('fillColor', fond), st)
    st = re.sub(r'(?<![A-Za-z])gradientColor=([^;]+)', rem('gradientColor', fond), st)
    st = re.sub(r'(?<![A-Za-z])swimlaneFillColor=([^;]+)', rem('swimlaneFillColor', fond), st)
    st = re.sub(r'(?<![A-Za-z])strokeColor=([^;]+)', rem('strokeColor', trait), st)
    st = re.sub(r'(?<![A-Za-z])fontColor=([^;]+)', rem('fontColor', texte), st)
    st = re.sub(r'labelBackgroundColor=(#[0-9a-fA-F]{3,6})', lambda m: 'labelBackgroundColor=' + (SURFACE if hls(m.group(1))[1] > 0.85 else fond(m.group(1))), st)
    st = re.sub(r'labelBorderColor=(#[0-9a-fA-F]{3,6})', lambda m: 'labelBorderColor=' + trait(m.group(1)), st)
    return st.replace(';;', ';')


def valeur(v):
    """Couleurs écrites dans les libellés HTML (échappés dans l'attribut value)."""
    v = re.sub(r'(color(?:=&quot;|:\s*))(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})\b',
               lambda m: m.group(1) + texte(m.group(2)), v)
    return re.sub(r'(background(?:-color)?:\s*)(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})\b',
                  lambda m: m.group(1) + fond(m.group(2)), v)


def modele(x):
    def cellule(m):
        c = m.group(0)
        arete = ' edge="1"' in c
        c = re.sub(r'style="([^"]*)"', lambda s: 'style="%s"' % style(s.group(1), arete), c, count=1)
        return re.sub(r'value="([^"]*)"', lambda s: 'value="%s"' % valeur(s.group(1)), c, count=1)
    x = re.sub(r'<mxCell\b[^>]*>', cellule, x)
    x = re.sub(r'<(object|UserObject)\b[^>]*>', lambda m: re.sub(r'label="([^"]*)"', lambda s: 'label="%s"' % valeur(s.group(1)), m.group(0)), x)
    x = re.sub(r'\sbackground="[^"]*"', '', x)
    return x.replace('<mxGraphModel', f'<mxGraphModel background="{SURFACE}"', 1)


def main(entree, sortie):
    s = open(entree, encoding='utf-8').read()
    def page(m):
        corps = m.group(2)
        if '<mxGraphModel' not in corps and corps.strip():   # page compressée
            corps = urllib.parse.unquote(zlib.decompress(base64.b64decode(corps), -15).decode())
        return m.group(1) + modele(corps) + m.group(3)
    s = re.sub(r'(<diagram\b[^>]*>)(.*?)(</diagram>)', page, s, flags=re.S)
    open(sortie, 'w', encoding='utf-8').write(s)


if __name__ == '__main__':
    main(*sys.argv[1:3])
