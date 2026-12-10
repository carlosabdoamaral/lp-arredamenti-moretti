# 09: Guia de deploy

## Como funciona
- O workflow `.github/workflows/pages.yml` publica a pasta `site/` no GitHub Pages a cada push em `main` que altere `site/**`.
- Não há etapa de build: os arquivos são servidos como estão.
- Endereço: https://carlosabdoamaral.github.io/lp-arredamenti-moretti/
- Todos os caminhos são relativos, então o site funciona tanto no subcaminho do GitHub Pages quanto num domínio próprio.

## Publicar uma alteração
1. Editar os arquivos em `site/`.
2. Conferir localmente: `python -m http.server 4321 --directory site` e abrir http://127.0.0.1:4321.
3. Fazer `git commit` e `git push`. Acompanhar em *Actions*.

## Trocar ou adicionar fotos
1. Colocar o original em `../assets-originais/`.
2. Mapear o nome em `tools/otimizar-imagens.py` e rodar `python tools/otimizar-imagens.py`.
3. Referenciar `assets/img/<nome>-<largura>.webp` no HTML.

## Passar de demo a produção
1. Remover `<meta name="robots" content="noindex, nofollow">` de `site/index.html`.
2. Trocar `site/robots.txt` por `Allow: /` com a linha do sitemap.
3. Confirmar com o dono o direito de uso das fotos e dos vídeos.
4. Ligar o formulário a um serviço com a conta do cliente (ver doc 07, item 8).
5. Domínio próprio:
   - criar `site/CNAME` com o domínio;
   - no registrador, apontar quatro registros A para 185.199.108.153, 185.199.109.153, 185.199.110.153 e 185.199.111.153, e um CNAME `www` para `carlosabdoamaral.github.io`;
   - em *Settings › Pages*, ativar *Enforce HTTPS*.
6. Atualizar `og:url` e `og:image` para o novo domínio.
7. Se for adicionado analytics, incluir banner de consentimento (GDPR).
