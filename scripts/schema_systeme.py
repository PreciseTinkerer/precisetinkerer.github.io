#!/usr/bin/env python3
"""Écrit public/schemas/systeme.drawio (FR) et systeme-en.drawio (EN) : vue d'ensemble du système, saison 2027.
Simplification du schéma fluidique V4. Textes en 17 px (détails 14, légende 16, titre 22) pour rester
lisibles une fois le schéma réduit à la colonne du site (19/12/2026). Ensuite : sh scripts/schemas.sh pour les SVG."""
import html, os

ICI = os.path.dirname(os.path.abspath(__file__))
SORTIE = os.path.join(ICI, '..', 'public', 'schemas')
EAU, NUTRI, MESURE, CULT = '#2f6fb0', '#c47a1c', '#7b3fa0', '#5a8f3a'

CIRCUITS = [  # x, fr, en
    (30, '<b>Circuit A · feuillage léger</b><br>3 tours<br>salades, aromates<br><i>EC 0,8 – 1,5</i>',
         '<b>Circuit A · light leafy</b><br>3 towers<br>salads, herbs<br><i>EC 0.8 – 1.5</i>'),
    (275, '<b>Circuit B · choux</b><br>2 tours<br>choux, bettes, céleri, fenouil<br><i>EC 2,0 – 2,6</i>',
          '<b>Circuit B · brassicas</b><br>2 towers<br>cabbages, chard, celery, fennel<br><i>EC 2.0 – 2.6</i>'),
    (520, '<b>Circuit C · légumes fruits</b><br>24 Dutch buckets<br>tomates, courges, haricots<br><i>EC 2,2 – 2,6</i>',
          '<b>Circuit C · fruiting crops</b><br>24 Dutch buckets<br>tomatoes, squash, beans<br><i>EC 2.2 – 2.6</i>'),
    (765, '<b>Circuit R · racines</b><br>tubes de sable<br>carottes, betteraves, radis<br><i>EC 1,0 – 1,8</i>',
          '<b>Circuit R · roots</b><br>sand tubes<br>carrots, beetroot, radishes<br><i>EC 1.0 – 1.8</i>'),
]
SOUS = {'fr': 'fût 120 L · pompe · puisard', 'en': '120 L drum · pump · sump'}
BOITES = [
    ('boucle', 280, 315, 440, 120, '#f3ecf8', MESURE,
     '<b>Boucle de mesure commune</b><br>la boîte de vannes choisit le fût<br>colonne : débit · température · EC · pH · O₂<br>+ points d’injection des nutriments',
     '<b>Shared measuring loop</b><br>the valve box picks the drum<br>column: flow · temperature · EC · pH · O₂<br>+ nutrient injection points'),
    ('eau', 30, 330, 200, 90, '#e8f1fb', EAU, '<b>Eau du réseau</b><br><i>eau de pluie : plus tard</i>', '<b>Mains water</b><br><i>rainwater: later</i>'),
    ('dosage', 770, 325, 210, 100, '#fbf0e2', NUTRI, '<b>Dosage</b><br>5 bidons sur balances<br>5 pompes péristaltiques', '<b>Dosing</b><br>5 jugs on scales<br>5 peristaltic pumps'),
    ('ha', 30, 490, 950, 95, '#eceff3', '#4a5560',
     '<b>Home Assistant</b> — reçoit toutes les mesures en WiFi (cartes ESPHome), ouvre les vannes, lance les pompes et les doses,<br>garde l’historique et prévient sur le téléphone',
     '<b>Home Assistant</b> — receives every measurement over WiFi (ESPHome boards), opens the valves, runs pumps and doses,<br>keeps the history and sends alerts to the phone'),
]
LEGENDE = {
    'fr': [(MESURE, 'boucle de mesure (aller et retour)'), (EAU, 'eau claire'), (NUTRI, 'nutriments')],
    'en': [(MESURE, 'measuring loop (supply and return)'), (EAU, 'clean water'), (NUTRI, 'nutrients')],
}
TITRE = {'fr': 'Le système hydroponique, saison 2027', 'en': 'The hydroponic system, 2027 season'}


