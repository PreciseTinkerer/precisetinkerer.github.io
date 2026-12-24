#!/bin/sh
# Site public : seulement les pages de src/data/publication.ts, dans dist-public/
set -e
cd "$(dirname "$0")/.."
rm -rf dist-public
SITE_PUBLIC=1 npx astro build
python3 scripts/verifier_public.py
du -sh dist-public
