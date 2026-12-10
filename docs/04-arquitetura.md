# 04 — Arquitetura técnica

## Escolha: Opção B — HTML, CSS e JavaScript padrão

| Critério | Avaliação |
|---|---|
| Complexidade | Página única, conteúdo estático. Interações (menu, galeria, comparador, vídeo, formulário) cabem em módulos JS pequenos. Não há estado compartilhado que justifique Vue. |
| Manutenção | Um `index.html` legível, CSS por camadas, JS por módulo. Qualquer desenvolvedor edita sem toolchain. |
| Performance | Zero framework no cliente; JS < 15 KB; imagens pré-otimizadas. Meta Lighthouse mobile ≥ 95. |
| SEO | HTML já renderizado, metadados, Open Graph, JSON-LD `FurnitureStore`/`LocalBusiness` (com noindex enquanto for demo). |
| Responsividade | CSS moderno (grid, `clamp`, container queries onde útil). |
| GitHub Pages | Publicação direta da pasta `site/` via Actions, sem build de framework. |
| Futuro | Versão EN entra como `/en/index.html` com o mesmo CSS/JS. Formulário troca o destino para um serviço real sem mudar a interface. |

Vue não traria ganho: não há listas dinâmicas, rotas nem dados remotos.

## Estrutura do repositório

```
lp-arredamenti-moretti/
├── site/                     # publicado no GitHub Pages
│   ├── index.html
│   ├── informativa-privacy.html
│   ├── assets/
│   │   ├── css/  tokens.css · base.css · components.css · sections.css · motion.css
│   │   ├── js/   main.js · menu.js · reveal.js · compare.js · gallery.js · video.js · form.js
│   │   ├── img/  (AVIF/WebP/JPG otimizados) · logo.svg · favicon.svg
│   │   └── fonts/ (WOFF2 subconjunto)
│   ├── robots.txt            # Disallow enquanto demo
│   └── og-image.jpg
├── tools/
│   └── otimizar-imagens.py   # gera variantes a partir de ../assets-originais (fora do repo)
├── docs/                     # 01–10
├── .github/workflows/pages.yml
└── README.md
```

Os originais ficam em `../assets-originais/`, fora do repositório público; só entram as versões otimizadas.

## Decisões técnicas

- **CSS:** `@layer tokens, base, components, sections, motion`; variáveis em `tokens.css` reaproveitáveis na proposta.
- **Animações:** IntersectionObserver para revelações; CSS scroll-driven animations (`animation-timeline: view()`) com fallback estático; sem biblioteca. Nada de scroll hijacking.
- **Galeria:** `<dialog>` nativo, foco preso, Esc fecha, setas navegam.
- **Comparador:** `input type="range"` acessível sobre duas imagens + avanço suave ligado à rolagem.
- **Vídeos:** fachada com miniatura local; iframe Vimeo `dnt=1` só após clique.
- **Formulário (demo):** validação nativa + JS; ao enviar, abre e-mail pré-preenchido para `info@arredamentimoretti.it` (ver decisão pendente). Checkbox de privacidade obrigatório.
- **Mapa:** link para Google Maps (sem iframe, evita cookies de terceiros).
- **Privacidade:** sem analytics na demo, sem cookies de terceiros antes de ação do usuário, logo sem banner. Página de informativa própria da demo.
- **Indexação:** `noindex,nofollow` e `robots.txt` bloqueando até aprovação do dono.
- **Testes:** nenhum teste automatizado (regra do projeto). Validação visual e funcional no navegador.
