// Fase 4 — Anime.js, movimentos sutis.
// Mantém ScrollReveal e o efeito de digitação. Respeita prefers-reduced-motion:
// se o usuário prefere movimento reduzido (ou se o Anime.js não carregar),
// nada é animado por aqui e o conteúdo aparece normalmente.
(function () {
  var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduzMovimento || typeof anime === 'undefined') return

  // Entrada do hero: fade + subida suave, em sequência.
  anime.timeline({ easing: 'easeOutQuad' })
    .add({ targets: '.descricao', opacity: [0, 1], translateY: [12, 0], duration: 600 })
    .add({ targets: '.hero-frase', opacity: [0, 1], translateY: [12, 0], duration: 600 }, '-=400')
    .add({ targets: '.hero-tag', opacity: [0, 1], duration: 500 }, '-=400')
    .add({ targets: '.hero-acoes', opacity: [0, 1], translateY: [12, 0], duration: 600 }, '-=350')

  // Micro-interação nos botões do hero.
  document.querySelectorAll('.hero-acoes a, .hero-acoes .linkedin').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      anime({ targets: el, scale: 1.04, duration: 250, easing: 'easeOutQuad' })
    })
    el.addEventListener('mouseleave', function () {
      anime({ targets: el, scale: 1, duration: 250, easing: 'easeOutQuad' })
    })
  })

  // Habilidades: o mesmo destaque do hover, agora também com teclado (focus).
  document.querySelectorAll('.skill-box').forEach(function (box) {
    box.addEventListener('focus', function () {
      anime({ targets: box, scale: 1.05, duration: 250, easing: 'easeOutQuad' })
    })
    box.addEventListener('blur', function () {
      anime({ targets: box, scale: 1, duration: 250, easing: 'easeOutQuad' })
    })
  })
})()
