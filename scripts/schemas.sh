#!/bin/sh
# Régénère les SVG des schémas : public/schemas/<x>.drawio -> public/schemas/<x>.svg, en version sombre
# (scripts/schema_sombre.py, couleurs du design system). Le .drawio publié reste l'original clair, modifiable.
# scripts/svg_alleger.py retire ensuite les copies PNG de secours des textes (~95 % du poids, jamais affichées).
# Il faut draw.io desktop (commande drawio). Les SVG sont committés : GitHub n'a pas draw.io.
set -e
ici=$(cd "$(dirname "$0")" && pwd)
cd "$ici/../public/schemas"
tmp=$(mktemp -d)
for f in ${1:-*.drawio}; do
	python3 "$ici/schema_sombre.py" "$f" "$tmp/$f"
	n=$(grep -o '<diagram ' "$f" | wc -l)
	if [ "$n" -le 1 ]; then
		drawio -x -f svg -b 10 -o "${f%.drawio}.svg" "$tmp/$f" >/dev/null 2>&1
		python3 "$ici/svg_sans_auto_sombre.py" "${f%.drawio}.svg"
		python3 "$ici/svg_alleger.py" "${f%.drawio}.svg" >/dev/null
		echo "${f%.drawio}.svg"
	else  # plusieurs pages : <nom>-1.svg, <nom>-2.svg…
		for p in $(seq 1 "$n"); do
			drawio -x -f svg -b 10 -p "$p" -o "${f%.drawio}-$p.svg" "$tmp/$f" >/dev/null 2>&1
			python3 "$ici/svg_sans_auto_sombre.py" "${f%.drawio}-$p.svg"
			python3 "$ici/svg_alleger.py" "${f%.drawio}-$p.svg" >/dev/null
			echo "${f%.drawio}-$p.svg"
		done
	fi
done
rm -r "$tmp"
