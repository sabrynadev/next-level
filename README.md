# NEXT LEVEL Gaming Store

Loja gamer conceitual para o portfólio da Nyx Studio. A experiência inclui 28 produtos com preços e estoque simulados, catálogo navegável e checkout com perfil fictício. Os pedidos são simulações locais.

## Executar localmente

Requer Node.js 22.13 ou superior e npm. Na pasta `next-level`, execute

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite, normalmente `http://localhost:5173/`.

```bash
npm run lint
npm run build
npm run preview
```

O build de produção é gerado em `dist/`. O comando `preview` serve esse build para conferência local.

## Publicar na Vercel

1. Versione o conteúdo da pasta `next-level` em um repositório e importe-o na Vercel.
2. Use a pasta `next-level` como raiz se ela for uma subpasta do repositório.
3. Selecione o preset **Vite**. O comando de build é `npm run build` e o diretório de saída é `dist`.
4. Publique. O `vercel.json` inclui a reescrita para acesso direto às rotas da SPA.

A imagem Open Graph usa o domínio de produção da Vercel quando ele está disponível no build. Para definir um domínio canônico específico para essa imagem, configure `VITE_SITE_URL` com a URL HTTPS pública do projeto. [Documentação do Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite#using-vite-to-make-spas)

## Navegação e dados

- `/catalogo` aceita pesquisa, filtros e ordenação pela URL. Exemplo `/catalogo?categoria=jogos&plataforma=pc&ordem=menor`.
- `/produto/:id` exibe detalhes, especificações, disponibilidade e produtos relacionados. Itens selecionados têm galeria com imagens adicionais.
- `/favoritos` e `/carrinho` persistem no navegador via LocalStorage. O botão de carrinho também abre um painel lateral.
- `/checkout` usa apenas identificação de exemplo e condições de entrega simuladas. O resumo em `/pedido` fica disponível durante a sessão.

## Código e arte

O projeto usa React, Vite, JavaScript, React Router, Framer Motion, GSAP com ScrollTrigger e Lucide React. Os componentes, as páginas, o estado e os hooks ficam em `src/`. O catálogo é mantido em `src/data/products.js`.

As ilustrações foram produzidas com ImageGen integrado. A arte do hero está em `src/assets/hero-background.webp`. As imagens do catálogo, da galeria, do banner e de compartilhamento estão em `public/images`. As capas e imagens dos produtos são ilustrativas. Os nomes de produtos identificam os itens da demonstração. As fontes Barlow Condensed e Inter são servidas localmente pelos pacotes Fontsource.

<details>
<summary>Prompts das imagens</summary>

#### Capas, volumes 1 e 2

Create original digital environment art for an independent gaming store. Image atlas with a precisely regular four columns by two rows, eight separate edge-to-edge equal rectangular tiles, overall canvas ratio 3:2. No words or logos or lines. High-end cinema-style landscape and environment art, no recognizable copyrighted characters or imagery. Top row left to right: amber gothic abbey in giant ruined shallow cavern with a small anonymous cloaked traveler, cobalt blue frozen Nordic mountains and a black hooded traveler in foreground, blood red American southwestern sandstone cliffs with a cowboy silhouette, acid yellow neon futuristic metropolis street and an anonymous raincoat traveler. Bottom row left to right: sunny blue glass skyline from a skyscraper ledge, luminous green grassy cliffs and floating islands with tiny glider in background, twilight violet gothic castle across a lake, misty teal old forest with a weathered brick cabin. Rich shadows, expressive light, strong detail, clean scene boundaries. Each tile shows a unique environment completely full bleed, fills its own tile, no empty gutters.

Original scenic landscape concept art atlas for an independent project, exactly four columns by two rows of equal rectangular tiles, edge to edge with no outlines and no words. Eight unrelated landscapes. Top row left to right: electric blue sporty car on a tropical coastal road, original wooden block diorama of grassy islands with crystalline trees, sunny pastel cloudscape with terraced hills and floating gold shapes, cozy anthropomorphic-scale island cottage and apple tree. Bottom row left to right: sci-fi magenta underground tournament arena with empty platforms, green-orange dusty rally car turning on dirt road, rain-washed samurai-era Japanese forest temple, dark ultraviolet planet with surreal large basalt monuments. The artwork is painterly and cinematic, with strong depth and colorful atmospheric lighting. No logos, no visible text, no existing game assets, no people close-up. Exact regular 4x2 grid.

#### Fundo do carrossel

High end cinematic landscape background artwork for dark premium gaming shop, 2.5:1 wide. Entire left half stays near black with soft grain. Right half is an immense shadowy industrial alien landscape of dark charcoal mountains and mist, illuminated subtly from the horizon with a green lime glow #B6FF00, scattered red-orange embers toward right edge, vapor and stunning volumetric lighting, detailed grain and delicate atmospheric depth. Dark editorial color grade. Lower portion fades into solid near black. No words, no interface, no objects at center, no armor, no people, no products, no recognizable game assets. Atmospheric background only.

#### Consoles e periféricos

Use case: product-mockup. Create a professional studio product photography atlas for gamer gear in exactly 4 columns by 3 rows, 12 identical-sized completely independent panels laid out seamlessly with no gutters. Overall image landscape 4:3, each cell near landscape. All items fully inside their own cell with comfortable framing, isolated on dark graphite to subtly colored studio vignette backgrounds and rim lighting, realistic industrial design, no text or logos. Top row from left to right: (1) modern sculptural tall white gaming console standing upright with black center and matching controller, electric blue rim light, (2) matte black tall monolithic game console with vent holes and gamepad in acid green lighting, (3) hybrid gaming handheld screen in dark dock with red and blue side controllers, magenta rim light, (4) rainbow RGB mechanical keyboard and mouse from high angle on violet desk fog lighting. Middle row from left to right: (5) white modern game controller with black grips angled diagonally blue backlighting, (6) dark gamepad with lime green side lighting, (7) handheld controller red and cyan split sides from diagonal angle dark magenta light, (8) charcoal mechanical RGB keyboard diagonally framed with purple lighting. Bottom row from left to right: (9) black wireless over-ear gaming headset with subtle lime ring, (10) black ergonomic perforated gaming mouse with blue light, (11) black handheld-oriented console pro controller with amber lighting, (12) large black game streaming microphone on desk stand with orange rim light. Provide absolutely exact regular 4x3 grid. Each cell one isolated product.

#### Banner de ofertas

Use case: product-mockup. Premium wide 2.5:1 photographic campaign background for a dark Brazilian gaming store. A large floating premium matte graphite gaming controller, close-up at a dramatic tilt, analog sticks and crisp resin textures, sitting in the rightmost third, acid chartreuse #B6FF00 accents around rim and on buttons, smoky strategic beams of acid lime green light shooting diagonally through black charcoal backdrop, distant fine particle dust, a subtle curved laser trajectory, sleek editorial industrial photography. Left half very dark charcoal with empty clean negative space for overlay text. No text, lettering, logos, branding or graphic user interface.

#### Detalhes para as galerias

Photorealistic original illustrative product detail atlas, exact even 2x2 grid of four independent square tiles without visible text, separators or logos. Premium gaming catalog, isolated objects and blue or cyan lighting over charcoal backgrounds. Top-left is a true close-up detail of the circular area and slim matte white fin vent on a standing white gaming console, electric blue lighting. Top-right is a black and white wireless gamepad viewed from an overhead angle with blue rim lighting. Bottom-left is a close-up of a portable dark OLED handheld gaming console with indigo and neon red side controllers, screen showing soft abstract shapes in teal. Bottom-right is a close-up view of a matte black rectangular game console's fine green-lit air vents and smoky gray dark background. Distinct tile contents, full bleed each square.

</details>

Crédito de desenvolvimento do portfólio. [Nyx Studio](https://nyx-studio-eight.vercel.app/)