def ecrire(lang):
    att = lambda s: html.escape(s, quote=True)
    c = ['<mxCell id="0"/>', '<mxCell id="1" parent="0"/>']
    c.append(f'<mxCell id="titre" value="{att("<b>" + TITRE[lang] + "</b>")}" style="text;html=1;fontSize=22;align=left;verticalAlign=middle;" vertex="1" parent="1"><mxGeometry x="30" y="-14" width="800" height="34" as="geometry"/></mxCell>')
    for k, (x, fr, en) in enumerate(CIRCUITS):
        txt = (fr if lang == 'fr' else en) + f'<br><span style="color:#4a5560;font-size:14px">{SOUS[lang]}</span>'
        c.append(f'<mxCell id="c{k}" value="{att(txt)}" style="rounded=1;whiteSpace=wrap;html=1;arcSize=8;spacingLeft=6;spacingRight=6;fillColor=#eaf5e4;strokeColor={CULT};strokeWidth=2;fontSize=17;fontColor=#1d2731;" vertex="1" parent="1"><mxGeometry x="{x}" y="40" width="215" height="165" as="geometry"/></mxCell>')
        ex = [0.12, 0.37, 0.63, 0.88][k]
        c.append(f'<mxCell id="lc{k}" style="edgeStyle=orthogonalEdgeStyle;rounded=1;html=1;strokeColor={MESURE};strokeWidth=3;endArrow=block;endFill=1;startArrow=block;startFill=1;exitX=0.5;exitY=1;exitDx=0;exitDy=0;entryX={ex};entryY=0;entryDx=0;entryDy=0;" edge="1" parent="1" source="c{k}" target="boucle"><mxGeometry relative="1" as="geometry"/></mxCell>')
    for i, x, y, l, h, fond, bord, fr, en in BOITES:
        c.append(f'<mxCell id="{i}" value="{att(fr if lang == "fr" else en)}" style="rounded=1;whiteSpace=wrap;html=1;arcSize=10;fillColor={fond};strokeColor={bord};strokeWidth=2;fontSize=17;fontColor=#1d2731;" vertex="1" parent="1"><mxGeometry x="{x}" y="{y}" width="{l}" height="{h}" as="geometry"/></mxCell>')
    c.append(f'<mxCell id="le" style="edgeStyle=orthogonalEdgeStyle;html=1;strokeColor={EAU};strokeWidth=3;endArrow=block;endFill=1;" edge="1" parent="1" source="eau" target="boucle"><mxGeometry relative="1" as="geometry"/></mxCell>')
    c.append(f'<mxCell id="ld" style="edgeStyle=orthogonalEdgeStyle;html=1;strokeColor={NUTRI};strokeWidth=3;endArrow=block;endFill=1;" edge="1" parent="1" source="dosage" target="boucle"><mxGeometry relative="1" as="geometry"/></mxCell>')
    y = 630
    for k, (coul, txt) in enumerate(LEGENDE[lang]):
        x = 30 + k * 330
        c.append(f'<mxCell id="lg{k}" style="endArrow=block;endFill=1;html=1;strokeColor={coul};strokeWidth=3;" edge="1" parent="1"><mxGeometry relative="1" as="geometry"><mxPoint x="{x}" y="{y}" as="sourcePoint"/><mxPoint x="{x + 50}" y="{y}" as="targetPoint"/></mxGeometry></mxCell>')
        c.append(f'<mxCell id="lt{k}" value="{att(txt)}" style="text;html=1;fontSize=16;align=left;verticalAlign=middle;fontColor=#1d2731;" vertex="1" parent="1"><mxGeometry x="{x + 58}" y="{y - 14}" width="240" height="28" as="geometry"/></mxCell>')
    xml = ('<mxfile><diagram name="' + att(TITRE[lang]) + '" id="systeme"><mxGraphModel dx="1000" dy="700" grid="0" page="0">'
           '<root>' + ''.join(c) + '</root></mxGraphModel></diagram></mxfile>\n')
    nom = 'systeme.drawio' if lang == 'fr' else 'systeme-en.drawio'
    open(os.path.join(SORTIE, nom), 'w', encoding='utf-8').write(xml)
    print(nom)


for lang in ('fr', 'en'):
    ecrire(lang)
