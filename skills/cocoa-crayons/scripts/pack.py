"""Render the manifest in a generated theme on macOS and zip only the named outputs."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from subprocess import run
import json, sys

here = Path(__file__).resolve().parent
root = Path(sys.argv[1])
kit = json.loads((root/'source/manifest.json').read_text())
files = ['README.md','index.html','chat-preview.png']
files.extend('source/'+p for p in ('art.mjs','build.mjs','preview.html','bubbles.mjs','crayon.mjs','manifest.json'))
queue = []
for item in kit['files']:
    svg = item['file']
    files.append(svg)
    if 'png' in item:
        png = item['png']
        files.append(png)
        queue.append(dict(svg=(root/svg).as_uri(),png=(root/png).as_uri(),
                          width=item['width'],height=item['height']))
run(['swift',here/'render.swift'],input=json.dumps(queue).encode(),check=True)
run(['swift',here/'chat.swift',root],check=True)
slug = kit['slug']
with ZipFile(root/(slug+'.zip'),'w',ZIP_DEFLATED,compresslevel=9) as archive:
    for f in files:
        archive.write(root/f,slug+'/'+f)
