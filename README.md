# Milleny Santos | Portfólio de Estética e Cosmética

Portfólio de **Milleny Santos**, estudante de Estética e Cosmética na Faculdade Cespu Europa, em busca de estágio ou emprego na área de estética.

O site apresenta a formação, os cursos de especialização, a trajetória profissional (e como cada experiência agrega à estética), os diferenciais e os canais de contato.

**Site:** https://mssantt.github.io/portfolio/

## Tecnologias

- [React 19](https://react.dev/) com [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/) para desenvolvimento e build
- [Tailwind CSS v4](https://tailwindcss.com/), com a paleta definida via `@theme`
- Fontes [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda) (títulos) e [Jost](https://fonts.google.com/specimen/Jost) (texto)
- GitHub Actions + GitHub Pages para o deploy

Nenhuma biblioteca de animação: tudo é feito com CSS e hooks próprios (`IntersectionObserver` e eventos de rolagem).

## Seções

| Seção | O que mostra |
|---|---|
| Início | Selo "Aberta a oportunidades em clínicas de estética" com ponto piscando, nome com entrada animada, arco com monograma, selo circular girando e faixa com os tratamentos |
| Sobre | Manifesto que se revela palavra por palavra com a rolagem e ficha com formação e objetivo |
| Cursos | Cursos de especialização em formato de acordeão, separados por área (Facial, Corporal, Regenerativa) |
| Trajetória | Formação e experiências de 2022 a 2026, com linha de progresso e o quadro "Como isso agrega à estética" |
| Diferenciais | Biossegurança, conhecimento atualizado, atendimento humanizado e organização, mais a lista "Também possuo" (vivência hospitalar, ética e sigilo, venda consultiva, inteligência emocional, cinco especializações) |
| Contato | WhatsApp, e-mail (com botão de copiar) e Instagram |

## Recursos de interface

- Barra de navegação que vira uma pílula flutuante ao rolar e destaca a seção atual
- Barra de progresso de leitura no topo
- Menu de tela cheia no celular (fecha com `Esc`)
- Títulos que surgem de dentro de uma máscara e conteúdo revelado ao entrar na tela
- Layout responsivo do celular ao desktop
- Acessibilidade: foco visível, link para pular ao conteúdo, `aria-expanded` no acordeão e no menu, e animações desligadas para quem usa `prefers-reduced-motion`

## Estrutura

```
├── .github/workflows/deploy.yml   # build e deploy no GitHub Pages
├── public/favicon.svg
├── index.html
└── src/
    ├── data.ts                    # todos os textos e dados do portfólio
    ├── index.css                  # tema (cores e fontes) e animações
    ├── App.tsx
    ├── hooks/
    │   ├── useInView.ts           # detecta quando um elemento entra na tela
    │   ├── useScrollProgress.ts   # progresso de rolagem de um elemento ou da página
    │   └── useActiveSection.ts    # seção visível, para destacar no menu
    └── components/
        ├── Nav.tsx
        ├── Hero.tsx
        ├── About.tsx
        ├── Courses.tsx
        ├── Journey.tsx
        ├── Strengths.tsx
        ├── Contact.tsx
        ├── Footer.tsx
        └── Reveal.tsx             # Reveal e MaskTitle (animações de entrada)
```

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org/) 20 ou superior.

```bash
npm install
npm run dev       # servidor de desenvolvimento em http://localhost:5173
npm run build     # verifica os tipos e gera a versão final em dist/
npm run preview   # serve a pasta dist/ para conferir o build
```

## Como atualizar o conteúdo

Quase todo o texto está em [`src/data.ts`](src/data.ts):

- `profile`: nome, telefone, link do WhatsApp, e-mail e Instagram
- `treatments`: itens da faixa animada do topo
- `manifesto` e `facts`: frase e ficha da seção Sobre
- `courses`: cursos (título, área, descrição e tópicos)
- `journey`: formação e experiências, incluindo o texto "Como isso agrega à estética"
- `strengths`: os quatro pilares da seção Diferenciais
- `traits`: itens da lista "Também possuo"

O texto do selo do topo fica direto em [`src/components/Hero.tsx`](src/components/Hero.tsx).

As cores ficam no bloco `@theme` de [`src/index.css`](src/index.css).

## Deploy

Cada push na branch `main` roda o workflow [`deploy.yml`](.github/workflows/deploy.yml), que gera o build e publica no GitHub Pages.

O GitHub Pages está configurado em **Settings → Pages** com a origem **GitHub Actions**. O andamento de cada publicação aparece na aba **Actions** do repositório.

O `vite.config.ts` usa `base: './'`, então o site funciona com qualquer nome de repositório.
