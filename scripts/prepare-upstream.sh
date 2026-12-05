#!/usr/bin/env bash
set -euo pipefail

# LibreTV upstream is pinned so deployments are reproducible.
UPSTREAM_REPO="https://github.com/LibreSpark/LibreTV.git"
UPSTREAM_COMMIT="ddb96fda25c3d671b9277fe2c23ec698176edc55"
UPSTREAM_DIR=".libretv-upstream"

rm -rf "$UPSTREAM_DIR"
git clone --depth 1 --branch main "$UPSTREAM_REPO" "$UPSTREAM_DIR"
git -C "$UPSTREAM_DIR" checkout --detach "$UPSTREAM_COMMIT"

rm -rf src public
mkdir -p src public
cp -R "$UPSTREAM_DIR/src/." src/
cp -R "$UPSTREAM_DIR/public/." public/
cp "$UPSTREAM_DIR/next.config.ts" .
cp "$UPSTREAM_DIR/tailwind.config.ts" .
cp "$UPSTREAM_DIR/tsconfig.json" .
cp "$UPSTREAM_DIR/postcss.config.mjs" .
cp "$UPSTREAM_DIR/eslint.config.mjs" .
cp "$UPSTREAM_DIR/next-env.d.ts" .
cp "$UPSTREAM_DIR/LICENSE" LICENSE-LIBRETV
cp valtrix.html public/valtrix.html

node scripts/brand.mjs
