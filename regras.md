# Regras — Portfólio Antonio Inácio

> Fase 1 e Fase 2 do plano de melhoria (branch `melhoria-awwwards`).
> Base: kit equivalente do reel de Daniel Ridieri + direção definida por Antonio em 06/12/2026.
> Nada aqui é a lista exata dos 22 links — ela segue trancada atrás de cadastro em ridieri.si/site.

## Posicionamento

- Tecnologia, dados e desenvolvimento de soluções empresariais.
- Não é um portfólio de programador tradicional.
- Conceito: **Stay Simple** — soluções inteligentes não precisam ser complicadas.
- Frase: "Entender o problema é o começo. Construir a solução é o que me move."

## Cores (extraídas do CSS atual — `assets/css/navigation.css`)

| Papel | Valor | Uso |
|---|---|---|
| Primária / acento | `rgb(65, 105, 225)` — `#4169E1` | Botões principais, destaques |
| Fundo escuro | `rgb(12, 12, 12)` — `#0C0C0C` | Fundo das seções escuras, hero |
| Superfície | `rgb(20, 20, 20)` — `#141414` | Fundos de cartões |
| Texto | `rgb(250, 250, 250)` — `#FAFAFA` | Texto principal |
| Texto secundário | `rgba(250, 250, 250, 0.72)` | Frases e descrições |
| Hover / acento claro | `rgb(127, 205, 230)` — `#7FCDE6` | Hover de links e botões |
| Borda sutil | `rgba(255, 255, 255, 0.452)` | Divisórias, borda do menu |
| Superfície translúcida | `rgba(196, 196, 196, 0.11)` | Fundos de cartões e do menu (com blur) |

Regras:
- Manter o fundo escuro como base; a cor primária azul continua sendo o acento.
- Contraste mínimo legível em texto sobre fundo escuro; nada de texto cinza claro demais.
- Não introduzir uma paleta nova sem revisar este arquivo primeiro.

## Tipografia (decidido na Fase 2)

- **Títulos:** Outfit, pesos 600–800. Substitui a fonte Press Start 2P, arcade/retro, que conflitava com o estilo sofisticado e minimalista.
- **Texto:** Inter, pesos 400–600. Substitui a fonte Quando, serifada, que era a base global do site.
- No máximo duas famílias. Nome no hero: Outfit 800.
- Manter o efeito de digitação do nome no hero; ele já existe (`writing.js`).

## Espaçamento e layout

- Base atual: `:root { font-size: 62.5% }` (1rem = 10px). Manter a escala.
- Seções com respiro generoso (o "Sobre mim" atual usa `14.4rem` de padding vertical — manter a ordem de grandeza, sem apertar).
- Largura máxima do conteúdo: `100rem` (`.centralizador` atual). Manter.
- Grid de projetos: cartões de `31rem` de largura, gap de ~`3rem`, centralizados.
- Hero: sem o recorte diagonal (`clip-path`) antigo; fundo escuro com brilho radial sutil em azul. Altura mínima de 100vh no desktop.
- Responsivo primeiro para celular: o menu mobile atual já usa hambúrguer e o hero empilha em telas menores — preservar esse comportamento.

## Raio, sombras e superfícies

- Botão principal: pill (`border-radius: 62px`, como o botão do LinkedIn atual). Botões secundários: pill com borda sutil, fundo transparente.
- Cartões de projeto: raio grande e suave (`2rem` atual).
- Sombras sutis apenas; nada de sombra pesada ou brilho exagerado.
- Menu fixo com `backdrop-filter: blur(10px)` e borda inferior sutil — manter.

## Movimento (implementado na Fase 4)

- ScrollReveal (`scroll.js`) continua para as seções, o desenho, Sobre mim, Projetos, Habilidades e rodapé.
- Anime.js 3.2.2 via CDN, em `assets/js/motion.js`: entrada do hero em sequência (fade + subida de 12px, 500–600ms), micro-interação de escala nos botões do hero e destaque das caixas de Habilidades com teclado (focus).
- O efeito de digitação do nome no hero continua (`writing.js`).
- O ScrollReveal do hero foi removido para não brigar com o Anime.js no mesmo elemento.
- Respeitar `prefers-reduced-motion`: o `motion.js` não anima nada nesse caso, e o CSS reduz durações para 0.01ms.

## Seções (estrutura atual — manter)

1. Home — apresentação + posicionamento.
2. Sobre mim — história extraída do texto do próprio Antonio, sem nada inventado.
3. Projetos — **só RocketLab e antonioRun**; os outros 4 cartões continuam "EM BREVE" (decisão de 06/12/2026; cartões criados na Fase 3).
4. Habilidades — HTML, CSS, JS, React, Git, GitHub, mais Python (Fase 5) e a linha de ferramentas: Excel avançado e VBA, IA e Cursor, BI, dashboards e Microsoft 365.
5. Contato / rodapé — e-mail, WhatsApp e LinkedIn atuais, sem alterar.

Experiência (Fase 5): seção nova com Michelin, empresa do segmento de locação (BI) e Guaracamp — Analista Comercial Pleno (atual). Sem datas, porque o texto do Antonio não as informa.

## O que NÃO copiar

- Não copiar layout, textos ou identidade visual de nenhum site de referência.
- Não usar template genérico de desenvolvedor.
- Não expor repositórios privados.
- Não mudar nome, e-mail, WhatsApp ou LinkedIn sem o Antonio pedir.

## Referências

Ver `referencias.md`. Prints de referência vão para `referencias/home/`, `referencias/menu/`, `referencias/rodape/` e `referencias/botao/`.
