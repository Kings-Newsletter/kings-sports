# Deploy no ShardCloud

O projeto usa Node.js com Express e inicia pelo arquivo `index.js`, declarado
em `.shardcloud`. A aplicação escuta `PORT` (padrão 80), em `0.0.0.0`, conforme
esperado pelo serviço.

## Publicação

1. Envie o repositório para o ShardCloud com `.shardcloud`, `index.js`,
   `server.mjs`, `server/`, `app/`, `components/`, `lib/`, `content/` e
   `public/`.
2. Configure `SITE_URL` com a URL pública e `MONGODB_URI`, `MONGODB_DB` e
   `MONGODB_COLLECTION` se for usar o MongoDB.
3. Selecione a versão Node.js recomendada ou mais recente no ShardCloud.
4. Inicie pelo `index.js`. O servidor escuta a porta 80 do container e não
   executa build ao iniciar.

Os arquivos `public/site.css` e `public/client.js` são gerados por `npm run
build` durante o desenvolvimento e devem acompanhar a publicação. Esse comando
compila apenas o CSS Tailwind e o bundle dos componentes interativos; a
renderização das páginas React ocorre no servidor Express quando solicitada.

Se o HTML for exibido por outro host em `/sports` (por exemplo, por um proxy da
Newsletter), mantenha `ASSET_BASE_URL` apontando para a aplicação ShardCloud e
encaminhe as demais rotas `/sports/*` ao mesmo servidor. O host intermediário
precisa encaminhar páginas, APIs e assets de forma consistente.

Para o projeto da Newsletter na Vercel, as regras devem cobrir o prefixo inteiro:

```json
{
  "rewrites": [
    { "source": "/sports", "destination": "https://kingssports.shardweb.app/sports/" },
    { "source": "/sports/:path*", "destination": "https://kingssports.shardweb.app/sports/:path*" }
  ]
}
```

## Desenvolvimento

```bash
npm install
npm run build
npm run dev
```

O servidor local usa a porta 3000. `npm start` inicia o servidor de produção,
que usa a porta informada em `PORT` (80 na ShardCloud).

## Variáveis de ambiente

| Variável | Uso |
| --- | --- |
| `PORT` | Porta HTTP; padrão 80 em produção e 3000 em desenvolvimento. |
| `SITE_URL` | URL pública usada em canonical, Open Graph, sitemap e robots (inclua `/sports`). |
| `ASSET_BASE_URL` | Origem dos assets publicados (padrão `https://kingssports.shardweb.app/sports`). |
| `BASE_PATH` | Caminho onde o portal será servido (padrão `/sports`). |
| `NEWSLETTER_URL` | Link da King's Newsletter. |
| `EDITORIAL_EMAIL` | Contato editorial. |
| `MONGODB_URI` | String de conexão, mantida apenas no servidor. |
| `SPORTS_DATA_SOURCE` | MongoDB por padrão com URI; `files` força os JSON locais. |
| `MONGODB_DB` | Banco MongoDB. |
| `MONGODB_COLLECTION` | Coleção do portal (padrão `sports`). |

## Verificação

```bash
npm run typecheck
npm run build
```
