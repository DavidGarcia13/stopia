# STOPIA — Regulação da IA já

Site estático (Astro) publicado no GitHub Pages.

## Rodar localmente
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera ./dist
```

## Publicar conteúdo
Cada item é um arquivo Markdown. Crie o arquivo, faça commit/push na `main` e o GitHub Actions publica em ~1 min.

| Seção | Pasta | Campos obrigatórios |
|---|---|---|
| Notícias | `src/content/noticias/` | `titulo`, `fonte`, `url`, `data`, `categoria` |
| Perspectiva | `src/content/perspectiva/` | `titulo`, `descricao`, `data` |
| Podcast | `src/content/podcast/` | `titulo`, `numero`, `data`, `descricao` |

Categorias de notícia: `emprego`, `deepfake`, `desinformacao`, `privacidade`, `seguranca`, `meio-ambiente`, `direitos`, `outros`.

Exemplo de notícia (`src/content/noticias/2026-12-10-minha-noticia.md`):
```md
---
titulo: "Título da matéria"
fonte: "Nome do veículo"
url: "https://link-da-materia-original"
data: 2026-12-10
categoria: emprego
---
Seu resumo/comentário (a 1ª linha aparece no card).
```

Podcast: hospede o áudio no Spotify for Creators e cole em `embed` a URL `https://open.spotify.com/embed/episode/ID_DO_EPISODIO`.

**Os arquivos com `exemplo: true` são de demonstração — apague-os ao publicar conteúdo real.**

### Painel web (opcional)
Acesse https://pagescms.org, entre com o GitHub e abra este repositório — o arquivo `.pages.yml` já configura os formulários de Notícias, Perspectiva e Podcast.

## Inscrição no movimento (/participe/)
Formulário próprio que envia para o formulário **"Participe do STOPIA"** da Brevo (lista **#3 Participantes STOPIA**).
Atributos: `NOME`, `EMAIL`, `CIDADE`, `UF`, `AREA`, `AFETADO`. A validação é feita no site (a Brevo aceita envios incompletos).

Contador de participantes: lido da API da Brevo durante o build (secret `BREVO_API_KEY` no GitHub; lista em `BREVO_LIST_ID` no workflow).
O site é reconstruído todo dia às 06h para atualizar o número, que só aparece a partir de `contadorMinimo` (em `src/site.ts`).

## Configurações
- `src/site.ts` — nome, e-mail de contato, links do podcast e redes.
- `astro.config.mjs` — `site` (domínio final).

## Deploy no GitHub Pages + domínio
1. Crie o repositório no GitHub e faça push da branch `main`.
2. **Settings → Pages → Source: GitHub Actions.**
3. Domínio próprio: crie `public/CNAME` contendo só o domínio (ex.: `stopia.com.br`), em `astro.config.mjs` troque `site` pelo domínio e `base` por `/`, e configure o DNS:
   - Registros **A** do domínio raiz (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Registros **AAAA** (opcional): `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - **CNAME** `www` → `SEU_USUARIO.github.io`
4. Em **Settings → Pages**, informe o domínio e marque **Enforce HTTPS** (após o DNS propagar).
5. Recomendado: verifique o domínio em **Settings (da conta) → Pages → Verified domains**.
