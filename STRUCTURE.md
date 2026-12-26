# Good Eye For: estrutura do projeto

> **Good Eye For**, ex-Repertório (§1). Este documento é a fonte do projeto: o que está aqui vale até ser mudado. Decisões novas entram no registro no fim (§17).

## 0. Em uma frase

**O catálogo visual perfeito.** Só entram obras irretocáveis. Cada uma aparece num print, explicada em duas linhas, com crédito e link para conferir no original.

- Assinatura PT: *Só entra o que é irretocável. O resto volta pra revisão.*
- Assinatura EN: *Only flawless work gets in. Everything else goes back for revisions.*
- Crédito: **catálogo feito por Julio Cesar Prava e Tainá Rodrigues, designers gráficos de longa data.**
- Diferencial: a seleção é rigorosa e o site é divertido. A forma é séria; a voz, não (§11).

---

## 1. Nome

**Good Eye For** (decidido em 2026-12-12; até então o nome provisório era Repertório). O nome é uma frase aberta: o "For" faz parte da marca, e cada categoria a completa.

- "To have a good eye" é o jeito coloquial de dizer, em inglês, que alguém tem olho para a coisa. Das expressões de "olho apurado", é a mais comum: cerca de 375 ocorrências por bilhão de palavras em livros em inglês, contra 0,9 de "refined eye" (Google Ngram, média de 2013 a 2022; a contagem de "good eye" inclui o sentido literal).
- No beisebol, "good eye!" é o grito para quem não rebate a bola ruim. Saber o que deixar passar é a curadoria do site: só entra o que é irretocável.
- Em PT, se diz "o Good Eye For" (o site).
- **O nome completa a frase.** Com uma categoria aberta, o logo do topo vira "Good Eye For …". Exemplos: "Good Eye For Illustration", "Good Eye For Op art" e "Good Eye For Motion". Sem categoria aberta, um cursor azul pisca depois do "For", no lugar onde o complemento é digitado.
  - No catálogo filtrado, a disciplina tem prioridade sobre a estética, e a estética sobre a família.
  - Na ficha de cada obra, o logo usa a disciplina principal.
  - Nos verbetes do glossário, usa a estética.
  - Cada disciplina, família e estética tem dois campos em `src/data/taxonomia.js`. `en` é o nome na versão em inglês do site (ex.: "Illustration & 2D design"). `para` é a forma curta do logo, quando ela é diferente (ex.: "Illustration"). As frases têm no máximo 29 letras, para caber no celular.
- "Repertório" é o termo que o ensino de design no Brasil usa para o acervo de referências; o Good Eye For ajuda a montar o seu. A coleção "Meu repertório" saiu do site em 2026-12-12.
- Também foram considerados:
  - Repertório: o termo da área em PT, mas longo e sem força em inglês.
  - Refined Eye: expressão rara em inglês.
  - Trained Eye.
  - Discerning Eye.
  - Olho Clínico.
  - Mekiki (目利き, "olho de quem julga qualidade", em japonês).
  - Acervo.
  - Swipe File.
  - Cânone.
- Domínio: **goodeyefor.org**, decidido em 2026-12-12 (`site` no `astro.config.mjs`, `public/CNAME`). Publicação pelo GitHub Pages, com o workflow `.github/workflows/publicar.yml` (build do Astro a cada push na `main`).
- Falta verificar homônimos (estúdios, apps e marcas chamados Good Eye ou Good Eye For).
- A pasta é `biblioverse/gef` desde 2026-12-12 (era `repertorio`), e o pacote se chama `goodeyefor`.

---

## 2. Posicionamento

**O que é:** um catálogo com curadoria. Poucas obras por disciplina, todas irretocáveis, cada uma com print, crédito, link e o motivo de estar ali.

**O que não é:**
- um Pinterest, porque não junta tudo;
- um portfólio, porque não hospeda as obras, só um print e o link para o original;
- uma lista de links, porque isso a BiblioVerse já tem.

### Relação com as bibliotecas da BiblioVerse

As bibliotecas do hub já cobrem parte deste território, em formato de lista:

| Biblioteca | Itens | O que interessa aqui |
|---|---|---|
| Design | 1.277 | 116 pessoas, 244 estúdios, 255 blogs e sites, 38 termos |
| Fotografia | 1.065 | 443 fotógrafos (126 brasileiros), 31 livros, 28 redes |
| Arte | 395 | 103 artistas (23 brasileiros), 50 movimentos, 63 técnicas, 14 livros, 12 redes |

**A divisão:** a biblioteca é o índice completo, em texto. O Good Eye For é a seleção final, com imagem e argumento.
- Cada página de disciplina termina com "Lista completa na Biblioteca de Design →" (ou Arte, ou Fotografia).
- As bibliotecas ganham um link de volta.
- Pessoas, Lugares e o glossário podem ser semeados a partir delas com um script (§13). Só entra o que passar pela curadoria (§6).

---

## 3. Os três eixos e como se ligam

```
PROJETOS  ──feito por──▶  PESSOAS
    │                        │
    └──── disciplina · estética ────┐
                                    ▼
                                 LUGARES  (cursos, livros, sites, redes, glossário)
```

- Projeto → quem fez (pessoa ou estúdio) e as estéticas a que pertence
- Pessoa → os projetos dela que estão no catálogo (lista gerada sozinha)
- Lugar → as disciplinas que ensina ou mostra; um livro aponta para o autor, se ele estiver em Pessoas
- Estética → todas as obras do catálogo marcadas com ela (§4.3)

**Duas portas de entrada para o mesmo conteúdo:**
1. **Por eixo:** Projetos, Pessoas, Aprender (até 2026-12-12, Lugares).
2. **Por disciplina:** uma página por disciplina reúne os projetos, as pessoas e os lugares daquele assunto. A página "Branding" mostra as identidades irretocáveis, quem as fez e onde aprender. É a página que as pessoas vão encontrar no Google ("referências de branding").

---

## 4. Taxonomia

### 4.1 As 52 disciplinas (as mesmas para Projetos e Pessoas)

É uma lista só, compartilhada pelos dois eixos. Para a navegação não virar uma parede de botões, as disciplinas ficam agrupadas em 10 famílias. O número de cada uma é fixo e entra no código de catálogo (§5): disciplina nova ganha o próximo número livre, mesmo que entre numa família antiga (é o caso de Storytelling, 26).

**Ordem e números (2026-12-12):** no site, as famílias e as disciplinas seguem uma ordem de leitura, não a numeração: do plano ao tempo, ao objeto, ao espaço, à tela, ao público, aos sistemas e à IA (Gráfico & Tipografia → Marca & Identidade visual → Imagem → Movimento → Objeto & Ofício → Espaço → Digital & Interação → Conteúdo & Social → Sistemas & Futuro → Criação com IA; dentro de cada família, do fundamento ao derivado, por exemplo Branding → Redesign → Voz de marca). A ordem vive em `src/data/taxonomia.js`. Os números não aparecem nas listas, só no código das obras. A definição de uma frase de cada disciplina, que aparece no glossário, fica em `src/data/disciplinas.json` e `src/data/en/disciplinas.json`.

| Nº | Família | Disciplina | Escopo (o que entra) |
|---|---|---|---|
| 01 | **Marca & Identidade visual** | Branding | sistemas de identidade: símbolo, tipografia, cor, aplicações |
| 02 | | Redesign | a mudança de uma marca, produto ou interface, sempre com antes e depois |
| 03 | | Voz de marca | como a marca fala: tom, microcopy, notificações, naming, manifesto, redes. Exemplo-padrão: Duolingo |
| 35 | | Design de logotipo | o logo como obra: símbolo, monograma, palavra desenhada, escudo |
| 04 | **Gráfico & Tipografia** | Design gráfico | peças avulsas e sistemas gráficos (cartaz e sinalização têm disciplina própria desde 2026-12-23) |
| 05 | | Design editorial | livros, revistas, jornais, publicações digitais |
| 32 | | Tipografia | desenho de letras: fontes, famílias tipográficas e letreiros |
| 36 | | Design de cartaz | cartazes de rua, cinema, show e causa |
| 37 | | Design de ícones | pictogramas, famílias de ícones, ícones de aplicativo |
| 38 | | Visualização de dados | gráficos, mapas, infográficos e telas de dados |
| 06 | **Objeto & Ofício** | Design de produto | objetos, eletrônicos, utensílios |
| 33 | | Design de móveis | cadeiras, mesas, estantes, da peça de série à edição limitada |
| 07 | | Design de embalagem | embalagens, rótulos, unboxing |
| 08 | | Artesanato | ofício feito à mão: cerâmica, tecelagem e bordado à mão, marcenaria, encadernação |
| 27 | | Design têxtil | tecidos e estampas: padronagem, tecelagem e malharia industrial, coleções de tecido |
| 28 | | Design de superfície | padrões aplicados a qualquer superfície: papel de parede, azulejo, louça, papelaria, revestimentos |
| 29 | | Design de moda | coleções, roupas, calçados e acessórios |
| 43 | | Design de brinquedos | brinquedos e jogos de mesa |
| 44 | | Design de joias | joias e bijuterias |
| 45 | | Design automotivo | carros, motos e outros veículos a motor (bicicleta fica em Design de produto) |
| 46 | **Espaço** | Arquitetura | edifícios e cidades |
| 47 | | Design de interiores | ambientes por dentro |
| 48 | | Paisagismo | jardins, praças e parques |
| 49 | | Design de exposições | expografia: percurso, suportes, luz e textos de uma mostra |
| 50 | | Cenografia e figurino | cenários, figurinos, objetos de cena e vitrines |
| 51 | | Sinalização | placas, mapas, letreiros e grafismos no ambiente |
| 09 | **Digital & Interação** | UI/UX & Web design | sites, apps e produtos digitais |
| 10 | | Design digital | ⚠ definir. Proposta: peças para tela que não são interface (campanhas, key visuals, arte generativa) |
| 11 | | Interatividade | ⚠ definir. Proposta: instalações, experiências interativas, WebGL (realidade aumentada e virtual é a 52) |
| 12 | | Design de jogos | direção de arte, interface de jogo, jogos inteiros |
| 52 | | Realidade aumentada e virtual | camadas digitais no mundo real e mundos virtuais |
| 13 | **Imagem** | Ilustração e design 2D | ilustração, lettering, pintura digital, personagens 2D |
| 14 | | Ilustração e design 3D | modelagem, render, personagens e cenas 3D |
| 34 | | Design de mascotes | personagens que falam por uma marca, um evento ou um time |
| 15 | | Fotografia | séries, ensaios e campanhas fotográficas |
| 39 | | Direção de arte | a aparência do conjunto: luz, cenário, elenco, cor, tipografia |
| 40 | | Belas artes | pintura, desenho, escultura, gravura, instalação |
| 41 | | Arte urbana | murais, grafite, estêncil, lambe-lambe, intervenções |
| 16 | **Movimento** | Vídeo | filmes publicitários, videoclipes, curtas: direção e fotografia |
| 17 | | Motion graphics | marcas em movimento, vinhetas, aberturas, tipografia animada |
| 18 | | Efeitos especiais | VFX, composição, CGI em cinema e publicidade |
| 42 | | Animação | desenho animado, stop motion, animação 3D e de personagem |
| 19 | **Conteúdo & Social** | Social media design | sistemas visuais para redes, campanhas, templates |
| 20 | | Criação de conteúdo | séries, canais e perfis que são referência de formato |
| 26 | | Storytelling | ⚠ definir. Proposta: a narrativa como obra: campanhas, manifestos, cases e séries cuja força está em como a história é contada |
| 31 | | Publicidade | campanhas que vendem um produto, uma causa ou uma ideia: cartaz, anúncio, outdoor e filme |
| 21 | **Sistemas & Futuro** | Design de serviço | jornadas, atendimento, serviços públicos |
| 30 | | Design inclusivo | produtos, serviços e telas que pessoas com deficiência usam como todo mundo: acessibilidade como projeto, não como remendo |
| 22 | | Design de impacto social | projetos que resolvem problemas sociais ou ambientais |
| 23 | | Design futuro | ⚠ definir. Proposta: design especulativo, conceitos, ficção de design |
| 24 | **Criação com IA** | Sintografia | ⚠ definir. Proposta: imagens feitas com IA generativa em que direção, edição e curadoria são autorais |
| 25 | | Vibe coding | ⚠ definir. Proposta: sites, apps e ferramentas feitos descrevendo o que se quer para uma IA, julgados pelo resultado como design |

**Ajustes propostos:**
- "ux/ux & webdesign" virou **UI/UX & Web design**.
- **Redesign** fica na lista, mas funciona como coleção transversal. O projeto continua na disciplina principal dele (por exemplo, Branding), ganha a marca "redesign" e um segundo print, o "antes". Na página Redesign, todos aparecem num comparador antes/depois. **Todo rebranding leva a disciplina Redesign** (regra do Julio, 2026-12-19): redesign vale para qualquer tipo de redesenho, de logo, marca, embalagem ou site. Marca nova, sem uma anterior, fica só em Branding. Como a página mostra o comparador, a disciplina só entra junto com o print do "antes".
- **Website não entra em Branding** (regra do Julio, 2026-12-22): obra que é um site, ou cuja imagem é a tela do próprio site, fica em UI/UX & Web design e nas outras disciplinas dela. Branding é só para marca: logo, símbolo, identidade e aplicações.
- **Voz de marca** é a única disciplina cuja obra é texto. O print mostra a voz em uso: notificações, posts, telas do app, embalagem com texto. Ela conversa com Social media (19). E é a disciplina que cobra a voz do próprio site (§11).
- **Sintografia** e **Vibe coding** formam a família Criação com IA. A régua é a mesma de todo o catálogo: só entra o irretocável, com crédito de quem dirigiu. Storytelling entra em Conteúdo & Social.
- As marcadas com ⚠ se sobrepõem a outras (Design digital × UI/UX × Interatividade; Design futuro × Impacto social; Storytelling × Vídeo × Criação de conteúdo; Sintografia × Ilustração 2D/3D; Vibe coding × UI/UX). Sem um escopo de uma linha para cada, a curadoria fica inconsistente. As propostas acima são só um ponto de partida.

### 4.2 Aprender (ex-Lugares): 7 tipos em 4 grupos

| Grupo | Tipos |
|---|---|
| **Estudar** | Cursos · Livros de design · Livros de arte |
| **Descobrir** | Sites de design · Sites de arte |
| **Conectar** | Redes sociais para criativos |
| **Entender** | Glossário (§4.4) |

Candidatos para depois do lançamento: podcasts, newsletters, museus e acervos, eventos e festivais. Ferramentas e premiações ficam de fora porque a Biblioteca de Design (299 ferramentas) e a Biblioteca de Premiações já cobrem. O Good Eye For só linka para elas.

### 4.3 Estéticas (etiquetas dos projetos)

Cada projeto leva de **1 a 3 estéticas**, a principal primeiro. As pessoas herdam as estéticas recorrentes dos projetos delas (cálculo automático). Cada estética tem um verbete no glossário, e o verbete mostra sozinho todas as obras do catálogo que a usam.

São 182 estéticas em 11 grupos, todas com verbete checado em fontes (dezembro de 2026). Estética nova só entra com verbete pronto.

**1. Antes de 1900:** Arte rupestre · Arte egípcia · Arte grega clássica · Arte romana · Arte bizantina · Arte islâmica · Gótico · Iluminura · Renascimento · Barroco · Rococó · Neoclassicismo · Romantismo · Realismo · Pré-Rafaelita · Ukiyo-e · Impressionismo · Pontilhismo · Vitoriano · Arts & Crafts

**2. Vanguardas e modernismo (1890–1945):** Art Nouveau · Simbolismo · Fauvismo · Expressionismo · Cubismo · Futurismo · Dadaísmo · Surrealismo · Construtivismo · Suprematismo · De Stijl · Bauhaus · Art Déco · Streamline Moderne · Abstracionismo · Modernismo brasileiro · Muralismo · Rubber hose · Pin-up

**3. Pós-guerra (1945–1979):** Estilo Internacional Suíço · Mid-century modern · Design escandinavo · Concretismo · Neoconcretismo · Expressionismo abstrato · Googie / Era atômica · Space age · Pop art · Op art · Arte cinética · Psicodelia · Tropicália · Minimalismo · Hard-edge · Fluxus · Arte conceitual · Hiper-realismo

**4. Pós-modernos e subculturas (1980–1999):** Pós-modernismo · Memphis · New Wave · Punk / Zine · Grunge · Desconstrutivismo tipográfico · Rave / Acid · Grafite e hip-hop · Neoexpressionismo · Cyberpunk · Afrofuturismo · Steampunk · Superflat

**5. Internet e nostalgia digital (2000 →):** Y2K · Frutiger Aero · Web 1.0 · Vaporwave · Synthwave / Outrun · Acid graphics · Cottagecore · Dark academia · Whimsigoth · Kawaii · Lo-fi · Solarpunk

**6. Interfaces:** Skeuomorfismo · Flat design · Metro Design · Material Design · Neumorfismo · Glassmorfismo · Liquid Glass · Claymorfismo · Neobrutalismo · Bento grid · Gradiente aurora / mesh · Terminal retrô

**7. Ilustração e traço:** Sketch / esboço · Doodle · Line art · Monoline · Ligne claire · Cartoon clássico · Estilo Disney · Estilo Pixar · Quadrinhos · Mangá / anime · Chibi · Ilustração flat · Corporate Memphis · Isométrico · Naïf · Ilustração botânica e científica · Cordel / xilogravura popular · Tatuagem tradicional · Concept art · Pintura digital · Quadrinho underground

**8. Textura e técnica (quando a técnica vira estética):** Risografia · Serigrafia · Estêncil · Linogravura · Letterpress · Retícula / halftone · Duotone · Xerox · Colagem · Técnica mista · Overpainting · Papercraft · Mosaico · Vitral · Aquarela · Guache · Grão de filme · Glitch · Dithering · Arte generativa · ASCII art · Pixel art · Vetorial · Vexel · Low poly · Voxel · Cel shading · Holográfico / iridescente · Cromado · Massinha / claymation · Stop motion · Gradiente granulado

**9. Atitude e tom:** Maximalismo · Rústico · Artesanal / handmade · Wabi-sabi · Vintage / retrô · Brutalismo · Anti-design / New ugly · Blanding · Luxo editorial · Orgânico · Futurista · Retrofuturismo · Brega / kitsch · Vernacular popular brasileiro (letreiros pintados à mão) · Tropical · Neon noturno · Corporativo · Lúdico

**10. Fotografia:** Analógico · Flash direto · Cinematográfico · Alto contraste · Preto e branco · Dupla exposição · Pastel / dreamy · Documental · Boudoir · Portrait · Still life

**11. Povos originários:** Arte aborígene · Arte maori · Arte inca · Arte maia · Arte indígena brasileira

Regras deste grupo: são povos vivos, com muitos estilos dentro de cada nome. O verbete diz isso, não explica o que é sagrado ou secreto e não faz piada com a cultura (a piada é com a vida do designer). A obra credita quem fez e o povo; sem nome registrado, o crédito é coletivo ("Escribas maias").

Fontes para semear: os 50 movimentos e as 63 técnicas da Biblioteca de Arte e os 38 termos da Biblioteca de Design.

### 4.4 Glossário (em Aprender → Entender)

O glossário reúne **as estéticas, os termos do ofício e as 52 disciplinas**, nessa ordem, com atalhos para as três partes no alto da página. É rápido e direto: uma frase que explica e, nas estéticas e nos termos, uma piada.

**Prévia no hover (2026-12-23):** ao passar o mouse, ou ao chegar pelo teclado, em uma estética ou disciplina que já tem obra, aparece a imagem de um projeto, com título, autoria e ano. A caixa é `src/components/Previa.astro` e a escolha da obra fica em `src/lib/previa.js`. No toque nada muda, e item sem obra segue sem prévia.

**Formato do verbete:**
1. Nome + época, numa linha
2. Definição: uma frase
3. Como reconhecer: até 3 sinais
4. A piada: uma linha (§11)
5. Obras do catálogo com essa estética (automático)
6. Veja também

**Três verbetes de amostra, para fixar o tom** (os fatos ainda passam por checagem):

> **Rubber hose** · anos 1920–1930
> Estilo da animação americana do início do cinema sonoro: braços e pernas como mangueiras de borracha, sem cotovelo nem joelho.
> *Reconhece por:* membros sem articulação · luvas brancas · olhos "de torta"
> *Cotovelo? Nunca ouvi falar.*
> Voltou com força em Cuphead (2017).

