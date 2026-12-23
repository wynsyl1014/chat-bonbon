#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node source/build.mjs
for item in chat-preview.svg theme-sheet.svg wallpaper/meadow.svg stickers/*.svg; do
  sips -s format png "$item" --out "${item%.svg}.png" >/dev/null
done
