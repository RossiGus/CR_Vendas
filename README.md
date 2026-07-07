# Cartão de Visitas Digital — Carlos Rogério (Chapas de Inox)

Site de página única em **React + Vite + Tailwind + Framer Motion**.

## Editar os dados (o que você mais vai mexer)

Quase tudo está em **um arquivo**: [`src/data/info.js`](src/data/info.js).
Abra e troque:

| Campo             | O que é                                                                     |
| ----------------- | -------------------------------------------------------------------------- |
| `whatsapp`        | Número do WhatsApp: **55 + DDD + número** (só dígitos). Ex: `5511987654321` |
| `telefone`        | Telefone para ligação (mesmo formato)                                      |
| `telefoneDisplay` | Como o telefone aparece na tela. Ex: `(11) 98765-4321`                     |
| `email`           | E-mail de contato                                                          |
| `regiao`          | Região que atende (aparece no site e no Google). Ex: `todo o Brasil`       |
| `emiteNF`         | `true` mostra o selo "Emitimos Nota Fiscal"; `false` esconde               |
| `horario`         | Horário de atendimento                                                     |
| `cnpj`            | Opcional — se preencher, aparece no rodapé                                 |
| `catalogoUrl`     | Link/PDF do catálogo. Deixe `''` para esconder o botão                     |

> Se o WhatsApp estiver incompleto, o site avisa no console durante o desenvolvimento.

## Editar os produtos

A lista fica no topo de [`src/components/Produtos.jsx`](src/components/Produtos.jsx),
no array `produtos`. Cada item tem `src` (imagem), `titulo` e `detalhe` (texto que
aparece quando clicam no card). Para adicionar ou remover um produto, é só editar
esse array — a grade se ajusta sozinha.

## Trocar as imagens

Substitua os arquivos mantendo **o mesmo nome**:

| Arquivo                              | Onde aparece                        | Formato ideal              |
| ------------------------------------ | ----------------------------------- | -------------------------- |
| `public/img/carlos.png`              | Foto do Carlos (seção Sobre)        | Foto real — 4:5, WebP/JPG  |
| `public/img/furo-express.png`        | Logo da Furo Express (seção Sobre)  | PNG com fundo transparente |
| `public/img/produtos/produto-1..5.*` | Fotos das chapas (seção Produtos)   | Foto real — 16:9           |
| `public/og-image.png`                | Preview ao compartilhar o link      | PNG/JPG **1200×630**       |
| `public/favicon.svg`                 | Ícone da aba                        | SVG                        |
| `public/apple-touch-icon.png`        | Ícone no iPhone (tela inicial)      | PNG **180×180**            |

> Se trocar a extensão de uma imagem (ex: `.png` por `.webp`), atualize também o
> `src` correspondente em `src/components/Sobre.jsx` ou `src/components/Produtos.jsx`.

## Preview ao compartilhar (IMPORTANTE)

Em [`index.html`](index.html), troque **todos** os `https://SEU-DOMINIO.com.br` pelo
domínio real depois de publicar. `og:image` e `og:url` precisam ser URL completa,
senão o preview não aparece no WhatsApp.

## Rodar / publicar

```bash
npm install     # 1ª vez
npm run dev     # ver no navegador (localhost:5173)
npm run build   # gera a pasta dist/ pronta pra publicar
```

Publicar: suba a pasta `dist/` (ou o repositório) na **Vercel** ou **Netlify** —
os dois detectam Vite automaticamente. Build: `npm run build`, saída: `dist`.

## Link

https://carlosrogerio.vercel.app/

## Medir cliques no WhatsApp (opcional)

O rastreio já está programado ([`src/lib/track.js`](src/lib/track.js)) — só não
tem ferramenta ligada. Para ativar, cole no `<head>` do `index.html` o script do
**Plausible** ou do **Google Analytics (gtag)**. Os cliques no WhatsApp passam a
ser contados sozinhos (evento `whatsapp_click`).
