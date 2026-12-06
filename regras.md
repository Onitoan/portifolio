# Regras — Portfólio Antonio Inácio

> Fase 1 do plano de melhoria (branch `melhoria-awwwards`).
> Base: kit equivalente do reel de Daniel Ridieri + direção definida por Antonio em 06/12/2026.
> Nada aqui é a lista exata dos 22 links — ela segue trancada atrás de cadastro em ridieri.si/site.

## Posicionamento

- Tecnologia, dados e desenvolvimento de soluções empresariais.
- Não é um portfólio de programador tradicional.
- Conceito: **Stay Simple** — soluções inteligentes não precisam ser complicadas.
- Frase: "Entender o problema é o começo. Construir a solução é o que me move."

## Cores (extraídas do CSS atual — `assets/css/navigation.css`)

| Papel | Valor atual | Uso |
|---|---|---|
| Primária / acento | `rgb(65, 105, 225)` — `#4169E1` | Botões principais, destaques |
| Fundo escuro | `rgb(12, 12, 12)` — `#0C0C0C` | Fundo das seções escuras, hero |
| Texto | `rgb(250, 250, 250)` — `#FAFAFA` | Texto principal |
| Hover / acento claro | `rgb(127, 205, 230)` — `#7FCDE6` | Hover de links e botões |
| Borda sutil | `rgba(255, 255, 255, 0.452)` | Divisórias, borda do menu |
| Superfície | `rgba(196, 196, 196, 0.11)` | Fundos de cartões e do menu (com blur) |

Regras:
- Manter o fundo escuro como base; a cor primária azul continua sendo o acento.
- Contraste mínimo legível em texto sobre fundo escuro; nada de texto cinza claro demais.
- Não introduzir uma paleta nova sem revisar este arquivo primeiro.

## Tipografia

- **Atual (a mudar):** os `h2` usam a fonte Press Start 2P, fonte arcade/retro — conflita com o estilo sofisticado e minimalista definido por Antonio.
- **Direção:** tipografia moderna, sem serifa, com hierarquia clara — título grande no hero, títulos de seção menores e legíveis, texto corrido confortável.
- **Proposta a confirmar na revisão da Fase 1:** uma família moderna para títulos e outra (ou a mesma, com pesos diferentes) para texto — sem misturar mais de duas famílias.
- Manter o efeito de digitação do nome no hero; ele já existe (`writing.js`).

## Espaçamento e layout

- Base atual: `:root { font-size: 62.5% }` (1rem = 10px). Manter a escala.
- Seções com respiro generoso (o "Sobre mim" atual usa `14.4rem` de padding vertical — manter a ordem de grandeza, sem apertar).
- Largura máxima do conteúdo: `100rem` (`.centralizador` atual). Manter.
- Grid de projetos: cartões de `31rem` de largura, gap de ~`3rem`, centralizados.
- Responsivo primeiro para celular: o menu mobile atual já usa hambúrguer e o hero empilha em telas menores — preservar esse comportamento.

## Raio, sombras e superfícies

- Botão principal: pill (`border-radius: 62px`, como o botão do LinkedIn atual).
- Cartões de projeto: raio grande e suave (`2rem` atual).
- Sombras sutis apenas; nada de sombra pesada ou brilho exagerado.
- Menu fixo com `backdrop-filter: blur(10px)` e borda inferior sutil — manter.

## Movimento

- Manter o que já existe: ScrollReveal (`scroll.js`) e o efeito de digitação.
- Somar Anime.js apenas em movimentos sutis (entrada do hero, hover dos cartões).
- Durações curtas (200–400ms), sem animação que atrapalhe a leitura.
- Respeitar `prefers-reduced-motion`.

## Seções (estrutura atual — manter)

1. Home — apresentação + posicionamento.
2. Sobre mim — história extraída do texto do próprio Antonio, sem nada inventado.
3. Projetos — **só RocketLab e antonioRun**; os outros 4 cartões continuam "EM BREVE" (decisão de 06/12/2026).
4. Habilidades — HTML, CSS, JS, React, Git, GitHub (atualizar na Fase 5, com Python e TypeScript).
5. Contato / rodapé — e-mail, WhatsApp e LinkedIn atuais, sem alterar.

A seção "Experiência" está no direcionamento do Antonio como estrutura possível — decidir na Fase 5, não nesta fase.

## O que NÃO copiar

- Não copiar layout, textos ou identidade visual de nenhum site de referência.
- Não usar template genérico de desenvolvedor.
- Não expor repositórios privados.
- Não mudar nome, e-mail, WhatsApp ou LinkedIn sem o Antonio pedir.

## Referências

Ver `referencias.md`. Prints de referência vão para `referencias/home/`, `referencias/menu/`, `referencias/rodape/` e `referencias/botao/`.
