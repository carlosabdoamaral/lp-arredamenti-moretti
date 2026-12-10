# 02 — Identidade visual e direção de arte

## 1. Análise da marca

| Elemento | Observação | Fonte |
|---|---|---|
| Logo | Quadrado vermelho com monograma "am" (a sobre m) em preto, "1938" na base; wordmark "ARREDAMENTI / MARIO MORETTI / & FIGLI S.R.L." em grotesca condensada bold | logo PNG |
| Cor institucional | Vermelho `#E31818` (amostrado do logo) e quase-preto `#1A171B` | logo PNG |
| Faixa da marca | `#FABA01` amarelo · `#F49600` laranja · `#E31718` vermelho · `#9E9683` cinza quente · `#0A0905` preto | `arredamenti-moretti-color.jpg` |
| Site atual | Fundo grafite, títulos condensados em caixa alta, linha vermelha, faixa de cores vertical | captura |
| Fotografia | Interiores escuros e quentes (madeira, latão, luz baixa), alguns brancos e luminosos (gelaterie, bistrot); arquivo P&B dos anos 50–60 | galerias |
| Personalidade | Oficina familiar com escala industrial: sólida, precisa, discreta, orgulhosa da história | texto do site |

## 2. Conceito: "Su misura, dal 1938"

A marca mede e constrói. O sistema visual parte de três objetos reais da empresa:

1. **O metro de marceneiro.** Réguas com marcações finas e números condensados viram a linha de continuidade da página (índice de seções, progresso de rolagem, divisórias). A faixa de cinco cores aparece como "selo" curto nessas réguas.
2. **O desenho que vira realidade.** O par `progettazione.jpg` / `realizzazione.jpg` da própria empresa sustenta a interação principal: o traço revela a foto.
3. **O arquivo.** Fotos P&B dos balcões históricos e o timbro cursivo dão a camada "ieri"; as galerias coloridas dão o "oggi".

Sensação: editorial de arquitetura, escuro e quente, com vermelho usado pouco e com intenção. Nada de dourado genérico de "luxo".

## 3. Paleta

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#121010` | fundo principal escuro (aquecido a partir de `#0A0905`) |
| `--ink-2` | `#1C1918` | superfícies, cartões |
| `--paper` | `#F2EEE7` | fundo claro das seções de respiro |
| `--paper-2` | `#E7E1D6` | superfícies sobre claro |
| `--stone` | `#9E9683` | texto secundário sobre escuro, linhas (cor da faixa) |
| `--stone-ink` | `#6B6457` | texto secundário sobre claro |
| `--red` | `#E31818` | CTA, marcas da régua, foco, ponto final |
| `--red-deep` | `#B80F12` | hover do CTA, texto vermelho sobre claro |
| `--amber` / `--orange` | `#FABA01` / `#F49600` | só na faixa da marca, nunca em texto |

Contraste (WCAG, a verificar no código): `--paper` sobre `--ink` ≈ 16:1; `--stone` sobre `--ink` ≈ 6,4:1; branco sobre `--red` ≈ 4,6:1 (botões com texto ≥ 16 px bold); `--red-deep` sobre `--paper` ≈ 6:1.

## 4. Tipografia

| Papel | Fonte | Motivo |
|---|---|---|
| Display / títulos | **Archivo** variável, largura 62–75 (condensada), peso 700–800, caixa alta | ecoa a grotesca condensada do wordmark sem copiar |
| Acento editorial | **Instrument Serif** itálico | anos, citações de clientes, "ieri / oggi" |
| Texto e interface | **Archivo** largura 100, peso 400–600 | mesma família, leitura limpa |
| Números de régua | Archivo condensada com `tabular-nums` | marcações |

Escala fluida (`clamp`): display 3.2–9 rem · h2 2.2–4.5 rem · h3 1.3–1.8 rem · corpo 1–1.125 rem · legenda 0.8 rem com tracking 0.08em. Fontes auto-hospedadas em WOFF2, subconjunto latino.

## 5. Design tokens

- **Espaço:** escala 4 px (`--s-1` 4 … `--s-10` 160); seções com 96–200 px verticais conforme largura.
- **Grade:** 12 colunas, margem 24 px (celular) a 64 px (desktop), container máx. 1440 px; composições assimétricas (texto 5 col / imagem 7 col, imagens que sangram até a borda).
- **Breakpoints:** 480 · 768 · 1024 · 1280 · 1600.
- **Raio:** 0 nas fotos e cartões (marcenaria, cantos vivos); 2 px em campos; botões retangulares.
- **Bordas:** fio de 1 px `--stone` a 30% como régua; marcações vermelhas de 2 px.
- **Sombras:** praticamente nenhuma; profundidade por sobreposição de imagens e contraste claro/escuro.
- **Movimento:** curva `cubic-bezier(.2,.7,.1,1)`; durações 240 ms (micro), 700 ms (revelação), 1100 ms (máscaras de imagem). `prefers-reduced-motion` desliga deslocamentos e mantém só opacidade.

## 6. Componentes recorrentes

- **Régua:** linha com marcações a cada 8 px e número de seção (`01 — Settori`), usada como cabeçalho de seção.
- **Selo 1938:** quadrado vermelho do monograma, em tamanho pequeno, como carimbo sobre fotos históricas.
- **Botão primário:** vermelho, texto branco caixa alta condensada, seta que avança 4 px no hover.
- **Botão secundário:** contorno `--stone`, texto claro; telefone como link com ícone.
- **Índice de setores:** lista tipográfica grande; no desktop, passar o mouse revela a foto do setor; no celular, cartões com foto.
- **Galeria:** `<dialog>` em tela cheia, fotos 1600 px, legenda com crédito do designer quando houver.
- **Comparador desenho/realidade:** máscara controlada por rolagem e por arrasto (teclado acessível).
- **Fachada de vídeo:** miniatura + botão; o player Vimeo só carrega no clique (`dnt=1`).

## 7. Tratamento de imagens

- Fotos oficiais sem filtros que alterem a obra; leve uniformização de exposição só se necessário.
- Saída AVIF + WebP + JPG, larguras 640/1024/1600, `loading="lazy"` fora da primeira dobra, `fetchpriority="high"` no hero.
- Fotos históricas mantidas em P&B com grão original.
- Recortes de composição respeitam o objeto (balcão, mesa) e nunca cortam créditos.

## 8. Reuso na proposta em PDF

Mesma paleta, Archivo condensada nos títulos e Instrument Serif nos acentos, régua como divisória, capa com foto oficial escura e selo 1938.
