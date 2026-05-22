# DS Devforge

Landing page institucional estatica da DS Devforge, criada para apresentar servicos, projetos entregues,
processo de trabalho, planos e canais de contato.

## Stack

- React
- TypeScript
- Vite
- Chakra UI
- Framer Motion
- Lucide React

O projeto nao possui backend, banco de dados ou autenticacao. Todo o conteudo da pagina e estatico e
fica pronto para deploy na Vercel.

## Rodando localmente

```bash
npm install
npm run dev
```

Para validar a versao de producao:

```bash
npm run build
```

## Estrutura

```text
public/
  favicon.svg
  projects/
src/
  components/
  data/
  App.tsx
  main.tsx
  theme.ts
```

As secoes da landing page ficam em componentes independentes:

- `Header`
- `Hero`
- `ServicesSection`
- `ProjectsSection`
- `ProcessSection`
- `AboutSection`
- `PricingSection`
- `ContactSection`
- `Footer`
- `ThemeToggle`

Os dados reutilizaveis da empresa, navegacao, servicos, projetos, planos e processo ficam em
`src/data/site.ts`.

## Imagens dos projetos

A secao de projetos usa imagens locais nestes caminhos:

- `public/projects/neni-motos.webp`
- `public/projects/catalogo-marioli.webp`

Manter os nomes permite trocar as capturas sem alterar o array de projetos.

## Tema e SEO

O dark mode usa o gerenciamento de cor do Chakra UI e persiste a preferencia no navegador. O HTML
inclui metadados basicos de descricao, Open Graph, idioma, viewport, cor do tema e favicon.

## Deploy

Na Vercel, importe o repositorio com as configuracoes padrao para Vite:

- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
