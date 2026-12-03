#!/usr/bin/env python3
"""Regerar QR Codes após publicação. Exemplo: python gerar_qr.py https://bioacaibr.github.io/portal/"""
import sys, json, qrcode
from pathlib import Path
from urllib.parse import quote
if len(sys.argv) != 2 or not sys.argv[1].startswith('https://'):
    raise SystemExit('Uso: python gerar_qr.py https://seu-dominio.com/caminho/')
root = Path(__file__).resolve().parent
base = sys.argv[1].rstrip('/') + '/'
for a in json.loads((root / 'projects.json').read_text(encoding='utf-8')):
    url = base + 'htmldoc/projeto.html?id=' + quote(a['id'])
    qrcode.make(url).save(root / 'qr' / (a['id'] + '.png'))
    print(a['title'], url)
qrcode.make(base).save(root / 'qr' / 'portal.png')
print('portal', base)
