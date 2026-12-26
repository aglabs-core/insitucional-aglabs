# Curadoria do portfólio

O site principal mostra quatro trabalhos. A página `/desenvolvimento-web/portfolio` mostra uma seleção curta, organizada por Sites e landing pages, Plataformas, Lojas online, IA aplicada e Blogs. O catálogo VibeKit mantém seus próprios modelos e demonstrações; não copie todos para esta página.

O carrossel em /desenvolvimento-web/portfolio#links-na-bio intercala quatro páginas publicadas e oito modelos demonstrativos. Mantenha as listas publishedBios e meCardModels em projects.ts. As imagens mc-* são capturas das prévias públicas em mecard.com.br/modelos?template=ID. Preserve a indicação de modelo, sem atribuir as marcas de exemplo a clientes.

Os estudos ficam em studies.ts e são abertos pelos selos dos projetos com study ativo. Mantenha o mesmo identificador em projects.ts e em paths.ts; o sitemap é gerado no build. O estudo do Viajeki usa uma ilustração interativa, o do Tom CRM usa as telas de demonstração públicas e o do MeCard reutiliza os modelos do carrossel. Registre entregas verificáveis e só publique métricas com evidência.

A arte de compartilhamento da home está em `public/desenvolvimento-web/opengraph.jpg`; sua composição editável está em `scripts/desenvolvimento-web-og.html`. Para gerar outra versão, copie o HTML temporariamente para `public/`, abra-o em 1280 × 720 e exporte a captura como JPEG. Os metadados OG e Twitter, em `seo.ts`, apontam para essa imagem.

A capa de /desenvolvimento-web/portfolio é independente da home. Abra scripts/portfolio-og.html no Chrome a 1200 × 630, escala 1, aguarde as fontes e exporte a área visível para public/desenvolvimento-web/portfolio-og.jpg. Atualize a versão da URL em seo.ts ao trocar a imagem.

Os projetos da categoria blogs aparecem na galeria de design editorial. O atalho Blogs leva à divisória #blogs, independentemente do filtro ativo. O Tom CRM aponta para a apresentação pública em tom.aglabs.ia.br. O Orquestra usa a captura docs/img/inicio.png do [repositório público](https://github.com/aglabsrv-sys/orquestra).

## Para adicionar ou atualizar um trabalho

1. Confirme que há uma prévia ou demo que possa ser mostrada publicamente e que o link abre sem login. Se o endereço público não estiver disponível, deixe `url` sem valor; o card continua visível sem um link quebrado.
2. Escolha um nome, uma categoria e uma descrição de formato precisos. Um produto próprio não deve ser apresentado como trabalho de cliente, e uma imagem do catálogo da loja não deve representar sua hero.
3. Capture uma imagem atual da página em desktop, revise visualmente e salve em `public/desenvolvimento-web/images/` com um nome estável. Use WebP quando possível. Atualize `image` em `projects.ts`.
4. Adicione ou edite um único registro em `projects.ts`. O `id` é estável. `homepage: true` coloca o card entre os quatro destaques da página inicial; retire essa marca de outro item quando for trocar um destaque. A página completa lê o mesmo catálogo.
5. Revise o link, a imagem, os filtros e o layout no desktop e no celular. Se o projeto mudar visualmente, atualize a captura; não altere o histórico do produto só para combinar com uma imagem antiga.

Mantenha por volta de 8 a 12 trabalhos diversos na seleção pública. Priorize qualidade visual, funcionamento do link, variedade de área e relevância comercial. O app AG LABS e sua landing page são dois trabalhos distintos e devem ter capturas próprias. Ao entrar um trabalho melhor, substitua um menos representativo ou mova o exemplo para o catálogo de modelos. Os 69 demos listados em `LP-VibeKit-Templates/artifacts/vibekit-landing/src/pages/templates.tsx` têm destino próprio em `https://templates.aglabs.ia.br/`.
