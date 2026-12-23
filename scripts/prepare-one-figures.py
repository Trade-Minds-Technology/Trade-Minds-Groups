"""Extract the supplied plant photo and native map outline.

Run with PyMuPDF from the application folder. Coordinates use the 307 x 433
review proof. The page renders diagrams as HTML and inline SVG.
"""
import json
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
import pymupdf as pdf

root = Path(__file__).resolve().parents[1]
document = pdf.open(root.parents[1] / 'documents' / 'trademindone.pdf')
assert len(document) == 31
out = root / 'assets' / 'one-figures'
out.mkdir(parents=True, exist_ok=True)
# The current company details replace the dated Academy logo and QR code.
photos = {'plant':(23,869)}
# Page 25 contains a vector clipping path, which defines the outline of India.
# Keep the path for the interactive map. No page bitmap or geographic pins.
outline = next(x for x in document[24].get_drawings(extended=True)
               if x['type']=='clip' and len(x['items'])>800)
parts, previous = [], None
def point(p):
    return f'{p.x:.1f} {p.y:.1f}'
for cmd, start, a, b, end in outline['items']:
    assert cmd == 'c'
    if start != previous:
        if previous is not None:
            parts.append('Z')
        parts.append('M'+point(start))
    parts.append('C'+' '.join(point(p) for p in (a,b,end)))
    previous = end
(root / 'src/content/one-outline.json').write_text(json.dumps(''.join(parts)+'Z')+'\n',encoding='utf8')
index = {}
with TemporaryDirectory() as stage:
    work = Path(stage)

    def save_image(key, page, pixmap, kind):
        if pixmap.colorspace.n != 3:
            pixmap = pdf.Pixmap(pdf.csRGB,pixmap)
        width, height = pixmap.width, pixmap.height
        pixmap.save(str(work / (key + '.png')))
        index[key] = dict(page=page, width=width, height=height, kind=kind)

    for key, (page, ref) in photos.items():
        assert ref in {item[0] for item in document[page-1].get_images()}
        save_image(key, page, pdf.Pixmap(document,ref), 'photo')
    # Encode the extracted assets for the web.
    run(['node','--input-type=module','-e',"""
import sharp from 'sharp';
import {readdirSync} from 'node:fs';
import {join} from 'node:path';
const [stage,out]=process.argv.slice(1);
for (const file of readdirSync(stage)) {
  const image=sharp(join(stage,file));
  const opts={quality:92,smartSubsample:true};
  await image.resize({width:1322,withoutEnlargement:true}).webp(opts).toFile(join(out,file.replace('.png','.webp')));
}
""", str(work), str(out)], cwd=root,check=True)
(root / 'src/content/one-figures.json').write_text(json.dumps(index, indent=2)+'\n',encoding='utf8')
print(len(index), 'identity assets and photographs')