> **Skeuomorfismo** · auge de 2007 a 2013
> Interface que imita o objeto real: a agenda de couro costurado, a estante de madeira dos livros. No iPhone, saiu de cena em 2013, quando o iOS 7 trocou tudo pelo flat.
> *Reconhece por:* texturas de materiais · sombras e brilhos de objeto · botões que parecem apertáveis
> *O couro era falso; a saudade é verdadeira.*

> **Op art** · anos 1960
> Arte óptica: padrões geométricos que fazem a imagem vibrar, ondular ou girar sem sair do lugar. Nomes centrais: Bridget Riley e Victor Vasarely.
> *Reconhece por:* preto e branco em alto contraste · repetição geométrica · sensação de movimento
> *Se a tela parece mexer, não é o seu monitor.*

Um verbete sem obra no catálogo mostra: *"Ainda nenhuma obra irretocável nesta estética. Aceitamos indicações (e argumentos)."*

**Página de disciplina** (na mesma pasta dos verbetes): nome, área, número de obras, a definição de uma frase, as outras disciplinas da área, as obras do catálogo (com link para a lista filtrada) e as estéticas que aparecem nessas obras, da mais frequente para a menos. Não há sinais nem piada: só entra o que os dados já sustentam. O build recusa um endereço de disciplina igual ao de uma estética ou de um termo.

**Termos** (desde 2026-12-19): o vocabulário do ofício, 73 verbetes em 7 grupos: Página e layout · Tipografia e texto · Redação e edição · Fechamento de arquivo · Impressão e acabamento · Técnicas artísticas · Gêneros de ilustração. A divisão é simples: **se é um estilo que se reconhece numa obra, é estética; se é uma parte, um processo ou um ofício, é termo.** O que já é estética ou disciplina não vira termo de novo: o grupo aponta para ela na linha "Também são daqui" (`tambem`, em `gruposTermos`, `src/data/taxonomia.js`).

Cada termo tem página própria, na mesma pasta: grupo, nome, o nome no outro idioma (os programas estão em inglês), a definição de uma frase, uma nota prática, a piada, três ligações (termos, estéticas ou disciplinas), o resto do grupo e as fontes com o mês da checagem. Não há obras. Os textos ficam em `src/data/termos.json` e `src/data/en/termos.json`.

**Figuras dos termos** (`src/lib/figuras.js`): 44 termos têm um desenho em SVG, só onde ver explica melhor que ler. Todas usam a mesma prancheta (400 × 300), o papel claro, o texto em barras cinza e o azul da seleção, que marca sempre o assunto do verbete (nos processos de impressão, o azul é a tinta). Os rótulos mudam com o idioma. A única exceção de cor é CMYK, RGB e Pantone, em que a cor é o assunto.

Quando os manuais discordam (viúva e órfã, forca, olho, boneco, medianiz), o verbete dá o uso mais comum e diz que há outro.

### 4.5 Selos (marcas transversais)

| Selo | Quando |
|---|---|
| Clássico | 10 anos ou mais e ainda citado |
| Atual | últimos 3 anos |
| Premiado | com link para o prêmio |
| Brasil | autoria brasileira; vira filtro, um diferencial para o público em português |
| Autoral | projeto pessoal, sem cliente (entra se for irretocável) |
| Gratuito | só Aprender |
| Em português | só Aprender: curso ou livro com versão em PT |

---

## 5. Ficha de cada item

Projetos e Pessoas não mostram número (desde 2026-12-12). A etiqueta azul da seleção, onde ficava o código de catálogo, mostra um nome de arquivo: `monument_valley_for_review` (o slug com sublinhados + `_for_review`). Livros, sites e redes de Aprender também não levam número (desde 2026-12-12). O endereço estável é o slug.

**Obrigatórios** (o build falha sem eles): print, texto alternativo, link, crédito, disciplina principal, pelo menos 1 estética, "por quê" nos dois idiomas, aprovação de Julio e de Tainá.

### Projeto
*Exemplo de formato; os dados reais passam por checagem na curadoria.*

```jsonc
{
  "slug": "mastercard-2016",
  "codigo": "01.014",
  "titulo": { "pt": "Identidade Mastercard", "en": "Mastercard identity" },
  "autoria": ["pentagram"],              // slugs de Pessoas; texto livre se quem fez não estiver na base
  "cliente": "Mastercard",
  "ano": 2016,
  "pais": "US",
  "disciplinas": ["branding", "redesign"], // a primeira é a principal
  "esteticas": ["minimalismo", "estilo-internacional-suico"], // 1 a 3, a principal primeiro
  "selos": [],
  "link": "https://…",                   // de preferência a página de quem fez
  "print": "mastercard-2016.png",
  "print_antes": "mastercard-2016-antes.png", // só em redesign
  "decada": true,                         // opcional: `ano` é o começo da década e o site mostra "anos 1960"
  "epoca": "c. 790",                      // opcional, nos dois idiomas: data aproximada de obra antiga; é o que o site mostra, e `ano` só dá a posição na lista
  "origemPrint": "https://…",            // opcional: de onde veio a imagem, quando não é print do link; a legenda usa o domínio dela
  "foto": { "autor": "Jacob Rus", "licenca": "CC BY-SA 2.0", "recortada": true }, // opcional: a imagem é fotografia de outra pessoa; a legenda credita e leva à licença e à página da foto
  "alt": { "pt": "…", "en": "…" },
  "foco": "50% 40%",                     // ponto focal do recorte nas grades
  "porque": { "pt": "…", "en": "…" },     // duas frases, preciso; a piada não mora aqui
  "fontes": ["https://…"],
  "aprovado_por": ["julio", "taina"],    // publica só com as duas aprovações
  "verificado_em": "2026-12-12",
  "status": "rascunho"                   // rascunho | revisar | publicado
  // gerados no build, não editar: cor dominante, placeholder borrado, tamanhos da imagem
}
```

### Pessoa (ou estúdio)
```jsonc
{
  "slug": "pentagram",
  "codigo": "P-012",
  "tipo": "estudio",                     // pessoa | estudio | coletivo
  "nome": "Pentagram",
  "pais": "GB",
  "disciplinas": ["branding", "design-grafico"],
  "porque": { "pt": "…", "en": "…" },
  "link": "https://…",
  "redes": { "instagram": "…", "behance": "…" },
  "print": "pentagram.png",              // print do portfólio ou de uma obra; foto de pessoa só com licença
  "aprovado_por": ["julio", "taina"]
  // projetos e estéticas recorrentes: gerados a partir de "autoria" nos projetos
}
```

### Lugar
```jsonc
{
  "slug": "grid-systems",
  "codigo": "L-003",
  "tipo": "livro-design",   // curso | livro-design | livro-arte | site-design | site-arte | rede
  "titulo": "Grid Systems in Graphic Design",
  "autoria": "Josef Müller-Brockmann",
  "ano": 1981,
  "disciplinas": ["design-grafico", "design-editorial"],
  "idiomas": ["en"],
  "em_portugues": null,     // verificar
  "preco": "pago",          // gratuito | pago | freemium
  "nivel": null,            // só cursos: iniciante | intermediario | avancado
  "formato": "livro",       // online | presencial | livro | ebook | plataforma
  "link": "https://…",
  "print": "grid-systems.jpg", // capa do livro ou print do site
  "porque": { "pt": "…", "en": "…" },
  "aprovado_por": ["julio", "taina"]
}
```

### Verbete do glossário
```jsonc
{
  "slug": "rubber-hose",
  "tipo": "estetica",       // estetica | disciplina | termo
  "grupo": "vanguardas-e-modernismo",
  "nome": { "pt": "Rubber hose", "en": "Rubber hose" },
  "epoca": { "pt": "anos 1920–1930", "en": "1920s–1930s" },
  "definicao": { "pt": "…", "en": "…" },   // uma frase
  "sinais": { "pt": ["…", "…", "…"], "en": ["…", "…", "…"] },
  "piada": { "pt": "…", "en": "…" },       // escrita em cada idioma, não traduzida
  "veja_tambem": ["cartoon-classico", "vintage-retro"],
  "fontes": ["https://…"]
}
```

No protótipo (só PT), o verbete fica em `src/data/verbetes.json` e o esquema em `src/lib/dados.js`: `slug`, `epoca`, `definicao` (uma frase), `sinais` (três, visuais), `nota` (fatos checados: nomes centrais, obra-marco, data), `piada`, `veja_tambem` (três estéticas), `fontes` (páginas abertas e lidas) e `verificado_em`. A página mostra as fontes pelo nome do site, sem autor, e o mês da checagem.

**Regras de escrita:**
- Todo nome, data e obra da época e da nota está numa das fontes; o que não deu para confirmar fica de fora.
- A piada ri da vida de quem cria (cliente, prazo, briefing, revisão), nunca das obras, dos artistas ou das culturas. Em tradições culturais e populares (cordel, arte islâmica, vernacular, brega), o respeito vem antes da graça.
- Nenhuma fórmula de piada se repete entre verbetes.

---

## 6. Curadoria: só o irretocável

**Pergunta-teste:** *um designer exigente mudaria alguma coisa aqui?* Se sim, não entra.

**Obrigatório: execução irretocável.**

Vetos automáticos:
- erro de kerning, de ortografia ou de alinhamento;
- sistema inconsistente entre as peças;
- mockup genérico no lugar da peça real;
- imagem de baixa qualidade;
- autoria que não dá para confirmar. Exceção (2026-12-23): marca pedida pelo Julio cuja autoria nenhuma fonte registra entra com o crédito "Autoria não identificada" / "Designer not identified", e o texto diz que não há registro.

**Além disso, pelo menos um destes critérios** (declarado na ficha):
1. **Reconhecimento:** prêmio de peso na área, verificável e com link
2. **Influência:** mudou a prática; é citado, ensinado ou imitado
3. **Momento:** define o que está sendo feito agora

**Dupla curadoria:** cada item entra só com o sim de Julio e de Tainá (`aprovado_por`). O build não publica item com uma aprovação só.

**Sem cota:** uma disciplina com 4 obras perfeitas vale mais que uma com 8 boas.

**Equilíbrio:** em cada disciplina, misturar clássicos e atuais, países (não só Estados Unidos e Europa) e autorias diversas. Obras brasileiras entram sempre que houver uma à altura; o critério continua sendo qualidade, não cota.

**Prêmios de referência**, para checar e linkar: D&AD, Cannes Lions, ADC, TDC (tipografia), Red Dot e iF (produto e embalagem), Pentawards (embalagem), Awwwards e FWA (web), Webby, Annecy (animação), VES Awards (efeitos), BAFTA Games e IGF (jogos), World Press Photo e Sony World Photography Awards (fotografia), Bienal ADG e Prêmio Design do Museu da Casa Brasileira (Brasil). Linkar para a Biblioteca de Premiações quando o prêmio estiver lá.

**Regras da casa:**
- toda afirmação do "por quê" (prêmio, ano, autoria) é checada na fonte e registrada em `fontes` + `verificado_em`;
- autoria é de quem fez (pessoa ou estúdio); cliente fica separado;
- nenhuma menção a IA;
- em português, sempre "a BiblioVerse";
- os nomes de Julio e de Tainá aparecem na curadoria (Sobre, rodapé e JSON-LD). É decisão deste projeto (2026-12-12); a regra de não pôr nome vale para as bibliotecas do hub, não para este catálogo.

**Volume no lançamento (meta, não cota):**
- Projetos: até 8 por disciplina, cerca de 180
- Pessoas e estúdios: até 4 por disciplina, cerca de 90
- Aprender: cerca de 10 por tipo, cerca de 60
- Glossário: as estéticas que tiverem pelo menos uma obra, mais as 29 disciplinas

---

## 7. Prints

### 7.1 Direitos

Um print continua sendo reprodução de uma obra protegida, mesmo pequeno. O que sustenta o uso é a citação para estudo e crítica, com crédito e fonte:
- no Brasil, art. 46, III, da Lei 9.610/98;
- na Austrália, *fair dealing for criticism or review*;
- nos Estados Unidos, onde o GitHub hospeda, *fair use*.

Por isso o "por quê" é obrigatório: é ele que transforma o print em citação comentada, e não numa galeria. Sites como Fonts In Use, Siteinspire e Godly funcionam nesse modelo. *Isto não é parecer jurídico.*

**Regras:**
- crédito visível em todo print;
- link para a fonte original;
- tamanho máximo de 1600 px no lado maior;
- sem botão de download nem zoom em alta;
- página "Você é o autor?" para pedir remoção ou correção, atendida rápido;
- imagens de press kit quando houver;
- pessoas representadas pela obra, não por foto (direito de imagem), salvo foto oficial licenciada.

### 7.2 Formato e fluxo

- O original fica guardado em alta. O build gera AVIF + WebP em 3 larguras (480, 960, 1600).
- **Proporção:** a prancheta da home usa a proporção original. As grades usam recorte 4:3 com ponto focal (`foco`), para a listagem ficar calma.
- **Cor dominante + placeholder borrado** saem no build. O card aparece na cor da obra antes de a imagem carregar, e a mesma cor alimenta a seleção (§10).
- **Captura automática** para obras na web: `tools/capturar.mjs <slug> <url>` (Playwright, 1600×1000, espera as fontes e esconde banners de cookies quando possível). O resto (Behance, livros, embalagens) é print manual, salvo com o nome do slug.
- **Verificador de links mensal:** marca os itens com link quebrado.

---

## 8. Mapa do site

| Página | Endereço |
|---|---|
| Home | `/` |
| Projetos | `/projects/` |
| Ficha de projeto | `/projects/<slug>/` |
| Pessoas | `/people/` |
| Ranking | `/people/ranking/` |
| Aprender | `/learn/` |
| Livros de design | `/learn/design-books/` |
| Livros de arte | `/learn/art-books/` |
| Redes | `/learn/networks/` |
| Glossário | `/learn/glossary/` |
| Verbete | `/learn/glossary/<slug-en>/` |
| Termo (73) | `/learn/glossary/<slug-en>/` |
| Disciplina (34) | `/learn/glossary/<slug-en>/` |
| Blog | `/blog/` |
| Post do blog | `/blog/<slug-en>/` |
| Sobre (quem faz, critérios, imagens, remoção, sugestões) | `/about/` |
| Política de privacidade | `/privacy/` |

- Os livros têm uma página por estante (design e arte, desde 2026-12-12), em ordem de ano, do mais novo ao mais antigo (2026-12-23; vale o ano da primeira edição); cada livro abre o link direto, com o "por quê" no próprio card. As redes sociais também têm uma página só, em três grupos (portfólio e comunidade, fotografia, vídeo). Os outros tipos de Aprender (cursos, sites) seguem sem página no lançamento.
- O glossário tem página por verbete, porque é o que as pessoas buscam ("o que é rubber hose").
- **Um endereço por página, nos dois idiomas** (2026-12-26). A página é escrita em inglês, que é o que os buscadores leem, e leva dentro dela o português, guardado num `<template>`. Quem lê em português vê a troca feita pelo navegador antes de a página aparecer.
  - **Que idioma abre:** o do link (`?lang=pt` ou `?lang=en`), senão o último escolhido no botão EN/PT, senão o do navegador. O botão guarda a escolha e recarrega a página, com os mesmos filtros.
  - **Onde está:** `src/layouts/Base.astro` recebe cada view duas vezes, primeiro em inglês (`Pagina.astro`, a página inteira com o script da troca) e depois em português (`Traducao.astro`, o `<template>`). O topo e o rodapé são os mesmos: a tradução vai em `data-pt` e `data-pt-rotulo`.
  - **Sem espera:** em português, o topo aparece traduzido assim que chega, e o miolo em inglês não é desenhado (`.traduzindo`, em `global.css`).
  - **Scripts:** valem os do inglês. A troca descarta as cópias que o Astro repete no `<template>`.
  - **O que se perde:** o português não aparece no Google, e a prévia de um link compartilhado sai em inglês (menos a de `/pt/`).
- Os endereços saem do nome em inglês: o verbete (`/learn/glossary/cave-art/`) e a ficha de projeto, que usa o `slug` de `src/data/en/projetos.json` quando o slug em português não serve (`/projects/catch-me-if-you-can/`). Os filtros na URL seguem a mesma regra (`?d=graphic-design`); o slug em português (`?d=design-grafico`) também é aceito.
- **Endereços antigos** (`/pt/…`, `/places/…`, `/learn/books/`): não têm página. O GitHub Pages entrega o `404.html`, e o script dele (`src/views/NaoEncontrada.astro`, com a lista de `src/i18n/antigos.js`) leva ao endereço novo; quem vem de `/pt/` chega em português. Só `/pt/` tem uma página pequena, para a prévia do link sair em português.
- As rotas são arquivos curtos em `src/pages/`. Cada um chama a mesma view, em `src/views/`, com `lang="en"` e depois com `lang="pt"`.
- **A lista da busca** fica em `/busca/en.json` e `/busca/pt.json` (`src/pages/busca/[lang].json.js`) e só é baixada quando alguém vai buscar.
- Total: 835 páginas. O HTML soma cerca de 45 MB, e o site inteiro, cerca de 140 MB.
- **A home é sinalização** (lição do How To Make Friends): prancheta, três portas, as famílias, a seleção do mês. Sem blocos longos de texto.

---

## 9. Funcionalidades

**No lançamento**
- Prancheta infinita na home (§10)
- Listagens com filtros por família, disciplina, estética, selo, década e país. Os filtros ficam no endereço, então qualquer recorte vira link. Em Projetos, a partir de telas médias, as 52 disciplinas ficam sempre à vista, em lista por área, como na página inicial; no celular, a área aberta mostra as suas disciplinas.
- Ficha de projeto em formato de etiqueta de museu, com obras relacionadas (mesma autoria, mesma estética)
- Pessoas filtráveis pelas mesmas áreas do catálogo: as 10 famílias, as 52 disciplinas e as estéticas. Os filtros são os mesmos componentes de Projetos (`src/islands/filtros.jsx`), também guardados no endereço, e o logo completa a frase do mesmo jeito.
  - **Ranking** (desde 2026-12-23): página dentro de Pessoas, com atalho no alto da lista. Conta quantas obras do catálogo cada estúdio e cada designer assina, a partir da autoria das fichas (`ranking()`, em `src/lib/dados.js`), e se refaz a cada build. Só entra quem tem duas obras ou mais; empate divide a posição. Filiais e nomes antigos de uma mesma agência se juntam em `escritorios`, no `src/data/autoria.json`. Ficam fora "Autoria não identificada" e as equipes internas. A página diz que a conta mede presença, não talento.
  - Não há página por pessoa (decisão de 2026-12-12). A lista sai da autoria das obras e só tem gente: marcas, estúdios, empresas, órgãos e equipes internas ficam fora (`src/data/autoria.json`, que também desfaz duplas como Kuntzel + Deygas em duas pessoas). Cada nome herda as disciplinas e as estéticas das obras que assina e ganha um código interno `P-001`, em ordem alfabética, que não aparece na página.
  - A página é separada por área, na ordem do site. Quem tem obra em mais de uma área aparece em cada uma, com as obras daquela área.
  - Cada pessoa tem uma fileira de ícones com os links que existem: Wikipedia (no idioma da página quando houver), site, Behance, Dribbble, Flickr, 500px, DeviantArt, ArtStation, Instagram, Vimeo, GitHub. Os links ficam em `src/data/pessoas.json`; os ícones das marcas vêm do Simple Icons (CC0) e o do site é um globo. Só entra link conferido.
  - Passar o mouse num nome mostra o print de uma obra dele, como no modo lista do catálogo.
- Página Sobre (`/sobre/`): o projeto, o nome, a régua da curadoria, quem faz, os prints e o contato. Em "Quem faz", as cabeças em 3D de Tainá Rodrigues (à esquerda) e de Julio Cesar Prava (à direita), nas caixas de seleção da marca (`src/criadores/`), com o nome e o endereço do Behance embaixo. Elas acompanham o mouse bem de leve (até 5 graus), sem outra animação no hover. O balão amarelo ("Dá pra aumentar as cabeças?") é um botão: aumenta, aumenta mais e volta para a primeira versão. Ligada no menu do topo (quinto item, com o olho) e no rodapé. Tem JSON-LD `AboutPage` com os dois como autores. O contato é pelo Instagram, @goodeyefor (endereço em `src/data/autores.js`).
- Glossário com busca e filtro por grupo
- Busca ⌘K sobre projetos, pessoas, lugares e verbetes (índice gerado no build, sem servidor)
  - Todas as estéticas entram na busca, procuradas pelo nome em português e em inglês. Toda estética leva ao seu verbete; sem termo, a busca sugere as que já têm obras.
  - Os termos do ofício também entram, com o nome nos dois idiomas ("widow" acha Viúva).
  - Quem chega ao glossário por um #estética (pela busca ou pela ficha) encontra o item no meio da tela, dentro da caixa de seleção azul.
