# Precise Tinkerer — site

Source of the site https://precisetinkerer.com: outdoor hydroponics, measurements, dosing and printable parts.
English at the root, French under `/fr/`. Files, models and firmware: https://github.com/PreciseTinkerer/hydroponie

Source du site https://precisetinkerer.com (anglais à la racine, français sous `/fr/`). Fichiers, modèles et
firmware : dépôt `hydroponie`.

Construit avec [Astro](https://astro.build) et [Starlight](https://starlight.astro.build).

| Commande | Effet |
|---|---|
| `npm ci` | Installe les dépendances |
| `npm run dev` | Serveur local, `localhost:4321` |
| `npm run build:public` | Site publié : pages de `src/data/publication.ts`, dans `dist-public/` |

La mise en ligne passe par le workflow `Publier le site` (`.github/workflows/deploy.yml`), lancé à la main.
Les schémas SVG se régénèrent avec `scripts/schemas.sh` (draw.io desktop requis) et sont committés.

## Licences

Détail fichier par fichier dans `REUSE.toml`, textes complets dans `LICENSES/`.

| Fichiers | Licence |
|---|---|
| Code et réglages du site | MIT |
| Textes, photos, images, schémas | CC BY-SA 4.0 |
| Modèles 3D (`public/modeles/`) | OCL v1.1 + GAtt v1, comme sur Printables |
| Schéma et rendu 3D de la carte réservoir | CERN-OHL-S-2.0 ; composants des bibliothèques KiCad : CC BY-SA 4.0 avec l'exception KiCad |
| Pompes Kamoer (`public/modeles/doseur/pompes.3mf`) | Modèle d'Adafruit, sa licence |
