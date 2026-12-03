# BIO+AÇAÍ — Portal AMAZÔNIA SAPORAMA

Repositório de produção do portal institucional.

**GitHub:** https://github.com/bioacaibr/portal  
**Páginas (GitHub Pages):** https://bioacaibr.github.io/portal/

## Estrutura

- `index.html` — página inicial (raiz)
- `htmldoc/` — todas as demais páginas HTML (multilíngue)
- `assets/` — imagens, logos e flipbook
- `qr/` — QR Codes dos dossiês e do portal
- `documentos/` — PDFs e documentos complementares
- `projects*.json`, `app.js`, `project.js`, `i18n.js`, `style.css`, `sw.js` — lógica e estilos

## Publicação

1. Extraia o conteúdo na raiz do repositório (incluindo `.nojekyll`).
2. Em Settings → Pages, selecione **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Endereço: https://bioacaibr.github.io/portal/

## QR Codes

Para regenerar após mudança de domínio:

```bash
python3 gerar_qr.py https://bioacaibr.github.io/portal/
```

Os QR apontam para `htmldoc/projeto.html?id=...`.

## Teste local

```bash
python3 -m http.server 8000
```

Abra http://localhost:8000/