- Antes/depois em Redesign
- **Me surpreenda:** na mesa da home, leva até uma obra sorteada e a seleciona, sem repetir a anterior; em Projetos, abre uma obra aleatória
- **Modo cliente** (segredo, §11)
- EN + PT no mesmo endereço (§8)

**Depois**
- Coleções editoriais ("Identidades que mudaram o jogo", "Embalagens brasileiras")
- Linha do tempo: a prancheta ordenada por ano
- Formulário de sugestão
- Série nas redes: uma obra irretocável por dia, com o print, o "por quê" e a piada da estética

---

## 10. Identidade visual

### Conceito: a mesa de trabalho

O site se comporta como a ferramenta que todo designer abre de manhã:
- a home é uma **prancheta infinita**: arrasta, dá zoom e tem minimapa;
- cada obra é um **frame**;
- passar o mouse **seleciona**: contorno, quatro alças e uma etiqueta com o nome de arquivo da obra (`monument_valley_for_review`);
- a busca é uma **paleta de comandos** (⌘K);
- os filtros funcionam como **camadas**;
- o humor entra como **comentários do cliente**: alfinetes amarelos espalhados pela prancheta ("dá pra deixar mais realista?", "o gato tá bravo comigo?"), um por obra da mesa. O botão "Comentários do cliente" abre todos os balões de uma vez, e "Resolver todos" limpa a mesa.

A caixa de seleção é a assinatura da marca: aparece no logotipo, no hover, no foco de teclado e no favicon. Quem já usou Figma, Illustrator ou Photoshop reconhece na hora, e ela não copia nenhum deles.

### A interface é neutra; a cor vem das obras

Fundo e texto em neutros. Dois acentos, cada um com uma função só:
- **azul de seleção**, para ação e foco;
- **amarelo post-it**, só para humor (comentários do cliente, piadas, segredos).

Quando uma obra é selecionada, o fundo da página tinge de leve com a cor dominante dela: a sala muda de luz conforme a obra que você olha.

A "sala escura" é o padrão (decidido no protótipo, seguindo as referências): as obras brilham sobre fundo escuro, e os prints ficam em cinza até serem selecionados.

| Papel | Cor (no protótipo) | Uso |
|---|---|---|
| Breu | `#121212` | fundo |
| Prancheta | `#1A1A19` | fundo da prancheta, com grade de pontos `#333331` |
| Superfície | `#1F1F1E` | botões, paleta ⌘K |
| Linha | `#2C2C2A` | divisórias |
| Grafite | `#8E8B84` | metadados |
| Papel | `#F0EEE8` | texto |
| Seleção | `#1F7AE0` | contorno, alças, links, foco |
| Post-it | `#FFD84D` | comentários e piadas |

**Referências enviadas:** Kern Studio (template-kern-studio.bolt.host): fundo escuro, tipografia expandida enorme em caixa alta, lista tipográfica de trabalhos com print seguindo o cursor, manifesto que acende com a rolagem. v0 "interactive portfolio gallery": cards que se expandem na horizontal, os outros em cinza, o ativo em cor. As duas viraram a lista de disciplinas, a visualização em lista e as "portas" da home.

### Tipografia

Decidido: **Zalando Sans Expanded em caixa alta** para títulos e nomes de obras (pedido do Julio), **Zalando Sans** para texto e **Geist Mono** para códigos, anos e etiquetas. As três vêm do Google Fonts.

### Logotipo (ponto de partida)

O nome "Good Eye For" selecionado: a caixa de seleção com as quatro alças envolve o nome. Na entrada do site, a caixa é traçada em volta dele com a pen tool: a caneta marca um canto por vez, e em cada um clica e arrasta. As alças de bézier aparecem, o lado curva, e a alça recolhe com mola até o lado ficar reto. No último canto aparece o "o" de fechar caminho, os pontos viram as quatro alças da caixa e entra a etiqueta azul `logo_gef_final.eps`. O relógio do traçado (script em `views/Inicio.astro`) é a animação CSS do retângulo final. Com movimento reduzido, a caixa já aparece pronta. Depois do "FOR", um cursor de texto azul pisca, à espera da categoria.

Com uma categoria aberta, o logo do topo completa a frase: "Good Eye For **Illustration**", com o complemento digitado em azul de seleção. A partir de 1280 px ele fica na mesma linha. Abaixo disso, desce para uma segunda linha menor, para caber ao lado do menu. O código está em `src/islands/logo.js`, no Base.astro (prop `para`) e no catálogo.

O favicon é a caixa com quatro alças em volta de um olho geométrico: uma lente de dois arcos, a mesma do ícone de Pessoas, com a pupila vazada. A mesma marca abre o topo do site, antes do "GOOD EYE FOR" (`src/components/Marca.astro`, 26 px), e no hover o olho aperta a vista, como o ícone do Sobre. O desenho do olho está em `olhoMarca`, em `src/data/icones.js`.

### Ícones das seções

Um ícone para cada seção, na linha das marcas modernistas (referência: logobook.com). A regra da família: duas formas primitivas se sobrepõem e, onde se cruzam, a cor inverte (`fill-rule: evenodd`). Dessa inversão sai a segunda leitura de cada marca. Grade de 24, margem de 1, sólidos e na cor do texto. A geometria fica em `src/data/icones.js`, que alimenta o site (`Icone.astro`) e o `npm run icones`. O comando gera `marca/icones/*.svg` (preto, para Figma) e a folha `marca/icones.png`.

| Seção | Forma | O que inverte | Hover |
|---|---|---|---|
| Projetos | quadrado, círculo, quarto de círculo e triângulo numa grade 2 × 2: a vitrine | as peças, quando se cruzam no meio do giro | as peças giram para a próxima casa, no sentido horário |
| Pessoas | duas figuras (círculo + meio círculo) lado a lado | a lente entre as cabeças e entre os ombros | elas se aproximam |
| Aprender | capelo de formatura: placa em losango por cima do corpo, com a borla pendurada na ponta | a fresta em V onde a placa cobre o corpo (e o trecho do cordão sobre a placa) | o chapéu sobe, como no lançamento da formatura, e a borla balança para dentro |
| Glossário | livro aberto (dois quadrados inclinados) com uma página no meio da virada | o trecho onde a página cobre a outra | a página termina de virar |
| Blog | folha com um lápis atravessado | o trecho em que o lápis cruza a folha | o lápis anda na linha, como quem escreve |
| Sobre | o olho do favicon: lente de dois arcos com a pupila | a pupila, vazada na lente | o olho aperta a vista, e a pupila encolhe |

O hover é um desenho só, com outros parâmetros. Cada ícone é uma função em `icones.js`, e o repouso e o hover saem dela com parâmetros diferentes. Por isso os dois caminhos têm os mesmos comandos, e o CSS anima a propriedade `d`. A forma se transforma sem perder a inversão no meio do movimento. Onde o navegador não anima `d`, o ícone fica parado.

Onde aparecem:
- no menu, em azul na seção atual;
- na barra de quatro colunas do celular;
- ao lado dos títulos das seções, na altura das maiúsculas;
- nas portas da home, que são blocos sem imagem. A porta aberta fica azul e a pen tool traça o contorno dela; as outras encolhem e mostram só o ícone.

Histórico:
- **Primeira versão:** primitivas soltas. A vitrine 2 × 2, a figura, o alfinete e o livro.
- **Projetos, ida e volta:** na segunda versão, Projetos virou a caixa de seleção da marca com uma obra redonda. Voltou à vitrine 2 × 2, que ficou melhor. É o único ícone em que a inversão aparece só em movimento.
- **Problema do Glossário:** começou como um triângulo em forma de A, mas ao lado da palavra se lia "A Glossário"; virou o livro.
- **Lugares → Aprender (2026-12-12):** o alfinete deu lugar ao capelo de formatura, quando a seção mudou de nome.

### Componentes

- **Card:** só o print, numa grade sem texto. No hover ou no foco, um painel azul (`#1F7AE0`) desce do topo do bloco com a disciplina, o ano, o nome da obra e a autoria. **Fora do bloco não vai texto nenhum** (pedido do Julio em 2026-12-22). No toque não há hover: o bloco abre a ficha direto. O painel é `.painel`, em `global.css`, usado por `Painel.jsx` e `Cartao.astro`.
- **Ficha (etiqueta de museu):** título, autoria, cliente, ano, país, disciplina, estéticas (cada uma linka para o verbete), selos, "por quê", fontes e "Ver projeto ↗" (sai do site).
- **Ícones Lucide** em traço fino (1,5), sempre com rótulo nas ações principais.
- **Topo:** o logo fica à esquerda. O menu das seções e a busca ficam à direita. No celular, o menu é a barra de quatro colunas embaixo do logo.
- **Poucas linhas:**
  - Nada de divisórias entre seções, linhas de lista, cabeçalho ou rodapé: o espaço separa.
  - Botões, filtros, cartões e janelas são superfícies um tom acima do fundo (`superficie` ou `prancheta`), sem contorno.
  - Linhas que ficam:
    - a caixa de seleção azul (é a marca);
    - o contorno de foco do teclado;
    - a linha sob o campo de busca;
    - a barra do antes/depois;
    - os quadradinhos da legenda do glossário.

---

## 11. Voz: a forma é séria, a voz não

O rigor está na seleção; a graça está no jeito de falar. A diagramação impecável é o que faz a piada funcionar: um museu sério com um redator de etiquetas engraçado. Como Voz de marca é uma disciplina do catálogo (03), a voz do próprio site tem que estar à altura das obras dessa disciplina.

**Regras do humor**
- Rir da vida de quem cria: cliente, prazo, arquivo final, kerning, "aumenta o logo". Nunca rir das obras nem de quem as fez.
- O "por quê" de cada obra é preciso. A piada mora na interface, no glossário e nos estados vazios.
- No máximo uma piada por tela, e nunca em cima do conteúdo. A exceção, a pedido do Julio, são os comentários do cliente na mesa da home: ali cada obra tem o seu.
- Obra de assunto sério não recebe comentário do cliente (`semPiada`, em `src/data/piadas.js`, mais tudo o que está em Impacto social).
- PT e EN são escritos separadamente. Piada não se traduz; se reescreve.

**Amostras de microcopy (PT)**

| Onde | Texto |
|---|---|
| Carregando | Ajustando o kerning… · Exportando final_FINAL_v3… · Convertendo para CMYK… |
| Busca sem resultado | Nada por aqui. Manda a referência que a gente avalia. |
| 404 | Esta página foi salva como final_v7_agora_vai.psd e ninguém sabe onde. |
| Rodapé | Feito com grid, hierarquia visual e muito café. |

**Modo cliente (segredo):** um atalho escondido faz o logo crescer 300%, troca tudo para Comic Sans e espalha comentários na tela ("coloca um degradê?", "pode ser mais clean?"). Um botão "Voltar a ser designer" desfaz tudo. É o tipo de coisa que designers compartilham.

---

## 12. Animações

| Momento | O que acontece | Como |
|---|---|---|
| Entrada (1× por sessão) | A caixa de seleção é traçada com a pen tool em volta do logo (pontos, alças de bézier, lados que endireitam com mola); as letras sobem por trás de uma máscara; a prancheta aparece em cascata | Motion: stagger + pathLength |
| Linha da pen tool (home) | Enquanto o mouse anda, a caneta deixa pontos e desenha uma curva de bézier por eles, com as alças dos dois últimos à mostra; a linha some em 0,8 s, ou fica enquanto o botão está apertado. Azul no fundo escuro, branca sobre a porta aberta. Não aparece na mesa de obras, no toque nem com movimento reduzido | SVG + requestAnimationFrame (`src/components/Rastro.astro`) |
| Prancheta (25 obras) | Arrastar com inércia; roda ou pinça = zoom; paralaxe leve; prints entram a partir da cor dominante | Motion: drag + valores de movimento; só desenha o que está na tela |
| Seleção (hover em qualquer card) | Contorno e alças aparecem; o painel azul com os dados desce do topo do bloco; na mesa da home, o fundo assume a cor da obra | Motion + variável CSS com transição |
| Cursor contextual | Vira "Abrir ↗" e "Arrastar" | Só em mouse; some no toque |
| Comentários do cliente | Alfinetes amarelos estalam na tela com mola; ao passar o mouse, abre o balão. O botão da barra abre todos em cascata; "Resolver todos" some com eles. Perto da borda direita, o balão recua e desce para caber na tela | Motion: spring + AnimatePresence |
| Barra da mesa (home) | Três botões cheios no centro da mesa: amarelo (comentários), branco (surpresa) e azul (catálogo em grade). No hover, o botão sobe, o alfinete inclina e a seta anda | CSS (`.barra-mesa`, `.botao-mesa` em `global.css`) |
| Filtros | Os cards se reorganizam sem pular; o contador anima | Motion: layout + AnimatePresence (popLayout) |
| Card → ficha | O print voa do card para o lugar dele na ficha | View Transitions entre páginas (Astro); sem animação onde o navegador não suporta |
| Rolagem | Títulos revelados por máscara; números de catálogo contam | CSS scroll-driven onde houver; Motion useInView como reserva |
| Lista de disciplinas | Lista tipográfica grande; um print da disciplina segue o cursor com mola e troca com crossfade | Motion: spring |
| Antes/depois | Divisor arrastável com mola; funciona no teclado | Motion: drag |
| Livros (Aprender) | Capa em 3D com lombada; gira no hover | CSS 3D |
| ⌘K | A paleta abre com mola; resultados em cascata | Motion |
| Modo cliente | O logo infla com mola exagerada; a fonte troca; os comentários caem do topo | Motion |

**Regras**
- Só transform e opacity; nada de animar largura, altura ou sombra pesada.
- Com `prefers-reduced-motion`, tudo vira fade curto ou nada, e a prancheta vira grade.
- A prancheta tem uma versão em lista, navegável por teclado.
- Duração: 150–250 ms na interface, molas suaves nos movimentos grandes. Nenhuma animação atrasa a leitura.
- Meta: Lighthouse ≥ 90 em performance no celular, com JavaScript só nas ilhas interativas.

**No protótipo (fase 1):** a prancheta tem arrasto com inércia, roda horizontal e setas, mas ainda sem zoom nem minimapa. Todas as ilhas respeitam `prefers-reduced-motion` via `MotionConfig reducedMotion="user"`; o voo do Salvar é pulado.

---

## 13. Stack técnica

**Decidido: Astro com ilhas React.** O protótipo roda em Astro 7.5, React 19, Tailwind 4.3, motion 15 e lucide-react; `npm run dev` na porta 8864 (entrada "gef" no launch.json da pasta biblioverse).

São mais de 800 páginas que precisam ser HTML de verdade, para o Google e para o llms.txt. O Astro gera tudo estático (GitHub Pages, como os outros projetos) e só carrega React onde há interação. Um app inteiro em React (Vite SPA) deixaria as fichas invisíveis para a busca sem um trabalho extra de pré-renderização.

| Peça | Uso |
|---|---|
| Astro | páginas estáticas, com os dois idiomas em cada uma (§8), imagens otimizadas (sharp), View Transitions entre páginas |
| React 19 (ilhas) | prancheta, grade filtrável, ⌘K, antes/depois, modo cliente |
| Tailwind CSS v4 | tokens da identidade no `@theme` (cores, fontes, espaços) |
| Motion (o antigo Framer Motion, pacote `motion`) | animações de layout, layoutId, AnimatePresence, molas, drag; com LazyMotion para pesar menos |
| Lucide | `lucide-react` nas ilhas e a versão para Astro nas partes estáticas |
| Coleções de conteúdo + Zod | esquema das fichas; o build falha se faltar print, link, crédito, estética, "por quê" ou aprovação |
| Busca ⌘K | um filtro simples sobre um JSON por idioma, gerado no build e baixado só no uso (§8) |
| Playwright | captura automática de prints e teste dos dois idiomas (`npm run testar`, depois do build), com `playwright-core` e o Edge instalado, sem baixar navegador |
| Lenis (opcional) | rolagem suave; testar no protótipo e descartar se atrapalhar |

A regra da casa continua valendo: editar dados e componentes, nunca o HTML gerado.

Como está no protótipo:

```
gef/
  STRUCTURE.md
  src/
    data/               projetos.json, verbetes.json, taxonomia.js, piadas.js, cores.json (gerado)
    lib/dados.js        valida com zod (astro/zod) e enriquece as fichas; o build falha com dado inválido
    lib/imagens.js      versões webp dos prints para as ilhas
    prints/             <slug>.jpg (+ <slug>-antes.jpg para redesign)
    pages/              só PT por enquanto
    components/         Cartao.astro, Portas.astro, Pena.astro (a pen tool do hero e das portas), Rastro.astro (a linha que segue o mouse)
    islands/            React + Motion (Prancheta, Catalogo, Busca, AntesDepois, ModoCliente…)
    styles/global.css   Tailwind + tokens
  tools/
    capturar.mjs        print automático (npm run capturar -- <slug> <url>)
    contato.mjs         folha de contato dos prints, para revisar de uma vez
```

Como deve ficar na fase 2:

```
gef/
  STRUCTURE.md
  src/
    content/            fichas: projetos/, pessoas/, lugares/, glossario/ (um JSON por item)
    prints/             originais, um por slug (+ <slug>-antes para redesign)
    content.config.ts   esquemas
    i18n/               textos de interface, pt e en (piadas escritas em cada idioma)
    pages/              um endereço por página, com os dois idiomas (§8)
    components/         partes estáticas (.astro)
    islands/            React + Motion
    styles/global.css   Tailwind + tokens
  tools/
    capturar.mjs        print automático
    links.mjs           verificador de links
    semear.py           candidatos vindos das bibliotecas de Design, Arte e Fotografia
  public/
```

---

## 14. Publicação e BiblioVerse

- llms.txt + JSON-LD: CollectionPage/ItemList; CreativeWork com creator; Person; Book; Course; DefinedTerm no glossário; Julio Cesar Prava e Tainá Rodrigues como autores do catálogo, com `sameAs` para o Behance de cada um
- Cloudflare Web Analytics (a conta 3 tem vaga)
- Card no hub (talvez num grupo novo, "Criatividade") + entrada no superbar (confirmar)
- Repositório no GitHub (a criar) e domínio goodeyefor.org, com o DNS apontando para o GitHub Pages

---

## 15. Fases

| Fase | O que sai |
|---|---|
| 0. Decisões | as pendências do §16 |
| 1. Protótipo visual ✅ | home com prancheta, uma listagem, uma ficha e um verbete, com ~20 obras reais. Valida identidade, voz e animações antes do trabalho pesado de curadoria. Feito em 2026-12-12: 22 obras, 3 verbetes, 32 páginas. |
| 2. Base | esquemas, scripts, semeadura, curadoria família por família, prints, verbetes |
| 3. Site completo | todas as páginas, PT + EN, busca, modo cliente, SEO |
| 4. Lançamento | repositório, domínio, analytics, hub, superbar, série nas redes |

---

## 16. Decisões pendentes

1. ~~Nome~~ decidido: **Good Eye For** (§1). Falta verificar homônimos.
2. ~~Idiomas~~ feito (2026-12-12; um endereço só para os dois desde 2026-12-26, §8). Textos da interface em `src/i18n/textos.js`, piadas por idioma em `src/data/piadas.js`, fichas e verbetes em inglês em `src/data/en/`. O build falha se uma ficha ou um verbete não tiver a versão em inglês.
3. **Pessoas inclui estúdios?** Recomendado sim, com o campo `tipo`: estúdios como Pentagram, Collins e Koto assinam boa parte das identidades de referência
4. **Escopo** de Design digital, Interatividade e Design futuro
5. **Redesign** como coleção transversal com antes/depois (recomendado)
6. ~~Modo escuro~~ decidido: escuro é o padrão. Falta decidir se haverá versão clara.
7. **Projetos autorais** (sem cliente): entram com selo, se irretocáveis? (recomendado sim)
8. **Domínio e superbar**
9. **Lista de estéticas:** cortar, juntar ou acrescentar antes de escrever os verbetes
10. **Escopo** de Sintografia, Vibe coding e Storytelling (uma linha cada)
11. **Fichas do protótipo:** os 22 textos e créditos são rascunho; cada fato precisa de fonte antes de publicar

---

## 17. Registro de decisões

