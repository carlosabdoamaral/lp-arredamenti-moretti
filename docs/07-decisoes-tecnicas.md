# 07: Decisões técnicas

| # | Decisão | Motivo |
|---|---|---|
| 1 | HTML, CSS e JS puros, sem build | Página única e estática; nada justifica um framework. Ver doc 04. |
| 2 | CSS em `@layer` (tokens, base, components, sections, motion), em seis arquivos | A ordem de cascata fica explícita; `motion` sempre vence, o que garante que `prefers-reduced-motion` funcione. |
| 3 | Foto do hero: sala vermelha do hotel (`hotels-1`), não o corredor do plano | O corredor tem muitas telas de TV e fica poluído. A sala é vertical (encaixa na coluna do desktop) e usa o vermelho da marca. |
| 4 | Logo: monograma redesenhado em SVG (`logo-mark.svg`); nome em texto HTML | O PNG oficial tem só 343 px. A geometria do "am" e o "1938" foram preservados. O wordmark é texto na fonte do site, não uma cópia vetorial do logotipo. |
| 5 | Imagens em AVIF, WebP e JPG, geradas por `tools/otimizar-imagens.py` | O hero usa `<picture>` com AVIF. As demais usam WebP com `srcset`. Os originais ficam fora do repositório. |
| 6 | Quadros de vídeo recortados (sem as faixas pretas do Vimeo) | A miniatura original vem com letterbox. |
| 7 | Vídeos com fachada: o iframe Vimeo (`dnt=1`) só carrega após o clique | Assim não há cookies de terceiros sem ação do visitante, o que dispensa o banner de cookies. |
| 8 | Formulário sem servidor: valida e abre o e-mail pré-preenchido para info@ | É uma demo sem conta em serviço externo. Em produção basta trocar `initForm` em `widgets.js` por um envio a Formspree ou similar, com a conta do cliente. |
| 9 | Privacidade: o consentimento aponta para a informativa oficial do site atual | Não redigimos uma informativa em nome da empresa. |
| 10 | Mapa como link para o Google Maps, sem iframe | Sem cookies de terceiros e mais leve. |
| 11 | `noindex, nofollow` e `robots.txt` com `Disallow: /` | É uma demo. Remover quando o dono aprovar a publicação. |
| 12 | Comparador desenho/realidade com `input type=range` | Acessível por teclado e leitor de tela. Na primeira vez que aparece, faz um "passeio" automático, que não acontece com movimento reduzido. |
| 13 | Galeria em `<dialog>` nativo | Foco preso pelo navegador; Esc fecha; setas e gesto de arrastar navegam. |
| 14 | No celular, a foto do hero aparece sem a máscara de entrada | Ela é o LCP; a máscara atrasava a métrica. |
| 15 | Rótulos "New York" e "Parigi" mantidos como no site original, sem copy de "internacional" | Não está confirmado que sejam obras no exterior. |
| 16 | Nenhum teste automatizado | Regra do projeto. A validação foi visual e funcional no navegador. |
