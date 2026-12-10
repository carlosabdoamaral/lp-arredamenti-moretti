# 06 — Plano de execução

Status: **aguardando aprovação** (Marco 4). Nada foi implementado nem publicado.

## 1. Resumo
Arredamenti Mario Moretti & Figli (Paese, TV): marcenaria e produção de mobiliário sob medida desde 1938, 7.500 m², repartos próprios de madeira, metal, pintura e unidades refrigeradas, entrega chave na mão para hotéis, bares, restaurantes, lojas e casas. Site de 2018 sem versão móvel útil e sem pedido de orçamento.

## 2. Conceito criativo
**"Su misura, dal 1938."** Página escura e quente, editorial, com três motivos reais da marca: régua de marceneiro (continuidade e progresso), desenho que vira realidade (interação principal com fotos da própria empresa) e arquivo histórico P&B (ieri/oggi). Vermelho do logo só em CTA e marcas.

## 3. Paleta e tipografia
`#121010` · `#F2EEE7` · `#9E9683` · `#E31818` (+ faixa `#FABA01 #F49600` só como acento). Archivo condensada (títulos), Archivo (texto), Instrument Serif itálico (anos e citações). Detalhes em `02-identidade-visual.md`.

## 4. Arquitetura
HTML/CSS/JS sem framework, GitHub Pages via Actions, imagens AVIF/WebP/JPG, sem analytics e sem cookies de terceiros na demo, `noindex`. Detalhes em `04-arquitetura.md`.

## 5. Animações planejadas
Revelação de título por linha (máscara) · clip-path nas fotos do hero · contadores na faixa de números · máscara ieri/oggi ligada à rolagem · revelação de foto no índice de setores (desktop) · comparador desenho/realidade (rolagem + arrasto + teclado) · stagger nas etapas do processo · menu em tela cheia com entrada em cascata · hover de botões e cartões. Tudo com `prefers-reduced-motion`.

## 6. Subagentes (enxuto)
| Quando | Agente | Por quê |
|---|---|---|
| Marco C | `copywriter` (italiano) | redigir textos finais a partir só dos fatos do doc 01 |
| Marco D | `verificador-fatos` | conferir cada afirmação visível contra as fontes |
| Marco D | `auditor-acessibilidade` | contraste, teclado, foco, leitor de tela |
| Marco F | `comercial` | proposta em PDF, só depois do site aprovado |
Design, frontend e motion ficam comigo (agente principal) para manter consistência. Sem agentes de testes automatizados.

## 7. Marcos
| Marco | Entrega | Aprovação |
|---|---|---|
| A | Pesquisa, identidade, mercado, arquitetura, estrutura (docs 01–06) | **agora** |
| B | Repositório público `lp-arredamenti-moretti`, logo SVG, tokens, cabeçalho + menu, hero completo (desktop e celular) | prévia do hero |
| C | Demais seções com conteúdo real e galerias | prévia local |
| D | Motion, responsividade em 4 larguras, revisão de fatos e acessibilidade, performance | prévia local |
| E | Docs 07–10, README, deploy GitHub Pages e inspeção do endereço público | site no ar |
| F | Proposta comercial em PDF | PDF |

## 8. Critérios de aprovação por marco
- Fiel à marca (logo, cores, fotos oficiais), nenhum fato sem fonte.
- Hero com impacto em 1440 px e 390 px, sem texto cortado.
- Todas as seções legíveis e utilizáveis no celular; CTAs funcionando.
- Lighthouse mobile ≥ 95 em performance e 100 em acessibilidade como meta.
- Console sem erros.

## 9. Decisões que preciso de você
1. **Inglês:** só italiano (recomendo para a demo) ou IT + EN agora?
2. **Formulário na demo:** abrir e-mail pré-preenchido para info@ (recomendo) ou só confirmação visual? Serviço real (Formspree etc.) só com conta do cliente depois.
3. **noindex** até o dono aprovar (recomendo, como nas outras demos).
4. **Proposta para a Itália:** os planos de referência estão em R$. Para este cliente preciso de valores em euro, que só você pode definir (fica para o Marco F).