- **2026-12-12:** projeto criado. Três eixos: Projetos, Pessoas, Lugares. Disciplinas compartilhadas por Projetos e Pessoas. Lugares com cursos, livros de design, livros de arte, sites de design, sites de arte e redes sociais para criativos. O site mostra só um print e o link, nunca a obra. Stack pedida: React, Tailwind CSS, Lucide e Framer Motion.
- **2026-12-12:** descrição: "o catálogo visual perfeito"; só entram projetos irretocáveis.
- **2026-12-12:** os projetos levam etiquetas de estética (rústico, sketch, op art, rubber hose, flat, skeuomorfismo…, todas as estéticas da arte e do design). As estéticas formam um glossário rápido e direto, dentro de Lugares.
- **2026-12-12:** o site é divertido e engraçado; esse é o diferencial.
- **2026-12-12:** crédito: catálogo feito por Julio Cesar Prava e Tainá Rodrigues, designers gráficos de longa data.
- **2026-12-12:** Voz de marca (tom de voz) entra como disciplina; Duolingo é o exemplo-padrão.
- **2026-12-12:** Sintografia e Vibe coding entram como disciplinas (24 e 25), na família nova Criação com IA. Storytelling entra como 26, em Conteúdo & Social.
- **2026-12-12:** referências visuais: Kern Studio e a galeria de cards expansíveis do v0. Fonte: Zalando Sans Expanded em caixa alta.
- **2026-12-12:** protótipo da fase 1 pronto: Astro 7 + ilhas React, sala escura como padrão, prints em cinza até a seleção, 22 obras, 3 verbetes.
- **2026-12-12:** ícones geométricos para Projetos, Pessoas, Lugares e Glossário (grade 2 × 2 de primitivas, figura, alfinete, livro aberto), com hover próprio em cada um.
- **2026-12-12:** ícones redesenhados na linha do Logobook. A regra da família é a sobreposição que inverte a cor (evenodd), e o hover transforma a própria forma (CSS `d`). Os ícones:
  - Projetos: caixa de seleção com obra. No mesmo dia voltou à vitrine 2 × 2, com a inversão no meio do giro.
  - Pessoas: duas figuras.
  - Lugares: alfinete cravado.
  - Glossário: página virando.
