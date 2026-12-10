# 08: Guia de manutenção

## Onde fica cada coisa
- `site/index.html`: todo o conteúdo, em italiano, organizado por seção (hero, números, storia, settori, processo, reparti, storie, faq, preventivo, rodapé).
- `site/assets/css/`: `tokens.css` (cores, fontes, espaços), `base.css`, `components.css`, `sections.css` (hero) e `page.css` (demais seções), `motion.css`.
- `site/assets/js/`: `main.js` (entrada), `menu.js`, `reveal.js`, `gallery.js`, `widgets.js` (comparador, vídeos, contadores, formulário).

## Tarefas comuns
- **Mudar um texto:** editar no `index.html`. Confirmar o fato no site oficial ou com o dono antes (doc 01).
- **Nova galeria de setor:** copiar um `li.sector`, preencher `data-gallery` (JSON com src, w, h, alt), `data-title` e `data-preview`. Gerar as imagens com `tools/otimizar-imagens.py`.
- **Trocar um vídeo:** mudar `data-vimeo` e a miniatura do `.video__facade`.
- **Cores:** só em `tokens.css`.

## Regras
- Nada de fatos sem fonte. "New York" e "Parigi" são só rótulos de galeria.
- Créditos de designer só onde o site oficial os coloca (Ristoranti e New York).
- Conferir em 390 px e 1440 px depois de cada mudança.