- **2026-12-12:** o projeto passa a se chamar **Good Eye** (era Repertório, provisório). "Meu repertório" continua como nome da coleção salva. O favicon troca o R por um olho geométrico, e o hero cresce para que "GOOD EYE" ocupe a linha inteira.
- **2026-12-12:** "Good Eye for …": o logo completa a frase com a categoria aberta, na disciplina ou família filtrada no catálogo e na ficha de cada obra. Disciplinas e famílias ganham o campo `en` só para isso.
- **2026-12-12:** o site será em inglês na raiz, com opção em português (/pt/).
- **2026-12-12:** as 149 estéticas ganham nome em inglês, e disciplinas e famílias ganham o nome completo em inglês (`en`). Onde a forma curta do logo é outra, ela vai no campo `para`. Os verbetes e o filtro de estética também completam o "Good Eye for …".
- **2026-12-12:** o nome fecha em **Good Eye For**. O "For" passa a fazer parte da marca: no logo, no hero e nos títulos das abas. Sem categoria aberta, um cursor azul pisca depois do "For", e com categoria aberta, ela completa a frase.
- **2026-12-12:** menu do topo alinhado à direita, junto da busca. O site perde as linhas: saem as divisórias, e os contornos de botões, filtros e cartões viram superfícies preenchidas.
- **2026-12-12:** a busca passa a achar as 149 estéticas, não só as 24 com verbete ou obra (o Vaporwave não aparecia), e aceita o nome em inglês. No glossário, a estética procurada chega marcada.
- **2026-12-12:** Pessoas ganha os filtros do catálogo (família, disciplina e estética), com os mesmos componentes de Projetos. Nova página Sobre, com o projeto e os autores, e um quinto ícone para ela: o olho do favicon, que aperta a vista no hover.
- **2026-12-12:** a etiqueta azul da caixa de seleção do hero passa de "01.000  catálogo  2026" para o nome de arquivo "logo_good_eye_for_final.eps" e, no mesmo dia, para "logo_gef_final.eps".
- **2026-12-12:** a caixa do hero passa a ser traçada com a pen tool, com pontos, alças de bézier e lados que endireitam com mola, no lugar do contorno que se desenhava sozinho. O manifesto da home troca "É o que sobrou depois de dizer não para quase tudo" por "É a pasta de referências que todo designer queria ter".
- **2026-12-12:** novo verbete no glossário: Corporate Memphis, checado na Wikipedia (artigo de qualidade, com Wired, Fast Company, Eye on Design e Creative Bloq). Os verbetes passam a aceitar `fontes` e `verificado_em` no esquema.
- **2026-12-12:** Corporate Memphis sai de Interfaces e vai para Ilustração e traço, ao lado da Ilustração flat: é um estilo de ilustração.
- **2026-12-12:** Whimsigoth entra em Internet e nostalgia digital. Em Fotografia, "P&B de alto contraste" vira "Alto contraste" (sem "HDR": HDR é outro visual, que achata o contraste), e entram Boudoir e Portrait. São 152 estéticas.
- **2026-12-12:** as 152 estéticas ganham verbete completo, checado em fontes (Wikipedia, Tate, Apple Newsroom, Agência Brasil, Revista Pesquisa Fapesp, design press). Cada verbete mostra as fontes e o mês da checagem. O glossário deixa de ter "verbete a caminho": o quadradinho azul agora marca as estéticas com obras no catálogo.
- **2026-12-12:** os nomes de Julio Cesar Prava e Tainá Rodrigues levam ao Behance de cada um (rodapé e Sobre), e o JSON-LD do Sobre ganha `sameAs`. Os dados ficam em `src/data/autores.js`.
- **2026-12-12:** sai o Meu repertório: a página, o contador do topo, o botão Salvar e o link do rodapé.
- **2026-12-12:** três disciplinas novas na família Objeto & Ofício: Design têxtil (27), Design de superfície (28) e Design de moda (29). O logo completa "Good Eye For Textiles", "… Surface design" e "… Fashion". O escopo do Artesanato passa a dizer "tecelagem e bordado à mão", para não brigar com o Design têxtil.
- **2026-12-12:** domínio decidido: goodeyefor.org, pelo GitHub Pages. A pasta vira `gef`. O `<head>` ganha endereço canônico e tags Open Graph (ainda sem imagem de compartilhamento).
- **2026-12-12:** o site passa a ser em inglês na raiz, com o português em /pt/ (§8). As 22 fichas e os 152 verbetes ganham texto em inglês, com as piadas reescritas (`src/data/en/`). A interface sai de `src/i18n/textos.js`, e as páginas viram views compartilhadas (`src/views/`) chamadas pelas rotas dos dois idiomas. O topo ganha o botão PT/EN e o 404 aponta para o outro idioma.
- **2026-12-12:** a marca do favicon (o olho na caixa de seleção com as alças da bézier) entra no topo, antes do "GOOD EYE FOR".
- **2026-12-12:** a página Lugares perde o card do glossário. O glossário segue no menu e no endereço /places/glossary/ (/pt/lugares/glossario/).
- **2026-12-12:** Projetos, Pessoas, Lugares e Glossário usam a tipografia de título (Zalando Sans Expanded em caixa alta) no menu do topo e no rodapé. Com a letra mais larga, o menu do topo só aparece a partir de 1024 px; abaixo disso fica a barra de ícones, como no celular.
- **2026-12-12:** a linha de baixo do rodapé deixa de dizer "protótipo". À esquerda: "Os prints são apenas ilustrativos, os projetos pertencem a quem fez cada obra." À direita, a marca e "Good Eye For. Todos os direitos reservados. 2026."
- **2026-12-12:** frase do rodapé trocada para "Feito com grid, hierarquia visual e muito café." (EN: "Made with grids, visual hierarchy and lots of coffee.").
- **2026-12-12:** o Sobre passa a usar "curadoria" logo na abertura ("Um catálogo de design e arte feito com curadoria…") e abre A régua com o refinamento visual: "Não existe bom design sem refinamento visual…" (EN: curated, visual refinement).
- **2026-12-12:** o glossário ganha um primeiro grupo, Áreas e disciplinas: as 8 famílias com as 29 disciplinas, cada uma com uma frase de definição e link para as obras filtradas. As estéticas vêm depois, sob o título Estéticas. As famílias e as disciplinas passam a seguir uma ordem de leitura em todo o site (glossário, home, filtros), sem números nas listas; o número continua no código das obras. As definições seguem os escopos propostos no §4.1.
- **2026-12-12:** Pessoas passa a ter só gente (sem Apple, Microsoft, Pentagram e outras organizações), separada por área, e sem página por pessoa: cada uma tem ícones com os links que existem (Wikipedia, site, Behance etc.). O card de Pessoas na home mostra quantas pessoas há.
- **2026-12-12:** nova disciplina, Design inclusivo (Inclusive design, nº 30), em Sistemas & Futuro, entre Design de serviço e Impacto social. A acessibilidade sai do escopo de Impacto social. O Xbox Adaptive Controller entra nela.
- **2026-12-12:** no glossário, Áreas e disciplinas passa a vir depois das estéticas, no mesmo desenho dos grupos de estéticas (nome da área à esquerda, disciplinas com a definição à direita).
- **2026-12-12:** nove sites entram em UI/UX & Web design: Brisbane Vegan Guide (autoral), South Bank (VML, 2025), GoldCoaster (Brand Gold Coast), Starface, Headspace, Best of Brisbane (Liquidity Marketing), C40 Cities (Wholegrain Digital, 2021), Plan C (Eyes Open Design, 2021) e Jungle Jungle (autoral). Empresas e estúdios vão para autoria.json; só Julio Cesar Prava entra em Pessoas. O print da C40 saiu do navegador do app (a captura automática caiu numa verificação da Cloudflare) e tem metade da resolução dos outros. `tools/capturar.mjs` ganhou `--reduzir-movimento` para sites com título animado (Headspace).
- **2026-12-12:** Pessoas sem número: o código P-000 saiu da página (fica só como identificador interno da linha). As obras continuam com o código delas.
- **2026-12-12:** a prancheta da home ganhou fundo cinza mais claro que a página (`--color-mesa` #2e2e2c, pontos `--color-mesa-ponto` #474744), para as obras se destacarem; os cards de Lugares e Sobre continuam em `--color-prancheta`.
- **2026-12-12:** cursores do mouse na família dos ícones (`cursores` em `src/data/icones.js`, variáveis `--cursor-*` no `<head>` pelo Base.astro, regras no global.css, só com `pointer: fine`): a pena da ferramenta de bézier (padrão, ponto ativo na ponta), olho do Sobre em links e botões (aperta a vista no clique), setas cruzadas na prancheta (recolhem ao arrastar), seta dupla com a régua no antes e depois, e o cursor azul do logo nos campos de texto. Papel com contorno de breu, 28 px, para aparecer sobre o escuro e sobre prints claros.
- **2026-12-12:** cada disciplina ganha página no glossário, ao lado dos verbetes (`src/views/Disciplina.astro`; endereço em §8). Glossário, busca e ficha da obra levam a essa página; a home e o caminho Projetos / disciplina continuam levando à lista filtrada.
- **2026-12-12:** títulos grandes cabem em qualquer tela: o tamanho de sempre vale até a palavra mais longa encostar na largura do container (`caber()` em `src/lib/titulos.js`, com as larguras da fonte em `src/data/medidas-titulo.json`, geradas por `tools/medir-titulos.mjs`). Nada de quebrar palavra no meio. Também no celular: o complemento do logo corta com reticências, os rótulos do menu de baixo diminuem em telas de 320 px e, no glossário, nomes longos quebram com hífen.
- **2026-12-12:** abaixo de 1024 px as portas da home ficam empilhadas e o glossário põe o nome do grupo acima da lista; os três critérios do Sobre só ficam lado a lado a partir de 1280 px.
- **2026-12-12:** no celular a prancheta da home fica em escala menor (0,56 abaixo de 640 px, 0,8 até 1024 px), para caberem várias obras na tela.
- **2026-12-12:** imagens de compartilhamento (Open Graph, 1200 × 630): `public/og/en.jpg` e `public/og/pt.jpg`, geradas por `tools/og.mjs` no desenho da prancheta (prints em cinza, um selecionado em cor com a caixa azul, a marca e o lema). A ficha de cada obra usa o próprio print recortado do topo. Rodar a ferramenta de novo se a marca ou o lema mudarem.
- **2026-12-12:** em Pessoas, a coluna de obras deixa de mostrar o código de cada obra e ganha o rótulo "Projetos em destaque" (EN: "Featured projects").
- **2026-12-12:** limpeza do código: saíram exportações, props, classes e atributos sem uso; o cabeçalho das páginas de seção virou `CabecalhoSecao.astro`, a grade de obras virou `GradeObras.astro`, o link sublinhado do texto corrido virou a classe `.sublinhado`, e a autoria em texto (`autoriaTexto`) sai pronta de `dados.js`. O `sharp` passou a constar no package.json, porque as ferramentas o usam.
- **2026-12-12:** duas estéticas novas em Textura e técnica, depois de Pixel art: Vetorial (Vector art) e Vexel, com verbete checado (Wikipedia, Envato Tuts+, Smashing Magazine). São 154 estéticas.
- **2026-12-12:** Overpainting entra em Textura e técnica, depois de Colagem, com verbete checado (ArtReview, Wikipedia, LUMA Arles). São 155 estéticas.
- **2026-12-12:** Projetos sem número (pedido do Julio): o código 01.014 sai dos cards, da lista, da busca, da prancheta e da página do projeto. A etiqueta azul da seleção mostra o nome de arquivo da obra, como `monument_valley_for_review`.
- **2026-12-12:** Lugares ganha a página Livros (`/places/books/`, `/pt/lugares/livros/`): 10 livros de design e 10 de arte, os que mais aparecem nas listas de leitura essencial, com o "por quê" nos dois idiomas e a edição brasileira quando ela existe (só na versão em português). Dados em `src/data/livros.json`, validados em `src/lib/livros.js`. Capa tipográfica em 3D desenhada pelo site (não reproduz a capa original), com lombada, que gira no hover. Saíram *Don't Make Me Think* (só aparece em listas de UX) e *Point and Line to Plane* (pouca presença em listas); entraram *Making and Breaking the Grid* e *On Photography*. Fontes das escolhas: Creative Boom, Five Books, Gizmodo, Sessions College, Eye, The Guardian (100 maiores livros de não ficção, 2011), lista de leitura de Paul Rand, Core77, Yale University Press. Em Lugares, Livros de design e Livros de arte viram links.
- **2026-12-12:** Lugares vira **Aprender** (EN: **Learn**), com ícone novo: o capelo de formatura, na regra da família (a placa em losango cobre o corpo e a fresta em V inverte; no hover o chapéu sobe e a borla balança). Endereços novos: `/learn/` e `/pt/aprender/`, com livros e glossário dentro (`/learn/books/`, `/learn/glossary/…`). Os endereços antigos (`/places/…`, `/pt/lugares/…`) redirecionam para os novos (`redirects` no astro.config.mjs), porque já estavam publicados. Dentro de Aprender, o grupo que se chamava Aprender virou Estudar (EN: Study).
- **2026-12-12:** Aprender → Conectar ganha a página Redes (`/learn/networks/`, `/pt/aprender/redes/`), com as 12 redes escolhidas pelo Julio, em três grupos: Portfólio e comunidade (Behance, Dribbble, DeviantArt, ArtStation, Cara, The Dots), Fotografia (Flickr, Glass, VSCO, Instagram) e Vídeo (Vimeo, YouTube). Cada card traz domínio, o porquê nos dois idiomas, ano de lançamento, dono atual (quando não é independente) e preço para quem publica. Dados em `src/data/redes.json`, validados em `src/lib/redes.js`; fatos checados em 2026-12-12 (Wikipedia, TechCrunch, Kotaku, PetaPixel, SEC, páginas das próprias redes). ArtStation fica sem dono no card: a Epic anunciou a venda para a KitBash em agosto de 2026, sem data de fechamento confirmada. The Dots fica sem preço: não deu para confirmar quanto custa para quem publica. Em Aprender, cada grupo tem a própria nota.
- **2026-12-12:** sem números em Aprender (pedido do Julio): o código L-001 sai das capas dos livros, e sites e redes não ganham número. Na capa, a autoria sobe para o topo e o título fica embaixo.
- **2026-12-12:** os livros, que eram uma página só com as duas estantes (`/learn/books/`), viram duas páginas: Livros de design (`/learn/design-books/`, `/pt/aprender/livros-de-design/`) e Livros de arte (`/learn/art-books/`, `/pt/aprender/livros-de-arte/`). Quem abria "Livros de design" via também os de arte, e parecia conteúdo repetido. Cada página termina com um link para a outra. Os endereços antigos redirecionam para a de design.
- **2026-12-12:** 500px entra em Redes → Fotografia, depois do Flickr (pedido do Julio). Fatos: Wikipedia (site desde 2009, LiveJournal em 2003, Visual China Group desde 2018, Pulse) e a central de ajuda do 500px (21 envios por semana na conta gratuita). São 13 redes.
- **2026-12-12:** o hero da home ganha a marca do site (o olho na caixa de seleção, a mesma do topo) antes de "Good Eye For", e perde o cursor piscando, que continua só no logo do topo. O tamanho do nome no hero sai da largura disponível (`min(210px, 100cqi / 10.9)`), para marca e nome caberem numa linha em qualquer tela. No hover do nome, o olho aperta a vista.
- **2026-12-12:** no hero, só o olho da marca, sem a caixa de seleção nem as alças (`<Marca olho />`), alinhado à altura das maiúsculas (0,72 em) e à linha de base. Nos números da home, em inglês, "aesthetics" vira "styles" (pedido do Julio).
- **2026-12-12:** *The Non-Designer's Design Book* (Robin Williams, 1994) entra nos livros de design, pedido do Julio; edição brasileira *Design para quem não é designer* (Callis, sem ano: as fontes divergem entre 2005 e 2013). São 11 livros de design. As introduções das estantes deixam de dizer "os dez".
- **2026-12-12:** entram cinco sites, pedido do Julio: Rooftop Movies (Strange Animals, 2022, Best in Show: Design no Australian Web Awards 2023), o site de Britt Taylor (2026), Child Appetite, de Iris Kwon (2026), o site da Humaan (2023, Site do Dia no Awwwards e Good Design Award 2024) e o da Thrive Digital (2022, menção honrosa no Awwwards 2023). Os premiados levam o link do prêmio em `fontes`. Humaan, Thrive Digital e Strange Animals entram como organizações; Britt Taylor e Iris Kwon entram em Pessoas com o link do próprio site.
- **2026-12-12:** o azul de seleção vai um pouco para o verde, de `#4C6FFF` (matiz 228°) para `#1F7AE0` (212°), para sair do azul padrão (pedido do Julio); o contraste com branco fica igual (4,3:1). O olho do hero passa a ser azul. Favicon, ícones da marca e imagens de compartilhamento regerados com o azul novo.
- **2026-12-12:** entram mais dois sites, pedido do Julio: o da Raw Materials (2023, Site do Dia no Awwwards e dois Webby em 2024) e o da Change The Game (2024, nome em 3D feito em WebGL desde 2026). A ficha do projeto ganha a linha Fontes, com os links de `fontes` pelo nome do site (é onde o Premiado mostra o prêmio).
- **2026-12-12:** entram mais 23 obras, pedido do Julio, cada uma com autoria, ano e prêmio checados:
  - **Sites:** Casa Momo (Nexene), Emblematica, Chande Bootcamp (Kaixa e Lumen Studio), The Romans (Neutral Studio), Agrumea Farm (Studio K95), Daddy Yankee (Yes Chef Studio), TTM (Mees Verberne e Ronald de Groot), savvia, Dripos (equipe interna e Kinetic Studio), Thunderbuns (Droowlen e Studio Kogel) e Sidejob (Josh Chant), todos de 2026; Hot Black (ED., 2020); Boldly (WØRKS, 2023); Camille Mormal (com Aristide Benoist, 2022); AIM (Obys, 2024, Site do Mês no Awwwards); Nanna de Jong (2026); Round and Round (The Accompany Group e Ten Two, 2023, Good Design Gold 2024); Cotton, de Manchester (2023).
  - **Marca e interação:** Charlie (Wats e Hank Brentlinger para a Nectar, 2023), o lançamento da Cotton Design, de Nova York (2023), Sense (BUCK, 2023, Bronze Cube no ADC 2024) e Graza (Gander e Baggy, 2022, Graphite Pencil no D&AD 2023).
  - **Ilustração:** Havaianas × Adhemas (Adhemas Batista, 2021).
  - **Ficaram de fora:** o site da Pheratech, porque a autoria não foi confirmada; e o hey-sense.com como site, porque hoje roda num tema pronto da ThemeForest. A Sense entra pela identidade da BUCK.
  - **AIM:** o site pede CAPTCHA ao navegador automático, por isso o print não sai pela ferramenta.
- **2026-12-13:** entram mais 44 sites, pedido do Julio, cada um com autoria, ano e prêmio checados e o texto revisto contra o print:
  - **De estúdios para clientes:** Moral (Orchidea e Think Plus, 2023, prata no European Design Awards 2024), POV Budapest (COMET e CM.SUPPLY, 2024), Wright's Ferry Mansion (Bom Bom, 2024, Site do Dia), Cabalar (Thread e Brandt Imhoff, 2023), Peden + Munk (Lundqvist & Dallyn, 2023, Site do Dia em 2024), GG Aide (LG2 e Murilo Maciel, 2023, bronze no ADCC), NOUN (View Source, 2023), Koishikawa Xross (Actuel Image para a TOPPAN, 2024), Black Mango Production (Visual Identity, 2024, menção honrosa), Future London Academy (Charmer, 2020, menção honrosa), Garden Party (Midsummer Studio, 2023, menção honrosa em 2024), Native (Justified Studio e MIDNIGHT, 2024, Site do Dia em 2025), Elena Borisova (Siarhiej Lisoŭski, 2024), New Contemporaries (Hato, 2026, com a marca), Motion Sickness (Grafik, 2023, Site do Dia e ouro no Best Awards 2024) e o site de Carlos Munnoz (Cuchillo, 2024, menção honrosa).
  - **Sites próprios:** Benjamin Nespoulous (2023, menção honrosa), SavoirFaire (2024, Site do Dia), Angela Milosevic (com Cody Wall, 2020, Site do Dia e Webby 2023), Unseen Studio (2022, Site do Mês em fevereiro de 2023), Akaru (2024, Site do Mês em abril de 2024), Kurt Winter (2023), Human (2023), Shirakaba Studio (2026; os prêmios eram da versão de 2024), Romain Granai (2024, menção honrosa), T72T (Lundqvist & Dallyn, 2023, menção honrosa), Félix Péault, o Flayks (2023, Site do Dia), Eylon Malkevich (2024), tote (2023, menção honrosa), TRIONN (2026, Site do Dia no Awwwards e no CSS Winner), Figuré.e #4 (Pépite, 2024), FBOMBS (Ty Finck, 2023), Clément Cases (com Axel Durand, 2023), Clara Kirkpatrick (2024), THE LINE (2024, Site do Dia e prêmio de desenvolvimento), backBIPOC (LARO Studio, 2024), funkhaus (2024, Site do Dia e prêmio de desenvolvimento), a Chief Design Officer Series da Future London Academy (2024), Ben Elwyn (2025), Extraordinary Things (Yashas Mitta e equipe, 2024, menção honrosa em 2025; o primeiro projeto de sintografia do catálogo, com objetos gerados por IA), Drexler (2025, menção honrosa), The Future of XR e Noomo Labs (Noomo Agency, 2024; o primeiro com menção honrosa e Site do Dia no CSS Design Awards, o segundo Site do Dia no Awwwards e no CSS Design Awards e na lista curta do D&AD 2025) e Geokash (Kash Lingat, 2026).
  - **Ficaram de fora,** porque ninguém assina o site e nenhuma fonte diz quem o fez: o portfólio Shoyokoko (tema do Squarespace), a ROOT Mgmt e a Biennale In Situ. O withcotton.co.uk já estava no catálogo.
  - **Ferramenta de print (`tools/capturar.mjs`):** a regra que esconde avisos de cookie não vale mais para `html` e `body` (a Graza marca o `<html>` com classe de cookie e a página sumia); pop-ups de newsletter e desconto são removidos (o da Moral cobria a tela); a opção `--clicar="texto"` clica num botão antes do print (portas de entrada como a do Unseen Studio e a abertura do Clément Cases); o print espera até 120 s; o véu da CookieYes (`.cky-overlay`) também some (escurecia a Native); e o aviso da ConsentPixel (`#cp-banner`, que fica num shadow DOM e se protege com `display: block !important` no próprio elemento) é removido da página (cobria o rodapé da Drexler).
  - **Prints com escolha:** o da Garden Party mostra a tela de confirmação de idade, que já traz a identidade, e não se clica em "sou maior de 21" por ninguém; o da Motion Sickness mostra o jogo de empilhar pedras, que é o que abre; o do Romain Granai leva uma faixa azul sobre o rodapé, que trazia o telefone dele. O da Drexler leva uma faixa preta sobre o e-mail de contato no rodapé. O da Noomo Labs mostra a porta IMMERSE ME IN: depois do clique em START, duas tentativas (20 s e 45 s) pegaram a esfera de vidro ainda borrada no meio da transição. A Havaianas × Adhemas fica sem print, porque a imagem do Cargo responde 403 ao navegador automático.
  - **Ficha do projeto:** a lista de dados quebra nomes de site longos (`overflow-wrap: anywhere` e coluna `minmax(0, 1fr)`); "futurelondonacademy.co.uk" fazia a página passar de 320 px.
- **2026-12-13, segundo lote:** entram mais 33 obras de uma lista do Julio, com autoria, ano e prêmio checados e o texto revisto contra o print:
  - **Sites próprios:** Pattern Breaking (Driftime, 2025, menção honrosa em 2026), Joo Eon Park (2025), Bonded (2025, menção honrosa), Hogwild (Rory James Allen, 2025), The People I Know (Vianna Kwok, 2026), Chus Margallo (2025, menção honrosa e Site do Mês no Orpetron; feito com o Lovable, por isso também em vibe coding), Tanaya Khadke (com Anjali Darbha, 2026), Digital Meadow (2026), Justin Lerner (2026, menção honrosa), Omi Bahuguna (2026, programado com o Claude Code, por isso também em vibe coding), San Rita (2026, Site do Dia e prêmio de desenvolvimento), Conversation Design (Chi Quach, 2026), Stash (Steve Salgado, 2026, menção honrosa), Asim Hameed (2026), Topograph (Adi Dizdarevic, 2026), Luke Drummond-Dupuis (2024), Karin Kiho (2026), RabenRifaie (2026, menção honrosa e Site do Dia no CSS Design Awards) e Searching for Utopian Living (&Something e Tony Clarkson, 2025).
  - **De estúdios e designers para clientes:** Anima (Beaucoup, 2025, menção honrosa em 2026), Camila Rosa (Edgard Kozlowski, 2025, menção honrosa), Maxime Sibué (Bureau Nicolas Leuliet, 2026), Casper's Caviar (A Unified Whole, 2026, menção honrosa), Divided by 13 (Chad Lamson, 2026; só indicado no Awwwards, sem selo de prêmio), The Find (Naughty Naughty e equipe, 2026, First List do Kyoorius, que não é prêmio), Jasmine Gunarto (Diar Adelita Sury e Raihan Rachman, 2026, Site do Dia), Emily Durham (Tiny Coast Digital e Britt Taylor, 2026), The Red (Made Thought e Aristide Benoist para a SHVO, 2026, menção honrosa) e Born Social (Human After All, 2021).
  - **Fotografia e marca:** Hot Dang Press (Tropico, 2025, em fotografia publicitária), Meta na Human After All (Andrea Dell'Anna, de 2020 a 2024, em marca, design gráfico, editorial e motion), Yann Calinski (fotografia analógica; o ano é o do site, porque as séries não têm data) e Chasing Echo (Mathieu Maury com a Cortège, 2025; corrida de galgos).
  - **Ficaram de fora:** a Knock (tema pronto do Shopify, sem designer creditado), o csom.lol (sem autoria), o Joint Lockers (Kash Lingat programou, mas o design não está confirmado) e o girlmoss.net (idem). O 333southwabash.com é o The Red.
  - **Sem print:** Pattern Breaking (o site pede a verificação da Cloudflare ao navegador automático, e isso não se contorna), Born Social ("We couldn't verify the security of your connection") e a página da Meta (o topo é só texto e a ferramenta pegou a tela preta). As três ficam sem `captura`.
  - **Ferramenta de print:** a limpeza de avisos roda de novo logo antes do print, porque há aviso que aparece depois (o tarteaucitron da Anima, `#tarteaucitronRoot`); e a opção `--rolar=700` desce a página antes do print. O da San Rita espera 35 s, até o mapa em 3D carregar depois do aviso TERRAFORMING ACTIVATED; o da The Find clica em "click anywhere to enter" e o da RabenRifaie em "Welcome".
  - **Pronomes:** os textos usam ele/ela só quando o site da pessoa diz o pronome; nos outros a frase fica neutra ("de Joo", "a foto de Emily", "o site foi construído com o Lovable").
- **2026-12-13, terceiro lote:** entram mais 23 obras de outra lista do Julio, conferidas do mesmo jeito:
  - **Sites próprios:** Yun Gao (Readymag, 2025), Kerstin Brueller (designer de marca vegana e ativista pelos animais, Viena, 2025), Spiral Getty (Shaheer Tarar, 2025), YY Wang (Cargo, 2025), Journey Digital (2025), studioJOIEDOOI (Joie Minsoo Kim, 2026), Maskatorium e Shifting Senses (Web.Lab do Wix Studio, 2025, as duas com menção honrosa), Malavika's Notes (2025), vitamins.studio (2025), UKWIAŁ (Justyna Bugajczyk, 2025) e Something Familiar (2026).
  - **De estúdios e designers para clientes:** tāst Coffee (Golden Launch Creative e Happy Site Club, 2024), Ocean (Cuchillo, 2025, Site do Dia), 235 Music Publishing (TPS, 2025), Hannah Miles (Extract Studio, 2025, menção honrosa), SEATED (Valeriia Babicheva, 2025, menção honrosa em 2026), Prototype (Beaucoup, 2025), Minor Rose (Graphics Dept., 2025), Sage (Fantik Studio para a Wizdom Labs, 2025, menção honrosa), Nektar (Union Union, 2025), Victoria Gee (Cuchillo, 2025) e a 2025 Art & Technology Conference da Universidade Sogang (equipe de alunos, 2025).
  - **Ficaram de fora,** porque ninguém assina o design: Hotel URO (tema próprio do WordPress, sem crédito), o microsite de Tom Lloyd do Studio Museum in Harlem, Nomad Events e o site da Jessie Murph (Sony Music). O Espace Dukat também saiu: a página inicial é só o menu, e o único sinal de autoria é o campo "author" do Cargo (Collectif Kimera, dono do espaço). O extraordinarythings.co já estava no catálogo.
  - **Anos sem prêmio para datar:** quando o domínio é antigo, o ano é o da primeira cópia do Wayback que já mostra o site atual (Minor Rose e Journey Digital, 2025) ou o das datas do sitemap (235 Music Publishing, Prototype, Nektar, Victoria Gee, Kerstin Brueller); Something Familiar é 2026 pela mudança da página no Wayback em fevereiro de 2026, e tāst Coffee é 2024, a primeira cópia do domínio.
  - **Sem print:** Prototype (o firewall do site bloqueia o navegador automático e a tela mostra o IP; o print foi apagado e a obra ficou sem `captura`). O print da Sage mostra a abertura, um disco de vidro em 3D com a porcentagem do carregamento: com 30 s de espera, o WebGL do navegador sem placa de vídeo não passa dos 98%.
- **2026-12-13, quarto lote:** entram mais 11 obras de uma nova lista do Julio:
  - **Sites próprios:** Komma Komma (Islândia, 2026, menção honrosa), A Unified Whole (2025), Eunjeong Yoo (2026), amitch.design (Amit Peretz, 2026) e kate.fm (Kate Mosquito, 2026).
  - **De estúdios e designers para clientes:** CoParadiso (site de Allan Pooley, marca de Wayne Smith, 2025), Cure51 (agência Bruno, 2026), Jason Bergh (BL/S® com a Artycoders e Serhii Polyvanyi, 2026, Site do Dia), The Future in Black (Golden Launch Creative, 2026, menção honrosa), Celtic Sea Salt (View Source, 2025) e Stripe Press (feita dentro da Stripe, 2026).
  - **Ficaram de fora:** drewkirsch.com, porque nem o site nem a busca dizem quem fez o design ("© THE FUTURE" é a produtora), e ofricolada.com, porque a autoria só pode ser inferida e a página inicial mostra e-mail e telefone pessoais. O searchingforutopian.living já estava no catálogo.
  - **Autorias com fonte de fora do site:** Cure51, pela galeria do Framer, que credita o site à agência francesa Bruno; Stripe Press, pela página da equipe Web Presence and Platform da Stripe (hoje fora do ar, lida numa cópia de 2023 do Wayback), que diz que a equipe também cuida da Stripe Press. Nada indica agência de fora, mas essa fonte é anterior à loja atual, então o crédito à equipe interna é uma inferência.
  - **Anos sem prêmio:** CoParadiso e Celtic Sea Salt são 2025 pela primeira cópia do Wayback que já traz o crédito atual; A Unified Whole é 2025 pelas datas do sitemap (dezembro de 2025) e pela primeira cópia com o site atual (janeiro de 2026); Stripe Press é 2026 porque as cópias do Wayback até junho de 2026 ainda mostram a loja anterior; Eunjeong Yoo e amitch.design são 2026 porque as cópias do Wayback de 2025 ainda não mostram o site atual; kate.fm é 2026 pelo sitemap (novembro de 2026), mês em que entrou como indicada no Awwwards.
  - **Países incertos:** Eunjeong Yoo vive entre Tóquio e Seul (ficou Japão, a primeira cidade que o site cita); amitch.design ficou Israel pelo perfil no DesignRush (Tel Aviv), embora o relógio do site esteja no fuso de Bangkok.
  - **Prints:** o da kate.fm só mostra o jardim depois de uns 90 s (antes disso, a tela fica preta com a barra de carregamento); o da Stripe Press precisou de 30 s.
- **2026-12-18, saem 13 obras:** a pedido do Julio, saem do catálogo a identidade da Mastercard, a identidade dos Jogos de México 68, a marca do Rio 2016, o cartaz Beethoven, a Braun SK 4, a cadeira Vermelha, a garrafa contour da Coca-Cola, a estante do iBooks, o Liquid Glass, o Gênesis, o GOV.UK, o design e os sistemas de marca da Meta (Human After All e Andrea Dell'Anna) e o site de YY Wang. O catálogo vai de 172 para 159 obras.
  - **Junto com elas saem:** os prints da Mastercard, do GOV.UK, do Liquid Glass e de YY Wang; as organizações Pentagram, Root Glass Company, Tátil Design, Apple e Government Digital Service (`autoria.json`); os links de 13 pessoas que só tinham essas obras (`pessoas.json`); a Human After All continua, porque assina outras obras; e quatro comentários da prancheta em `piadas.js` (Mastercard, Beethoven, garrafa contour e GOV.UK), nos dois idiomas.
  - **Ficam sem obra:** as disciplinas Redesign e Design de serviço, e as estéticas Tropical, Estilo Tipográfico Internacional, Liquid Glass, Glassmorfismo e Skeuomorfismo. Os verbetes continuam no glossário com o aviso de que ainda não há obra.
  - **Ficam como estão:** os verbetes que citam Müller-Brockmann, Salgado e o Liquid Glass como estética, e o exemplo de ficha em §5, que usa a Mastercard só para mostrar o formato.
- **2026-12-18, três redesigns de logo:** entram o logo da Animal Planet (Chermayeff & Geismar & Haviv, 2018), o símbolo K da Kodak (Peter J. Oestreich, 1971, Clássico) e o logo da Logitech (DesignStudio, hoje Further, 2015). Com eles, a disciplina Redesign volta a ter obras.
  - **Prints montados, não capturados:** cada obra tem `slug.jpg` (depois) e `slug-antes.jpg` (antes), com o logo centrado sobre o mesmo fundo claro (#F2F1EE), para o comparador de antes e depois alinhar os dois. Os logos da Animal Planet (2008 e 2018) e da Logitech (2012 e 2015) vêm de arquivos em domínio público da Wikimedia Commons; os da Kodak (1960 e 1971), da página de marcos históricos da própria Kodak.
  - **Campo novo `origemPrint`:** a legenda do print dizia sempre o domínio do `link`. Quando a imagem vem de outro lugar, `origemPrint` guarda a página de origem e a legenda usa o domínio dela (Animal Planet e Logitech dizem commons.wikimedia.org; a Kodak não precisa, porque o link já é kodak.com).
  - **Antes de cada um:** o logo da Logitech anterior ao de 2015 é o de 2012 (olho preto e letreiro fino), não o colorido de 1997; o da Kodak anterior ao K é o triângulo amarelo de 1960, que a página da Kodak lista entre os logos de 1960 e 1971.
  - **Autoria da Kodak:** Peter J. Oestreich, segundo a It's Nice That e a maioria das fontes; uma fonte dá 1972 e outra o nome Paul, tratados como erro.
  - **Sem prêmio:** o iF Design Award da marca da Logitech aparece na busca, mas a página do iF estava fora do ar; a Logitech ficou sem o selo Premiado até dar para conferir.
- **2026-12-18, Jeem TV:** entra o logo da Jeem TV (Tarek Atrissi, 2013), o canal infantil da Al Jazeera, no Catar, que até então se chamava JCC. A autoria vem da página do próprio estúdio, Tarek Atrissi Design, que fez o nome, o logo e a fonte bilíngue do canal.
  - **Prints:** o depois é o arquivo em domínio público da Wikimedia Commons; o antes, o logo da JCC de 2009 a 2013, vem do arquivo da Wikipedia em inglês. O arquivo "JCC logo" da Commons é de outra JCC (um clube júnior de câmara de comércio) e não foi usado.
  - **Fora da autoria:** o visual na tela, que a Wikipedia credita à Jump Design, e a campanha posterior de Paul Wilkinson com crianças apertando o ponto do logo; a página da fandom que o Julio mandou está atrás de uma verificação da Cloudflare e não foi lida.
- **2026-12-18, sete marcas:** entram Calendly (Pentagram, 2021), Amperos (Together, 2026), Amazônia (FutureBrand São Paulo, 2026), Arko Narrativo (Visant Studio, 2026), Purple Garden (Mother Design, 2026), The Linda Hall (Jekyll, 2026) e Sanamekan (FUHA, 2026). Os sete estúdios vão para `autoria.json` como organizações; a Pentagram volta à lista.
  - **Redesigns com comparador:** Calendly, Amperos e The Linda Hall, com prints montados sobre #F2F1EE como os outros logos. O logo antigo da Calendly é o PNG do próprio site em 2020 (Wayback), com 230 px de largura, por isso sai menos nítido; o novo é o arquivo da Wikipedia em inglês. Os da Amperos foram recortados em 4x do topo do site antigo (amperoshealth.com, Wayback, agosto de 2025) e do atual (amperos.com, logo claro recolorido para o mogno da marca, #23120B). Os da Linda Hall são os SVGs do próprio site, o antigo pela Wayback (maio de 2026), escurecido de branco para #1A1A1A.
  - **Amazônia sem redesign:** o Julio mandou como rebranding, mas a FutureBrand diz que a região não tinha marca comum antes; ficou só em Branding, sem comparador. Lançada em abril de 2026 no site Visite a Amazônia (Propmark); outra notícia fala de lançamento na WTM Londres no fim de 2025, não conferido. O Leão de Prata em Design vem da Propmark; outras fontes falam em três Pratas (Design, Digital Craft e Industry Craft), só a de Design foi conferida.
  - **Calendly com ressalva:** o símbolo foi comparado a um vaso sanitário visto de cima quando saiu (Creative Bloq, 2021), e a Calendly lançou outra marca em agosto de 2026 (atribuída por fontes secundárias ao estúdio Smith & Diction, não conferido). O texto da obra diz as duas coisas.
  - **Autoria da Linda Hall:** o anúncio da biblioteca não nomeia o estúdio; a autoria vem do post do próprio Jekyll no Instagram (19 de junho de 2026) e do Rebrand Gallery.
  - **Prints manuais:** Arko Narrativo é a capa do projeto no Behance; Sanamekan é uma imagem do case no site da FUHA (o topo da página é um vídeo que a captura automática pega como um bloco laranja vazio), por isso a obra não tem `captura`. Amazônia e Purple Garden saíram da captura automática.
  - **País do cliente:** Purple Garden aparece como Estados Unidos porque pertence à Ingenio, de São Francisco.
- **2026-12-19, sai o AIM, AI Modernism of Kharkiv:** a pedido do Julio. Sai junto a Obys de `autoria.json`, que só assinava essa obra. Não havia print, cor nem comentário da prancheta presos a ela.
- **2026-12-19, Calendly trocada para a marca atual:** a pedido do Julio, o comparador agora vai do logo da Pentagram (2021, antes) para o logo que está no calendly.com (depois). A obra passa a ser o rebranding de 2026, do estúdio Smith & Diction, confirmado na Creative Bloq e na Fast Company; a Pentagram sai de `autoria.json`, porque não assina mais nenhuma obra.
  - **Prints:** o depois é o SVG do topo do calendly.com (símbolo e nome são dois SVGs, montados com o mesmo espaço do site). O antes é o print que a obra já tinha, feito do arquivo da Wikipedia em inglês.
  - **Link:** o estudo de caso do estúdio está no Medium, que bloqueia a leitura automática; o link da obra é a matéria da Creative Bloq, com o antes e o depois.
- **2026-12-19, oito marcas do Behance:** entram Affinity (Rob Clarke e Design by Twist, 2025), Peixôu (Bortoletto Studio, 2025), Apollo (Ensemble, 2025), Cactus (Jhonata Bastos, 2023), a identidade pessoal de Martin Naumann (2021), o café Sol (Anastasiya Boltah, 2025), Blue Coastal (Matheus Ferreira, 2023) e Globex (Obrazur Brands, 2024). O catálogo vai a 177 obras, e a estética Monoline ganha a primeira.
  - **Prints manuais:** o Behance devolve 403 para a captura automática, então os prints são recortes das imagens de cada projeto, e nenhuma das oito tem `captura`.
  - **Affinity com comparador:** o antes é o SVG do site antigo (affinity.serif.com, Wayback, agosto de 2025) e o depois, o do affinity.studio, os dois escurecidos de branco para #1A1A1A. A It's Nice That e a Creative Bloq confirmam que Rob Clarke fez o símbolo e o nome. O One Show de 2026 lista a Design by Twist com a Affinity, mas a página pede uma verificação da Cloudflare e não foi lida; por isso a obra está sem o selo Premiado.
  - **Blue Coastal na Flórida:** o texto do projeto fala em Inglaterra, mas o cartão e o papel timbrado trazem um endereço em Pensacola Beach, e o bluecoastal.com é de uma empresa de lá; o país ficou Estados Unidos. As cópias do Wayback de 2023 a 2026 mostram outros logos (uma tartaruga até julho de 2024, uma palmeira depois), então nada indica que a identidade tenha sido adotada. O ano é o do cabeçalho do projeto (fevereiro de 2023); o Behance publicou em fevereiro de 2024.
  - **Sol é projeto de estudo:** a própria página diz que é conceitual e de estudante. Tem o selo Autoral, e o texto diz que o café não existe.
  - **Clientes não confirmados fora do Behance:** Peixôu (o peixou.com.br é hoje um aplicativo de pesca sem relação), Cactus e Globex. Uma página posterior no Contra (novembro de 2025) mostra a identidade do Peixôu com outro nome e outra autoria; a do Bortoletto Studio é de julho de 2025.
  - **País da Globex:** é o do estúdio no Behance, porque o projeto não diz de onde é o cliente.
  - **Apollo:** entrou sem comparador, como branding; no mesmo dia ganhou o "antes" e a disciplina Redesign, pela regra dos rebrandings (abaixo).
- **2026-12-19, três redesigns com comparador:** a pedido do Julio, entram a marca do Olympique de Marseille (equipe interna e Leroy Tremblot, 2026), a do Airbnb (DesignStudio, hoje Further, 2014, Premiado e Clássico) e o logo da Starbucks (Terry Heckler, 1987, Clássico). O catálogo vai a 180 obras.
  - **Starbucks é 1987, não 1982:** o pedido dizia "71 para 82". A Creative Bloq, o Branding Journal e a página oficial datam de 1987 o logo que substituiu o de 1971; 1982 é o ano em que Howard Schultz entrou na empresa. A página oficial pede uma verificação da Cloudflare e só foi vista pelo resumo da busca; ela é o link da obra, como o Julio mandou. Os dois prints vêm das imagens da Creative Bloq (970 × 545), recortados no círculo e ampliados.
  - **Olympique de Marseille:** o escudo e as cores são da equipe do clube; o resto do sistema é da Leroy Tremblot, e o próprio estudo de caso da agência diz isso. O depois é o SVG do Wikimedia Commons, conferido com a bandeira mostrada em om.fr; o antes é o escudo de 2004, da Wikipedia em francês.
  - **Airbnb:** prata em Cannes e nos European Design Awards em 2015, conferidas nas páginas dos dois prêmios. O antes é o logo da Wikipedia em francês, redesenhado em tamanho maior e com o azul #00B0FF, que é o do airbnb.com de junho de 2014 no Wayback.
- **2026-12-19, todo rebranding entra em Redesign:** regra do Julio, registrada no §4.1. As obras que estavam só em Branding foram conferidas nas fontes, e seis ganharam a disciplina Redesign e o print do "antes": New Contemporaries, BackBIPOC, Born Social, Sanamekan, Apollo e Purple Garden. Os textos delas foram ajustados nas duas línguas.
  - **Origem dos "antes":** New Contemporaries é o site antigo (Wayback, dezembro de 2024); BackBIPOC, um quadro do vídeo do site de 2021 que está em laro.studio, com uma faixa bege embaixo para completar a altura; Born Social, o bornsocial.co.uk de julho de 2019 (Wayback); Sanamekan, o símbolo do site antigo (Wayback, maio de 2025) com o nome em Varela Round, a fonte do cabeçalho de lá; Apollo, o SVG do site de janeiro de 2025 (Wayback) no creme da marca; Purple Garden, o símbolo do purplegarden.co de dezembro de 2024 (Wayback), um arquivo de 199 px, por isso pequeno no quadro.
  - **Born Social ganha print:** o site atual recusa a captura automática, então o "depois" é a home arquivada em julho de 2021, o ano da obra.
  - **New Contemporaries:** a marca é de janeiro de 2025 e o site novo, de 2026; o ano da obra é o do site.
  - **BackBIPOC:** a abertura de cetim verde e o logo já existiam em 2021. O texto antigo dava a entender que eram de 2024; foi corrigido. A diferença no comparador é pequena.
  - **Ficam só em Branding, à espera do Julio:** Amazônia (não havia marca comum da região antes) e Sense (o ADC Awards chama de rebrand, mas a BUCK diz que criou a marca do zero, e nenhuma embalagem antiga foi encontrada).
  - **As demais ficam em Branding:** nenhuma fonte as chama de rebranding.
- **2026-12-19, mais oito marcas:** a pedido do Julio, entram em Redesign a Bolt (Koto, 2023), a Western Union (Love Street & Company e Darrin Crescenzi, 2023), a DMFA (Dawn, 2023), a Biobrush (EIGA Design, 2023, Premiado) e a MOUZ (EIGA Design, 2021, Premiado); em Branding, a Eat Curious (Fiasco Design, 2023), a House Of Wonders (EIGA Design, 2024) e a Birdie (Berik Yergaliyev, 2026). O catálogo vai a 188 obras.
  - **Prints manuais:** nenhuma das oito tem `captura`. Os "depois" são recortes das imagens dos estudos de caso; o da Bolt é o logo do manual da marca sobre o amarelo oficial (#E1FF00).
  - **Origem dos "antes":** Bolt é o SVG do bolt.com de setembro de 2022 (Wayback), no azul do site; Western Union, o logo de 2019 do Wikimedia Commons; MOUZ, a metade "antes" da imagem da própria EIGA; DMFA e Biobrush, os logos dos sites antigos (Wayback, maio de 2022 e novembro de 2021), pequenos e redesenhados em tamanho maior.
  - **Bolt, link do Koto:** a página do Behance que o Julio mandou não é do estúdio e só mostra o manual da marca; It's Nice That e Creative Boom creditam o Koto. O link da obra é o estudo de caso do Koto, e o Behance fica nas fontes.
  - **Eat Curious é marca nova:** foi mandada como rebranding, mas o Fiasco a chama de start-up e diz que criou a marca enquanto a empresa tomava forma; não há nome nem logo anterior. Fica em Branding, sem comparador.
  - **Prêmios conferidos:** Biobrush, Red Dot Brands & Communication Design 2023; MOUZ, Red Dot 2022, Corporate Design Preis 2022 e dois ouros no ADC alemão de 2022 (lista oficial em PDF). O "Bronce Award" que a EIGA mostra na House Of Wonders não diz de que prêmio é, então a obra fica sem o selo.
  - **Não confirmado:** a House Of Wonders aparece como Alemanha porque é o país do estúdio; nenhuma página diz de onde é o coletivo. A Birdie aparece como Portugal porque Berik Yergaliyev trabalha em Lisboa e as fotos do projeto são de lá; a cafeteria não foi encontrada fora do projeto.
  - **Domínios antigos:** o biobrush-berlin.com hoje é de outro site, sem relação, e o biobrush.de está à venda. Os links vão para a EIGA e para o Wayback.
- **2026-12-19, mais quatro obras:** a pedido do Julio, entram a marca da Amores (A4DH, 2024, Premiado), a do Embré (A4DH, 2026), a embalagem da Cuna Chocolate (Ali Mamdouh, 2025) e a marca do Heisman (Sibling Rivalry, 2026). O catálogo vai a 192 obras. Nenhuma tem `captura`: os prints são recortes das imagens de cada estudo de caso.
  - **Heisman em Redesign:** foi mandado como marca, mas é rebranding: o estúdio fala em evolução da marca, e o ContentGrip, em rebrand. Pela regra dos rebrandings, entra em Redesign, com comparador. O "antes" e o "depois" saem da página da Sibling Rivalry, que abre a animação do logo com o antigo; conferido com o cabeçalho do heisman.com de outubro de 2026 (Wayback).
  - **Embré, link da World Brand Design:** a obra não está no site nem no Behance da A4DH; a página da revista é do perfil do próprio estúdio e traz a ficha técnica.
  - **Amores:** prata no A' Design Award de 2025, conferida na página do prêmio. O estúdio data a obra de 2024; o lançamento foi em janeiro de 2025.
  - **Clientes não confirmados fora dos projetos:** Embré e Cuna.
- **2026-12-19, três revistas e saída da Ray Gun:** a pedido do Julio, sai a revista Ray Gun (com David Carson, que só tinha ela, e as piadas presas à obra) e entram em Design editorial as revistas Superinteressante (2017), WIRED (1993) e Galileu (2018). O catálogo vai a 194 obras. O grunge fica sem obra; os verbetes de grunge continuam citando a Ray Gun, porque ali ela é história do estilo.
  - **Superinteressante:** a obra é o Mapa Literário do Brasil, de julho de 2017, com o crédito impresso na página (design de Thales Molina, ilustração de Ricardo Davino). O prêmio Malofiej de 2002 aparece no texto como relato da própria revista e não dá o selo Premiado.
  - **WIRED:** é a primeira edição, de março de 1993. O crédito de John Plunkett e Barbara Kuhr vem da ficha do LACMA, que tem o exemplar no acervo, da Eye e do Eye on Design. O print junta duas fotos do LACMA, a capa e o sumário. A Eye fala em três National Magazine Awards nos anos 1990, mas a lista oficial desses anos não foi encontrada; a obra está sem o selo Premiado.
  - **Galileu em Redesign também:** o projeto de 2018 mostra a capa de 2015 ao lado da nova, e as duas viram o comparador. Os prêmios da SND e da SPD citados na Projética são do projeto de 2015, não deste. A seleção na Bienal da ADG só aparece no perfil do próprio designer, sem confirmação.
  - **Spotify Wrapped com print:** imagem oficial da edição de 2026, do newsroom do Spotify, que passa a ser o link da obra. O texto troca "todo dezembro" por "todo fim de ano", porque algumas edições saíram em novembro.
- **2026-12-19, Redheads:** a pedido do Julio, entra a marca dos fósforos australianos (Oliver Grace, 2026) em Redesign, Branding e Design de embalagem, com comparador. O catálogo vai a 195 obras, e o estilo internacional suíço ganha uma obra.
  - **O antes e o depois:** o Julio mandou duas imagens com as datas trocadas; a gravura da Retro Print Merchants é a versão antiga, e o arquivo do redheads.com.au, a de 2026. O antes usa a imagem de 1971 da linha do tempo do próprio site da marca, porque a da loja tem marca-d'água e selo de venda.
  - **Datas:** a linha do tempo do redheads.com.au dá Rupert Hing em 1946, Brian Sadgrove em 1971, a caixa vermelha em 1975 e um redesign em 2018, sem dizer quem o fez. A cabeleira em chama já estava no logo do site em 2024, um pouco diferente; a agência diz que a simplificou. Por isso o texto não diz que ela nasceu em 2026.
- **2026-12-19, termos no glossário:** a pedido do Julio, o glossário ganha a parte Termos (§4.4), com 73 verbetes a partir da lista dele, e 44 figuras. O que na lista era estilo foi para as estéticas.
  - **Seis estéticas novas, com verbete checado:** Abstracionismo, Steampunk, Metro Design, Estilo Disney, Estilo Pixar e Quadrinhos. São 161. Os outros movimentos e estilos da lista já tinham verbete.
  - **Definições da lista que foram corrigidas:** página espelhada (o que se espelha são as margens, não o conteúdo), linha de base (as pernas das letras passam dela), forca (não é kerning negativo), ajuste óptico (é automático, pela forma das letras), linha fina (é o texto abaixo do título, não um traço), rotogravura (gravada para dentro, não em relevo), sangria (vai para fora do corte; a margem de segurança, para dentro) e Metro (é do Windows Phone 7, de 2010, não do Windows 10).
  - **Código de barras:** a lembrança do Julio está em CMYK, RGB e Pantone, conferida na GS1 US: uma tinta só, escura, em fundo claro, nunca em quatro cores e nunca em vermelho.
  - **Artistas da lista fora dos verbetes:** os nomes e links do Behance que vieram junto dos estilos não entraram, à espera de decisão. Corporate Memphis costuma ser usado como crítica, e o verbete não deve colar o rótulo em ninguém.
- **2026-12-19, entrelinha dos títulos com acento:** em 44 títulos de duas linhas, acentos, cedilhas e vírgulas encostavam na outra linha. `caber()` (`src/lib/titulos.js`) agora abre a entrelinha só nesses títulos, com as medidas da própria fonte; os outros seguem em 0,86. Conferido em todas as páginas, de 360 a 1920 px: nenhum título encosta.
- **2026-12-20, quatro obras novas:** a pedido do Julio, entram Casa Esquina (Parche Brand Studio, Argentina), 30 anos da Waffle House grega (Luminous Design), Green Dynasty (Pinch & Punch, Bali) e EQUŌS (Jurr van Hout, projeto autoral). Os prints são imagens dos próprios estudos de caso, recortadas em 1600×1000 e sem alteração. O catálogo vai a 199 obras.
- **2026-12-20, Papercraft:** o verbete dizia que o origami japonês vem do século VI, e não há prova disso. Agora diz que a primeira menção escrita clara é de 1680 (poema de Ihara Saikaku), nas duas línguas.
- **2026-12-20, três obras novas:** a pedido do Julio, entram Garden Pizza (Requena Office), Toundra (LG2 e Nicolas Poulin) e Nimph (Julia Jay), esta também em Sintografia. As duas primeiras são rebrandings e entram em Redesign, com o "antes". O catálogo vai a 202 obras.
  - **Origem dos "antes":** Garden Pizza, o logo branco do site de dezembro de 2022 (Wayback) no verde-oliva daquele site; Toundra, o SVG do site de dezembro de 2022 (Wayback), em fundo branco.
  - **Ano da Garden Pizza:** o estudo de caso é de 2025, mas o site arquivado em novembro de 2024 já usava a marca nova. Vale 2024.
  - **Nimph e IA:** o que foi gerado (fundos, nome e slogans) e o que Julia Jay fez (letras, embalagem, 3D e telas) está declarado no próprio projeto, e o texto repete essa divisão.
- **2026-12-20, dois rebrandings novos:** a pedido do Julio, entram Pfizer (Team Design e Sabri Akın, 2021) e turismo de Taiwan (Bito e Keng-Ming Liu, 2024), os dois em Redesign, com o "antes". O catálogo vai a 204 obras.
  - **Origem dos "antes":** Pfizer, o oval de 2009 do Wikimedia Commons, em fundo branco; Taiwan, o logo de 2011 do Logos World, conferido com o do site oficial arquivado em março de 2024 (Wayback).
  - **Crédito da Pfizer:** o link é do Oniki, estúdio de Sabri Akın, mas o projeto foi feito no Team Design, e é assim que a página credita. Por isso o estúdio da ficha é o Team Design.
  - **Etiqueta azul em inglês:** o nome de arquivo da seleção (`arquivo`, em `src/lib/dados.js`) agora sai do endereço de cada idioma: `taiwan_tourism_for_review` em inglês, `turismo_de_taiwan_for_review` em português. Vale também para os dois filmes com título traduzido.
  - **Datas que ficaram de fora:** as fontes não concordam sobre quando nasceu o oval da Pfizer, então o texto não dá ano.
- **2026-12-20, ordem das obras:** a pedido do Julio, as obras mais novas aparecem no topo de todas as listas (Projetos, páginas do glossário, busca, mesa da home). As 204 que já estavam no site foram ordenadas pelo ano em que foram feitas, da mais recente para a mais antiga; no mesmo ano, vem antes a que entrou por último.
  - **Como funciona:** `src/data/projetos.json` vai da mais antiga para a mais nova, e `src/lib/dados.js` mostra ao contrário. **Obra nova entra na posição do ano dela**, depois das outras do mesmo ano (regra de 2026-12-22, a pedido do Julio; antes ia sempre para o fim do arquivo).
  - **Mesa da home:** abre na fileira das obras mais novas, que ficam por cima na pilha. Antes, as últimas a entrar ficavam nas fileiras de baixo.
- **2026-12-21, Pooch & Mutt:** a pedido do Julio, entra o rebranding da Pooch & Mutt (Robot Food, 2026), em Redesign, com o "antes". O catálogo vai a 205 obras. O link é o artigo da própria marca, que Julio mandou; o crédito vem da página do estúdio.
  - **Imagens:** o logo novo é a imagem de divulgação em alta publicada pela Transform (`origemPrint`); o antigo é o do Logos World, conferido com o que a marca mostra no artigo.
  - **O que ficou de fora:** só o Logos World credita as letras a Dan Foster, e nem o estúdio nem a marca confirmam. A data do logo antigo também não foi encontrada. The Grocer diz que Penny substitui Patch, mas a marca e o estúdio mostram as duas figuras no logo.
- **2026-12-21, Rove:** a pedido do Julio, entra o site da Rove (Rove, STOKT e Irene Feleo, 2026), em UI/UX & web design. O catálogo vai a 206 obras.
  - **Créditos:** vêm do Motionographer. A Rove fez a direção de arte do site e o movimento, o STOKT foi parceiro do site, e Irene Feleo colaborou no logotipo e no carimbo. Connor Linde contribuiu em partes da identidade, sem detalhe de quais, e por isso ficou fora da ficha.
- **2026-12-22, blocos sem texto:** a pedido do Julio, as grades de obras (Projetos, verbetes, disciplinas, "Na mesma prateleira") e a mesa da home mostram só a imagem. Disciplina, ano, nome e autoria descem num painel azul, do topo do bloco, no hover ou no foco.
  - **Saiu o modo lista de Projetos:** agora é tudo em grade. Um link antigo com `?v=lista` abre a grade. Na mesa da home, o botão "Ver em lista" virou "Ver em grade", e a etiqueta azul com o nome do arquivo ficou só na ficha da obra.
- **2026-12-22, Naive design:** a pedido do Julio, entra a estética Naive design, em Ilustração e traço, ao lado do Naïf. São 162. O verbete Naïf trata da arte dos pintores autodidatas; o Naive design, do desenho gráfico que imita a mão de criança por escolha.
  - **O que ficou de fora:** nenhuma fonte diz quando o estilo começou, então o verbete só diz que está em alta em meados dos anos 2020. As páginas da Adobe e da Kittl são de empresas que vendem ferramentas de design; servem para os sinais do estilo, não para números.
  - **Jolene:** a Creative Review fala em filha; Dezeen, Creative Bloq e Muse by Clios falam em filho de seis anos. O verbete segue a maioria e a Dezeen, que ouviu o dono do restaurante.
  - **Obras com a estética:** Sol, Clara Kirkpatrick, Round and Round e The Find.
- **2026-12-22, nove marcas:** a pedido do Julio, entram Coca-Cola (1887), CBS (1951), Nike (1971), WWF (1986), NBC (1986) e Fórmula 1 (2017), em Redesign e Branding, com o "antes", e Barbie (1959), PlayStation (1994) e Vaio (1996), só em Branding. O catálogo vai a 215 obras, cada uma na posição do seu ano.
  - **Imagens:** logos do Wikimedia Commons, da Wikipédia e do Logos World, centrados sobre `#F2F1EE`; a origem do logo de cada ficha está em `origemPrint`. Os "antes" vêm do Logos World (Coca-Cola e WWF), da Wikipédia e do Commons (`Blue_ribbon_sports_logo.png`, `1979_NBC_logo.svg` e `F1_logo.svg`) e do pharis-video.com (CBS). As páginas do Fandom que Julio mandou ficam atrás de uma verificação do Cloudflare e não foram lidas.
  - **Datas:** a lista dizia WWF 1896, mas o WWF é de 1961 e a versão da Landor é de 1986. A lista dizia NBC 1985; a rede e a maioria das fontes dão a apresentação em maio de 1986, e a Wikipédia fala em primeiro uso em agosto de 1985. Na Coca-Cola, a empresa conta a história a partir de 1886, e o registro da marca declara o uso desde junho de 1887. Na Nike, as fontes divergem entre 1971 e 1972 para a troca de nome da empresa, por isso a ficha não dá essa data.
  - **Créditos:** as fontes não concordam sobre quem desenhou o logo da Barbie (Ruth Handler, Elliot Handler ou os dois), e o crédito ficou com a Mattel. Os nomes da equipe da Landor vêm do relato de Jerry Kuyper. Na Vaio, algumas fontes fracas citam outros nomes; ficou Teiyu Goto.
  - **Limites:** o "antes" da CBS é um quadro de TV pequeno (396×259), por isso aparece macio. O rosa do logo da Barbie é o do arquivo atual, um pouco diferente do de 1959.
- **2026-12-22, New Man:** a pedido do Julio, entra o logo da New Man (Raymond Loewy, 1969), em Branding, entre Barbie e Kodak. O catálogo vai a 216 obras. A versão é a preta, do Wikimedia Commons, como ele pediu, sobre o fundo dos outros logos.
  - **Ano e crédito:** o Logo Design Love e o Commons dizem 1969, o Logobook e o Creative Bloq dizem 1968, e a história no site da marca põe o logo na abertura de 1967, sem data própria. Ficou 1969, o ano que Julio deu, e a ficha conta a divergência. Todas as fontes creditam Raymond Loewy; o Logobook cita também o escritório, só pela sigla CEI, e por isso ele ficou fora do crédito.
  - **O ambigrama:** conferido no próprio arquivo, girado em 180 graus.
- **2026-12-22, Continental e Mister Cooper:** a pedido do Julio, entram o redesign da Continental (Peter Schmidt Group, 2013), em Redesign e Branding, com o "antes", e a marca da Mister Cooper (Johnson Banks e Rob Clarke, 2015), em Branding. O catálogo vai a 218 obras.
  - **Continental:** as duas imagens são da Wikipédia em alemão (`Continental-Logo.svg` e `Continental_AG_logo.svg`), cada uma com o seu fundo original. A data do logo antigo não foi confirmada: a história no site da empresa fala numa revisão de 1977, com outro texto no anel, por isso ele aparece só como "antes". A página do Fandom não foi lida.
  - **Mister Cooper:** logo oficial da página do estúdio, no rosa dela. O SVG do estúdio corta um pouco a borda direita e a de baixo; a área foi aberta para mostrar o desenho inteiro, sem mexer nas letras. O prêmio foi conferido na lista de vencedores.
- **2026-12-22, Guild of Food Writers:** a pedido do Julio, entra o logo da Guild of Food Writers (300million, 2006), em Branding. O catálogo vai a 219 obras.
  - **Imagem:** a inscrita no D&AD. Os vetores do LogoBook e do site da associação são versões redesenhadas, com pequenas falhas na curva, e ficaram de fora.
  - **Créditos:** a equipe vem da ficha do D&AD. O ano é o do prêmio e o do LogoBook; nenhuma fonte dá a data exata em que o logo foi feito.
- **2026-12-22, websites fora de Branding:** a pedido do Julio, 24 obras perdem a disciplina Branding e continuam no catálogo com as outras que já tinham. Branding fica com 59 obras. A regra está no §4.1.
  - **Quais:** Born Social, Graza, Boldly, Round and Round, Cotton, Sense, Moral, Peden + Munk, POV Budapest, Wright's Ferry Mansion, Native, backBIPOC, Kerstin Brueller, vitamins.studio, SEATED, Sage, A Unified Whole, CoParadiso, Casa Momo, New Contemporaries, The Find, Emily Durham, amitch.design e Rove.
  - **Graza e Sense** são marcas, mas a imagem delas é a tela do site; ficam em Design de embalagem, e voltam a Branding se a imagem passar a mostrar a marca.
  - **Ficam em Branding** Eat Curious e Sanamekan, que também têm site, porque a imagem mostra a marca na rua.
- **2026-12-22, três imagens novas em Branding:** a pedido do Julio, Charlie, Amazônia e Purple Garden trocam o print da página do estúdio, com menu, por uma imagem só da marca, tirada da mesma página.
  - **Charlie:** o outdoor. **Purple Garden:** a mesma arte de antes, no arquivo original. **Amazônia:** o logo, no último quadro do vídeo da FutureBrand, com o fundo verde estendido em cima e embaixo; o print antigo mostrava o título da página, não o logo.
  - As três perdem o campo `captura`, para `tools/capturar.mjs` não trazer o print da página de volta.
- **2026-12-23, quatorze logos:** a pedido do Julio, entram Playboy (1953), Jumpman (1988), MIT Media Lab (2014), Qantas (2016), Rotten Tomatoes (2018), Jetta e Elefante (2019), Kenvue e Mirá (2022), heybee (2023), Decathlon, Impossible e RSPCA (2024) e Caixa (2026). Oito são redesigns e têm "antes": MIT, Qantas, Rotten Tomatoes, Elefante, Decathlon, Impossible, RSPCA e Caixa. O catálogo vai a 233 obras.
  - **Interpretações da lista:** Qantas é a versão atual, de 2016; Jetta é a marca que a Volkswagen criou na China, não o carro; Elefante é o extrato de tomate, com a lata nova e a antiga lado a lado no comparador.
  - **Playboy:** só o coelho, que é o desenho de 1953. A palavra ao lado dele no arquivo da Wikipédia ficou de fora.
  - **Jumpman:** as fontes divergem no crédito. A Wikipédia dá o desenho a Peter Moore; o People's Graphic Design Archive, a Tinker Hatfield, sobre um esboço de Moore. Os dois aparecem, e o texto conta a divergência.
  - **Anos sem confirmação do autor:** o de heybee vem do cadastro dos produtos na loja da marca (outubro de 2023); o de Mirá, da divulgação do prédio (novembro de 2022). As páginas dos estúdios não trazem data.
  - **Impossible:** no logo normal não há garfo entre os dois S; ele só aparece na peça em que a JKR espelha o primeiro S. O texto diz isso.
  - **Prêmio:** só a RSPCA leva o selo, com o ouro e o prêmio principal de identidade do Brand Impact Awards de 2024. O iF da heybee não foi conferido.
  - **Imagens pequenas:** os "antes" de MIT e Rotten Tomatoes vêm da comparação da Brand New, de 1000 px de largura, e ficam um pouco macios. Os logos sem fundo próprio entram centrados em #F2F1EE ou em branco, igual ao par deles.
- **2026-12-23, catorze trabalhos do Behance:** a pedido do Julio, entram Good Grain (2017) e Condomz (2026), em Redesign, com o "antes"; Stop One. Stop Them All. (2014) e Destroying Nature Is Destroying Life (2016), em Publicidade; Systems / Layers II (2015) e South Beach IV (2018), em Fotografia; Milenaria Serpiente, L'ADN nº 7 e Welcome to the Jungle (2016) e L'ADN: The Brain (2019), em Design editorial; Vibe Pura, CHAT Café, Ubenuki e Vegna (2026), em Embalagem, Branding e Tipografia. O catálogo vai a 247 obras.
  - **Direitos:** o site do Matthias Heiderich pede autorização para usar as imagens; a obra está com crédito e link, e sai se ele pedir. As obras com licença CC BY-NC-ND aparecem inteiras, sem recorte.
  - **Vibe Pura:** a página não diz o ano do projeto; 2026 é o da publicação.
- **2026-12-23, duas disciplinas novas:** Publicidade (31), em Conteúdo & Social, e Tipografia (32), em Gráfico & Tipografia. São 32.
- **2026-12-23, a família Marca & Gráfico vira duas:** o Julio perguntou se não deveria ser só identidade visual ou branding. Como a família também guardava design gráfico e editorial, ela se divide em **Gráfico & Tipografia** (Graphics & type) e **Marca & Identidade visual** (Brand & visual identity). São 9 famílias.
- **2026-12-23, Blog:** nova seção no menu, com um post de boas-vindas (`src/blog/boas-vindas.pt.md` e `.en.md`). Os posts são arquivos Markdown em `src/blog/`, um por idioma, lidos por `src/lib/blog.js`. O primeiro post apresenta o site, quem faz e o nome: *good eye for* (ter olho para) e *eyeing* (estar de olho em), a ideia de o logo terminar a frase com a disciplina, e o uso irônico nas redes.
- **2026-12-23, bios:** as descrições de Julio e Tainá na página Sobre foram refeitas com os textos que o Julio mandou.
- **2026-12-23, treze times:** a pedido do Julio, entram os redesigns do Botafogo (1942), da Virtus.pro (2012), do Toronto Raptors e da G2 Esports (2015), da U.S. Soccer (2016), da Tailândia e da AVANGAR (2018) e do FC Nordsjælland (2019), com o "antes", e as marcas Renegades (2015), Team Liquid (2016), FURIA (2017), Austin FC e Inter Miami (2018). O catálogo vai a 260 obras.
  - **Sem autoria identificada:** Botafogo, Virtus.pro e AVANGAR. O crédito diz isso, e o nome fica em `organizacoes`, de `src/data/autoria.json`, para não virar uma pessoa. O veto da página Sobre passou a dizer: crédito duvidoso fica de fora e, quando ninguém registrou quem fez, a ficha avisa.
  - **Botafogo:** o "antes" é o escudo do Botafogo Football Club, de 1904 a 1942. O arquivo "Botafogo Futebol Clube" do Wikimedia Commons é de outro clube, de Ribeirão Preto.
  - **Toronto Raptors:** o "antes" é o dinossauro na versão de 2008, sem o roxo.
  - **Team Liquid:** a versão adotada em 2016 é um refino do logo de 2010; entra só em Branding, como o Julio pediu.
  - **Renegades:** o crédito vem do portfólio da dinoDESIGNS no Logopond. O ano é o do registro mais antigo que encontramos.
  - **AVANGAR:** o logo de 2017 foi recortado de uma arte de partida, porque não há arquivo limpo.
- **2026-12-23, livros:** a pedido do Julio, entram *Logo Design Love* (David Airey, 2009; no Brasil, *Design de logotipos que todos amam*, Alta Books), *The Shape of Things* (Vilém Flusser, 1999) e *Design for the Real World* (Victor Papanek, 1971). *Designing Brand Identity*, que também estava no pedido, já fazia parte. As duas estantes passam a ir do ano mais novo ao mais antigo. Não achamos edição brasileira do Papanek; a do Flusser não existe com esse recorte, mas parte dos ensaios está em *O mundo codificado*.
- **2026-12-23, Embraer, Nexo e Bar Clandestino:** a pedido do Julio, entram a marca da Embraer (1969, José Maria Ramis Melquizo), com a proporção usada até 2007, o Nexo Jornal (2016, Celso Longo e Daniel Trench com Renato de Almeida Prado e Luiza Peixe), em Design digital, e o Bar Clandestino (2018, Miligrama Design). O catálogo vai a 263 obras.
- **2026-12-23, Icon Aviation, Sesc, Moça Light e Machina&Manus:** a pedido do Julio, entram a marca da Icon Aviation (2017, Oz Estratégia + Design), hoje Voar Aviation, em Branding; o 44º Festival Sesc Melhores Filmes (2018, Daó e Pedro Veneziano), em Design editorial; as latas colecionáveis Moça Light (2018, Estúdio Maquinário), em Design de embalagem; e a coleção Machina&Manus (2018, Guto Indio da Costa para a San German), em Design de produto, que também recebe mobiliário. O catálogo vai a 267 obras.
- **2026-12-23, Oito viagens ao Brasil:** a pedido do Julio, entra a caixa de oito livros de Gustavo Piqueira, da Casa Rex (2017), em Design editorial. O catálogo vai a 268 obras.
- **2026-12-23, Guaraná Antarctica Internacional:** a pedido do Julio, entra o trabalho da Questtonó (2018), só em Design gráfico. O catálogo vai a 269 obras.
- **2026-12-23, Burle Type, Seres e Ekos Type:** a pedido do Julio, entram Burle Type (Tátil Design, 2018) e Ekos Type (Daniel Sabino, Blackletra, com a Tátil, 2019) em Tipografia, e Seres (FutureBrand, 2018) em Branding. Os anos de Burle Type e Seres são os que o Julio deu; as fontes mostram a fonte lançada em maio de 2019 e a marca lançada no começo de 2019, e as fichas dizem isso. O catálogo vai a 272 obras.
- **2026-12-23, Pomar Match:** a pedido do Julio, entra a linha Match do Pomar (Abracadabra, 2019), em Design de embalagem. É linha nova, sem "antes", por isso não entra em Redesign. O catálogo vai a 273 obras.
- **2026-12-23, Design de móveis:** nova disciplina (33), em Objeto & Ofício, a pedido do Julio. Entram Una (Stefano Marolla, 2016) e a Chaise Longue Machina&Manus (Guto Indio da Costa e Marcus Ribeiro, 2019), e a coleção Machina&Manus passa a ter também essa disciplina. Em Design editorial entra Uma travessia perigosa (Rafael Nobre, 2018). O catálogo vai a 276 obras.
- **2026-12-23, nove trabalhos e o Ranking:** a pedido do Julio, entram Descomplica Brand Expression (2015, só em Design gráfico), Grin Scooters (2018), Moka Clube (2019), Cuia e Nude (2020), Valo Hyperfoil (2022) e Pley by Ney (2025, só em Design de embalagem), e dois redesigns com antes e depois: Credicard (Itaú Design, 2019) e Voris (Skave, 2026). O catálogo vai a 285 obras. O ano e o crédito da Credicard são os que o Julio deu: nenhuma fonte aberta confirma, e uma foto de 2018 já mostra o logo novo num cartão. Nasce o Ranking, dentro de Pessoas porque o menu do celular já está cheio com seis itens.
- **2026-12-23, treze trabalhos, mascotes, prévia do glossário e blog:** a pedido do Julio, entram Kelpi, Natuterra, Sowl Rituais, Dogueiros e Astan Bike (2019), Mascotes Educate, Almanaque Tudum, Covidesigners, Elas no Congresso, Faces of Assassination e Tango (2020), A301 (2021) e Ameza (2025). Nasce a disciplina **Design de mascotes** (34), na família Imagem. O glossário ganha a prévia de um projeto no hover. O texto de boas-vindas do blog passa a ter a data em que o site foi ao ar, 2026-12-12, e fala do Ranking. O Elas no Congresso é de 2020, pelas fontes (o Julio tinha dito 2019). O catálogo vai a 298 obras.
- **2026-12-23, dezesseis trabalhos:** a pedido do Julio, entram a fonte do Canal Brasil, o universo da Nowall School, MAR Dry Gin e Retrato Sensorial (2020), Super Vegan (2020, redesign com antes e depois), Todes Telecom, a voz do abastece-aí, CAJU, Bacio di Latte, Cervejaria Capitosa e a cadeira Oscarina (2021), Ribon e a abertura de Que Seja Doce (2023), Nasce um país (2024), Snacks Fer e Bloom Coffee House (2025). O catálogo vai a 314 obras.
  - **Prêmios conferidos no catálogo oficial do Brasil Design Award de 2021:** Todes (p. 21), abastece-aí (p. 29), Canal Brasil (p. 40), Super Vegan (p. 122), Capitosa (p. 125) e MAR (p. 128). A Nude, que já estava no site, ganhou o selo pelo bronze em naming (p. 20).
  - **Sem selo de prêmio:** a CAJU, porque a prata que a página do projeto cita não aparece na seção de craft do catálogo de 2022 (p. 29 a 47), e o Tango, que não foi achado no de 2020.
  - **abastece-aí:** a única fonte aberta é o catálogo do prêmio; a imagem saiu dele.
- **2026-12-23, mais três:** Criacura e Eletromidia (2020, esta com antes e depois) e o box George Orwell (2021). A série 3Refs, da Criacura, aparece como ouro num site e como prata em outro, e não foi achada no catálogo oficial do prêmio: o texto diz só que levou medalha. O catálogo vai a 317 obras.
- **2026-12-23, mais quatro:** logo original do banco Neon (2016, autoria não identificada; não confundir com o redesign de 2025, da Ana Couto), Lyka (2021 estimado: o estudo de caso não traz data), Amassa (2022) e Petra (2026, com antes e depois). O catálogo vai a 321 obras.
- **2026-12-23, mais sete:** Bar Exquisito e SAPĖ (2021), A Queda de Satã, Casa Estação da Luz e Gato Pingado (2022), SP Invisível (redesign com antes e depois) e Cabulosa (2023). As medalhas foram conferidas nos catálogos oficiais do Brasil Design Award, em PDF, de 2022 e 2023. Exquisito é identidade nova de um bar que já existia, mas fica só em Branding, como Julio pediu. O portfólio de Leandro Strobel põe a Cabulosa em 2024; a marca saiu em maio de 2023. O catálogo vai a 328 obras.
- **2026-12-23, mais três:** Naveia (2020, embalagem e branding), Curitiba Jazz Sessions (2024, redesign com antes e depois) e o site da Asia (2024). O estúdio apresenta o Jazz Sessions como identidade nova, mas o cartaz de agosto de 2023 já trazia outro logo, então vale a regra do Redesign. A página da Programatório data a Asia de 2020; a agência nasceu em 2022 e o site foi ao ar em julho de 2024. Medalhas conferidas no catálogo de 2024 do Brasil Design Award, páginas 18, 111 e 114 do PDF. O catálogo vai a 331 obras.
- **2026-12-23, mais quatro sites:** Artefato (2024), Yo! Inglês (2025), Roof Studio e Pacific (2026), todos programados pela Programatório. A Yo! está em pausa desde setembro de 2026, então o print vem do Behance de quem ilustrou e o link leva à página da Programatório. O site da Pacific barra visitas automáticas: o print é um quadro do vídeo publicado pela Programatório, com o fundo creme estendido no topo, e o link também leva para lá. Medalhas conferidas nos catálogos do Brasil Design Award de 2025 (páginas 40 e 104 do PDF) e de 2026 (páginas 18, 33, 124 e 126). O PDF de 2026 tem outro nome de arquivo, `Catálogo BDA2026.pdf`. O catálogo vai a 335 obras.
- **2026-12-23, mais sete obras:** Sociedade Canina, da Petrikór (2024, `branding` e `ui-ux-web`), e, de 2025, Orná (`ilustracao-2d`, `design-de-embalagem` e `branding`), Mama Irene (`redesign`, com antes e depois), Banana Milk e Wigow (`design-de-embalagem`), Gira (`branding`) e o site da Eunice (`ui-ux-web`). Medalhas conferidas no catálogo do Brasil Design Award de 2025: Sociedade Canina (páginas 19, 22, 38, 104, 142 e 158 do PDF), Orná (39, 70 e 153), Mama Irene (55 e 160), Banana Milk (70 e 165), Wigow (20 e 72), Gira (86) e Eunice (105). O site da Eunice recusa acesso automático, então o print vem da página do Selográfico. O catálogo vai a 342 obras.
- **2026-12-23, mais vinte e nove obras:** a pedido do Julio, entram ABC australiana e Westpac (1974), Quiksilver (1983), Australian Made (1986) e Bluey (2018), todas em Redesign, com o "antes"; Bar Alto e Trópico Bar (2022); Simsi, Kaya, Colletivo, Café Girondino, Bellano, Ephigenia e Aconchego (2024); Last Laughs, A Colher de Pau, Papelito, Tipografia do Banco da Amazônia, Queijos Cremosos, Pubblico e Ladonia (2025); Outra Coisa, Say When, Rupty, Monstrynhos da Yorgus Kyds, Grama, Brizza, Obake e Revista Mote (2026). São doze redesigns com antes e depois. O catálogo vai a 371 obras.
  - **Créditos com ressalva:** nenhuma fonte aberta diz quem desenhou o logo da Bluey nem quem engrossou o traço da ABC em 1974; as fichas dizem isso. O bronze do Aconchego é da campanha do StudioBah, não da fonte. O bronze de Last Laughs no Clio Health é do texto. O ano do Bar Alto vem de um cartaz com a data de uma sexta-feira, 7 de outubro. A Rupty nasceu de um rebranding da Panela Pet, mas sem o logo antigo fica só em Branding e Embalagem.
- **2026-12-23, home mais leve:** a pedido do Julio, a mesa da home mostra 25 obras, e não o catálogo inteiro: as três com comentário do cliente mais as mais novas, no máximo quatro por disciplina principal (`NA_MESA` e `POR_DISCIPLINA`, em `src/views/Inicio.astro`). As imagens da mesa caem de 9,1 MB para 0,7 MB, e o HTML da página, de 513 KB para 253 KB. Os rótulos em `textos.js` falam de uma seleção de obras.
- **2026-12-23, quinze obras:** a pedido do Julio, o catálogo vai a 386.
  - **Quatro fontes em Tipografia:** Extenda, da Zetafonts (2018); Thunder, de Rajesh Rajput (2021); Offwall, de Fajar Ramadan para a Eotype Studio, e Rovekt, da Identitype (2026).
  - **Cinco campanhas em Publicidade:** Antes de tudo, São-Paulino (2013), Build the Future, da LEGO (2017), Mastercard Priceless (2019), Disney Nationality Archive (2025) e Home Is a Feeling (2026).
  - **Seis marcas em Branding:** Descript (2018), Paris 2024, da Graphéine (2019), Dope Sound (2020), Dogvita, CHOPPED e OFFBRiEF (2026). Dogvita e CHOPPED entram também em Mascotes, CHOPPED em Embalagem e OFFBRiEF em Ilustração 2D.
  - **O que não é trabalho oficial fica dito na ficha:** Paris 2024 é proposta não selecionada, e o título avisa; Home Is a Feeling não tem ligação com a IKEA; Dope Sound é conceito; Disney Nationality Archive é peça de concurso; a campanha do São Paulo consta como não aprovada no arquivo do clube. As imagens de Home Is a Feeling e as simulações da CHOPPED foram feitas com ajuda de IA, como os projetos declaram.
  - **Créditos e licenças:** a página da Offwall que chegou no pedido é uma republicação de outro perfil do Behance; a ficha aponta para a original. Obras com licença CC BY-NC-ND aparecem inteiras, só com o fundo estendido até a proporção do print.
- **2026-12-23, cinco obras:** a pedido do Julio, o catálogo vai a 391.
  - **Ilustração 2D:** Nike Sports Bra, de Camila Rosa com a agência Live (2021), e This Is Random #18, de Sebastian Cestaro (2026).
  - **Ilustração 3D:** Wicked Tales, de Tzeho Lai (2026), primeira obra do catálogo com a estética Estilo Pixar.
  - **Embalagem:** Real Company, do estúdio The Brand Side (2025).
  - **Branding:** Resystance, de Manu Lopes (2023). A ficha descreve o coletivo como o projeto o apresenta.
- **2026-12-23, categorias novas:** o Julio pediu as categorias, estéticas e termos que faltassem e mandou a lista de campos criativos do Behance, sem o que não for design, arte, motion ou vídeo. Entram 18 disciplinas (35 a 52), a família **Espaço** (Spaces, com arquitetura, interiores, paisagismo, exposições, cenografia e sinalização), 15 estéticas e 23 termos em três grupos novos do glossário (gêneros de fotografia, vídeo e movimento, interface e produto digital), todos com fontes. São 52 disciplinas em 10 famílias, 177 estéticas e 96 termos. Ficaram de fora culinária, arranjos de flores, maquiagem, música, educação, programação, estilização de comida, artes cênicas, modelagem de passarela e escrita.
- **2026-12-23, obras nas categorias novas:** a disciplina principal de cada obra não muda; a nova entra no fim da lista. **Design de logotipo** só vale para obra cuja imagem é o próprio logo (70). Cartaz tem 7; Visualização de dados e Animação, 5 cada; Direção de arte, 3. As outras 13 seguem em curadoria. Das estéticas, Duotone tem 2 e ASCII art, Arte generativa, Afrofuturismo e Preto e branco têm 1 cada (Yann Calinski trocou Alto contraste por Preto e branco, porque o limite é de 3).
- **2026-12-24, portas da home:** a pedido do Julio, os quatro blocos (Projetos, Pessoas, Aprender, Glossário) perdem as imagens e ficam mais baixos: de 560 para 232 px no computador. No hover, o bloco fica azul e a pen tool traça o contorno, com o mesmo desenho do hero, agora em `src/lib/pena.js`. O cursor sobre eles é a caneta.
- **2026-12-24, linha da pen tool:** a pedido do Julio, na home o mouse desenha uma curva de bézier por onde passa (`src/components/Rastro.astro`). No mesmo dia ele pediu que apagasse um pouco antes: de 1,15 s para 0,8 s.
- **2026-12-24, cinco marcas de IA:** a pedido do Julio, o catálogo vai a 396.
  - **Branding:** Anthropic e Claude, da Geist (2023), com Ilustração 2D e a estética Naive Design. O símbolo laranja do Claude não aparece no estudo de caso da Geist e, por isso, não entra na ficha.
  - **Redesign, Branding e Design de logotipo:** Grok, de Jon Vio e Ari Sawyers (2025); Artificial Analysis (2026), sem designer no anúncio; OpenRouter, de Chris Toffoli com Julian Thayn (2026); e Qodo (2025), que entra também em Mascotes.
  - **Grok:** o antes é o logo do começo de 2025, que durou menos de três meses, e não o de 2023. A palavra fica no mesmo lugar nos dois prints, porque as letras são as mesmas.
  - **Qodo:** o nome é de setembro de 2024 e o tamanduá é de fevereiro de 2025. O antes é o logo da CodiumAI, tirado do vídeo do anúncio.
  - **Artificial Analysis:** os dois prints saem da animação oficial, com o fundo estendido.
- **2026-12-24, barra da mesa da home:** o Julio achou os três botões da mesa irrelevantes e difíceis de perceber. Eram cinza sobre cinza, pequenos e no canto. Viraram uma barra no centro, com botões cheios e grandes: amarelo, branco e azul. Em cima da barra, o cursor "arraste" some.
  - **Mais comentários do cliente:** de 3 para 25, um para cada obra da mesa, escritos em separado em PT e em EN (`src/data/piadas.js`). Obra nova que entra na mesa sem comentário próprio pega um da reserva. As três obras que ficam sempre na mesa passaram para `FIXAS`, em `src/views/Inicio.astro`.
  - **O botão agora faz algo que se vê:** abre os 25 balões em cascata e vira "Resolver todos", como nos comentários das ferramentas de design.
  - **"Ver em grade" virou "Ver todos os projetos em grade"** ("See all projects in a grid").
  - O aviso "25 obras na mesa" foi para o alto da mesa.
- **2026-12-24, Instagram no topo:** a pedido do Julio, o cabeçalho ganha o ícone azul do Instagram (@goodeyefor) depois de Sobre, em `src/layouts/Base.astro`. Quando o menu desce para a segunda linha, que já está cheia, o ícone fica na linha de cima, ao lado da busca. Abaixo de 350 px ele some.
  - **Menu do topo:** o logo e "Projetos" se sobrepunham em janelas de 1140 a 1200 px, já antes do ícone. O menu numa linha só agora começa em 1260 px.
- **2026-12-24, idioma do navegador:** a pedido do Julio, quem abre o endereço principal com o navegador em português vai direto para `/pt/`. Só a home em inglês faz isso (script no `<head>` de `src/layouts/Base.astro`); as outras páginas abrem no idioma do link, e a navegação dentro do site não troca nada. Vale o primeiro idioma da lista do navegador. O clique em EN ou PT fica guardado (`localStorage`, item `idioma`) e vale mais que o navegador.
- **2026-12-24, política de privacidade:** a pedido do Julio, página nova nos dois idiomas (`src/views/Privacidade.astro`), com link na linha de baixo do rodapé. O texto descreve só o que foi medido no site montado: nenhum cookie, três itens guardados no aparelho, GitHub Pages e Google Fonts recebendo o IP.
  - **Manter em dia:** se entrar estatística (Cloudflare, por exemplo), formulário, vídeo de fora ou outra coisa que guarde ou envie dados, a política muda na mesma publicação, com a data nova em `ATUALIZADA`.
  - **Contato:** o Sobre dizia que o canal de contato "entra antes do lançamento". Agora aponta para o Instagram, como a política.
- **2026-12-24, revisão de erros:** a pedido do Julio, o site inteiro foi revisado. O que mudou:
  - **Troca de página:** cada cartão tinha um nome de transição, e o navegador fotografava os 396 a cada clique em Projetos (vários segundos de tela parada). Agora o cartão só leva `data-print`, e o script de `src/layouts/Base.astro` dá o nome ao print clicado e, na volta, ao cartão de onde se veio. **Não voltar a pôr `transition:name` em cartão de lista.**
  - **Busca:** o título da obra vem primeiro e a autoria ocupa o que sobra (no celular, vai para baixo). As setas rolam a lista, Tab não sai da busca e Esc devolve o foco ao botão. O atalho aparece como "Ctrl K", ou "⌘K" nos aparelhos da Apple. De 1260 a 1339 px o atalho some, para o logo caber inteiro.
  - **Obra sem print:** a ficha dizia ao visitante para salvar o arquivo em `src/prints`. Agora diz que a imagem entra em breve.
  - **Teclado e toque:** na mesa da home, o foco leva a mesa até a obra; a prévia das listas aparece ao lado do item focado; o antes e depois deixa rolar a página com o dedo e aceita Home e End.
  - **Ícones:** a animação do menu no hover tinha sumido do `global.css`, e as setas de livros e redes não recebiam a classe (em ícone do lucide dentro de `.astro`, usar `className`).
  - **Cores:** o hover dos botões azuis ainda era do azul antigo; agora é `--color-selecao-clara` (`#3b8def`). Os contadores dos filtros perderam a transparência, por contraste.
  - **Dados:** clientes que faltavam em inglês, aspas e apóstrofos curvos em todos os textos, ponto e vírgula dentro das aspas em inglês (uso dos EUA), "gray" e "license", séculos em romano e "neon" em português. "Zé Victor Férrer" é a forma única (a do Behance dele). Selos acertados com o §4.5: sai "atual" de Bluey, Bar Alto e Trópico Bar; entra "autoral" em Monument Valley, Cuphead, Aconchego e Grama, e "brasil" em Havaianas × Adhemas; Monument Valley ganha a fonte do prêmio.
  - **Comentário da Brizza** na mesa da home trocado a pedido do Julio: "Por que tem caixa de pizza guardada como disco?".
- **2026-12-24, busca do Google:** a pedido do Julio.
  - **Mapa do site:** `src/pages/sitemap.xml.js` gera `/sitemap.xml` com todas as páginas dos dois idiomas; obra, verbete ou post novo entra sozinho. Página fixa nova entra ao ser incluída em `src/i18n/rotas.js`. `public/robots.txt` aponta para ele. O 404 e os endereços antigos ficam de fora.
  - **Descrição curta das obras:** antes era a ficha inteira, com até 1.080 letras. Agora `src/lib/resumo.js` usa as primeiras frases inteiras da ficha, de 70 a 160 letras, e põe "Por Fulano, 2024." no fim quando cabe e o texto ainda não cita quem fez. Vale também para a prévia dos links nas redes.
  - **Campo `resumo`:** se a primeira frase da ficha é comprida ou curta demais, a ficha precisa de um `resumo` escrito à mão, em `projetos.json` e em `en/projetos.json`, cada idioma por si. **Sem ele o build falha e diz qual ficha é.** O resumo só diz o que a ficha já diz, com o nome da obra ou da marca. Em redesign, fala do trabalho novo: quando a ficha abre contando o logo antigo, escrever o resumo mesmo que o build não peça, senão o crédito no fim parece ser do antigo.
- **2026-12-24, dados estruturados e revisão de links:**
  - **JSON-LD:** `src/lib/ld.js` monta os dados (site, listas, obras, livros, verbetes, termos, disciplinas e o caminho até a página) e `src/layouts/Base.astro` escreve o `<script>`. Página nova passa `ld` e `passos` ao Base. O post do Blog e o Sobre continuam com o próprio bloco.
  - **404:** leva `noindex` e não tem mais endereço canônico.
  - **Dados:** o site de Clément Cases é de 2024 (página de Axel Durand). POV Budapest aponta para a página do projeto no estúdio COMET, porque o domínio da conferência saiu do ar.
- **2026-12-24, 55 logos do Logobook, glossário e links:** a pedido do Julio, o catálogo vai a 451.
  - **Logos:** 55 marcas em preto e branco, de 1950 a 2011, com o desenho que está no logobook.com (`origemPrint` aponta para a página de cada uma). O print segue o padrão dos logos: 1600 por 1000, fundo claro, desenho no centro. Todas em Branding e Design de logotipo; RCA e Shell também em Redesign, com "antes".
  - **Origem dos "antes":** RCA é o monograma do raio, do Wikimedia Commons (domínio público); Shell é a versão de 1961, do quadro de evolução do logohistories.com.
  - **Sem "antes":** Yellow Pages (não achamos quem usou a versão de David Airey) e Invesco (só há o logo da Amvescap em 181 px) ficam fora de Redesign.
  - **Nomes corrigidos em relação ao Logobook:** Square Kojimachi (lá, Sukuwall), Lof der Zoetheid (lá, Zoetheld) e Lippincott & Margulies como estúdio da RCA. Quando as fontes discordam do ano ou do cliente, a ficha diz.
  - **Campo novo `decada`:** com `"decada": true`, `ano` guarda o começo da década (1960) e o site mostra "anos 1960" ou "1960s". O JSON-LD não leva data nesse caso.
  - **Glossário:** entram Medianiz (Gutter) e Imagem sangrada (Full-bleed image), com figura; Sangria passa para Página e layout, ao lado de Margem. São 98 termos.
  - **Links externos:** links mortos ou errados de obras, fontes e dois livros trocados por páginas que abrem e dizem o que a ficha diz.
- **2026-12-25, povos originários e disciplinas à vista:** a pedido do Julio, o glossário ganha arte aborígene, arte maori, arte inca, arte maia e arte indígena brasileira, num grupo novo, **Povos originários** (Indigenous peoples), o 11º. São 182 estéticas.
  - **Obras:** entram treze, e o catálogo vai a 464: Murais de Bonampak, Urna funerária marajoara, Códice de Dresden, Quipu inca, Machu Picchu, Túnica de tocapus, Te Whare Rūnanga, Bandeira aborígene, Bandeira Tino Rangatiratanga, Wunala Dreaming, Te Ara I Whiti, Selva Mãe do Rio Menino e Kapewë Pukeni. Seis disciplinas que estavam vazias passam a ter obra: Belas artes, Arte urbana, Design têxtil, Design de superfície, Arquitetura e Paisagismo.
  - **Campo novo `epoca`:** data aproximada em texto, nos dois idiomas. Com ela, o JSON-LD não leva data.
  - **Campo novo `foto`:** quem fotografou, a licença e se a imagem foi recortada, porque as licenças Creative Commons pedem o crédito. A legenda da ficha mostra os três. As licenças aceitas estão em `licencas`, de `src/lib/dados.js`.
  - **Lista nova `povos`,** em `src/data/autoria.json`: créditos coletivos de obras antigas. Aparecem na ficha, mas não em Pessoas nem no Ranking.
  - **Datas discutidas:** a ficha do Códice de Dresden, a de Machu Picchu e a da Túnica de tocapus dizem quando as fontes discordam.
  - **Filtros de Projetos:** as disciplinas ficam à vista, em lista por área, na mesma ordem da página inicial (`ListaDeAreas`, em `src/islands/filtros.jsx`). Pessoas segue com os filtros de antes.
- **2026-12-25: Ombak Coffee**
  - **Obra:** entra uma, pedida pelo Julio, e o catálogo vai a 465: Ombak Coffee (2026, Playful Branding com a Kreativore, Indonésia), em `design-de-embalagem` e `naive-design`.
  - **Crédito:** Marco Muliyanto aparece na versão do projeto no Contra, e não na do Behance.
  - **Mesa da home:** comentário próprio em português e em inglês (`src/data/piadas.js`). Com a chegada dela, a CHAT Café saiu da mesa.
- **2026-12-26: publicidade**
  - **Obras:** entram 21, pedidas pelo Julio a partir de páginas do Lürzer’s Archive, e o catálogo vai a 486. Todas em `publicidade`, a única disciplina que ele indicou. Plastic Fish e Grinch x Coca-Cola entram também em `sintografia`, porque os autores dizem que usaram inteligência artificial.
  - **Datas:** valem as da agência ou de quem fez, quando diferem do Archive. Magnum e UOMO são de 2024, Heinz, Médicos Sem Fronteiras e o hospital de Montreal são de 2025, Plastic Fish é de 2024 e Pringles é de 2023.
  - **Imagens:** vêm da fonte original sempre que ela existe. Só do Archive vieram stc Camel, Grinch, Davivienda e Toggenburger. As duas últimas estão em baixa resolução (400 px, o que a página mostra a quem não assina) e por isso ficam menores, sobre um fundo liso.
  - **Easy24:** o texto da página do Archive descreve outro projeto e não foi usado.
  - **Sem piada:** Sensitive Content Exposed, Hay números que transforman al mundo e Pill Box Couch entraram em `semPiada`.
  - **Mesa da home:** entram Rock Radio Made in Curitiba, stc Camel, Easy24 e Grinch x Coca-Cola, com comentários próprios, e saem Home Is a Feeling, Site da Pacific, Site da Roof Studio, Redesign da Petra.
- **2026-12-26, um endereço por página:** a pedido do Julio, para o site ocupar menos espaço, o português deixa de ter páginas próprias em `/pt/` e passa a ir dentro de cada página, trocado pelo navegador (§8). Ele não precisa ser indexado.
  - **Tamanho:** de 2.335 para 835 páginas, e de 483 para cerca de 140 MB. O maior peso era a lista da busca, repetida em todas as páginas; ela agora é um arquivo por idioma.
  - **Páginas grandes:** Projetos e Pessoas mandam as listas empacotadas (`src/islands/tabela.js`), e os desenhos dos serviços entram uma vez só na página (`src/components/SimbolosServicos.astro`). Pessoas não usa mais o código `P-001`.
  - **Cursores:** saem do `<head>` para `/cursores.css`.
  - **Imagens:** só duas larguras no site todo, 760 e 1600.
  - **Privacidade:** a política diz que todas as páginas olham o idioma do navegador, e não só a inicial.
  - **Teste novo:** `npm run testar` abre o site montado nos dois idiomas e confere páginas, navegação, filtros, busca, botão de idioma e endereços antigos.
  - **Posts:** as legendas em português de `_social/` trocaram os links de `/pt/` pelos novos.
- **2026-12-26: mais duas de publicidade**
  - **Obras:** entram duas, pedidas pelo Julio a partir do Lürzer’s Archive, e o catálogo vai a 488: No Pain, No Fame (Ogilvy Health) e The X-tinction Timeline (McCann Germany, WWF Alemanha). As duas em `publicidade`.
  - **Datas:** o Archive diz 2024, mas as duas saíram em 2023 (outubro e julho), e vale o ano em que saíram.
  - **Imagens:** a primeira vem do Illusion CGI Studio; a segunda, do Famous Campaigns, em recorte do quadrado original.
  - **Selo Premiado:** a da WWF tem bronze no Effie da Alemanha (página da GWA) e em Cannes, os dois em 2024. Os três bronzes do PHNX da Ogilvy Health só aparecem na página do estúdio, então ela fica sem o selo.
  - **Sem piada:** The X-tinction Timeline entrou em `semPiada`.
