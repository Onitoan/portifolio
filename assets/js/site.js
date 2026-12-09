(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = window.matchMedia('(max-width: 640px)');

  /* ---------- topo, progresso e botão de voltar ---------- */
  var top = document.querySelector('.top');
  var toTop = document.getElementById('topo');
  var bar = document.querySelector('.progress span');
  var ticking = false;
  var onScroll = function () {
    var y = window.scrollY;
    if (top) top.classList.toggle('is-stuck', y > 8);
    if (toTop) toTop.classList.toggle('is-on', y > 600);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
    }
    ticking = false;
  };
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0 }); });

  /* ---------- menu mobile ---------- */
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('menu');
  var setMenu = function (open) {
    if (!nav) return;
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('menu-open', open);
  };
  if (burger && nav) {
    burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !e.target.closest('#menu') && !e.target.closest('.burger')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 820) setMenu(false); });
  }

  /* ---------- terminal que digita e apaga ---------- */
  var typed = document.getElementById('typed');
  if (typed && !reduce) {
    var phrase = typed.getAttribute('data-text') || typed.textContent;
    var n = 0, dir = 1;
    typed.textContent = '';
    var step = function () {
      n += dir;
      typed.textContent = phrase.slice(0, n);
      var wait = dir > 0 ? 95 : 45;
      if (n >= phrase.length) { dir = -1; wait = 1700; }
      else if (n <= 0) { dir = 1; wait = 550; }
      setTimeout(step, wait);
    };
    setTimeout(step, 900);
  }

  /* ---------- skills: entrada escalonada ---------- */
  document.querySelectorAll('.skills li').forEach(function (li, i) { li.style.setProperty('--i', i); });

  /* ---------- carrosséis com encaixe ---------- */
  var pad2 = function (v) { return (v < 10 ? '0' : '') + v; };
  document.querySelectorAll('.snap').forEach(function (snap) {
    var items = [].slice.call(snap.children);
    var meta = document.createElement('div');
    meta.className = 'snap-meta';
    meta.innerHTML = '<span class="snap-count mono" aria-hidden="true"></span><div class="snap-dots"></div>';
    snap.insertAdjacentElement('afterend', meta);
    var count = meta.querySelector('.snap-count');
    var dots = meta.querySelector('.snap-dots');
    var gut = function () { return parseFloat(getComputedStyle(snap).paddingLeft) || 0; };

    items.forEach(function (it, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Ir para o item ' + (i + 1) + ' de ' + items.length);
      b.addEventListener('click', function () {
        snap.scrollTo({ left: items[i].offsetLeft - gut(), behavior: reduce ? 'auto' : 'smooth' });
      });
      dots.appendChild(b);
    });

    var last = -1;
    var update = function () {
      if (snap.scrollWidth <= snap.clientWidth + 2) return;
      var base = snap.getBoundingClientRect().left + gut();
      var best = 0, bd = Infinity;
      items.forEach(function (it, i) {
        var d = Math.abs(it.getBoundingClientRect().left - base);
        if (d < bd) { bd = d; best = i; }
      });
      if (snap.scrollLeft + snap.clientWidth >= snap.scrollWidth - 4) best = items.length - 1;
      if (best === last) return;
      last = best;
      items.forEach(function (it, i) { it.classList.toggle('is-active', i === best); });
      [].forEach.call(dots.children, function (d, i) {
        d.classList.toggle('is-on', i === best);
        if (i === best) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
      count.textContent = pad2(best + 1) + ' / ' + pad2(items.length);
      if (best > 0) snap.dataset.moved = '1';
    };
    var raf = 0;
    snap.addEventListener('scroll', function () {
      if (!raf) raf = requestAnimationFrame(function () { raf = 0; update(); });
    }, { passive: true });
    window.addEventListener('resize', function () { last = -1; update(); });
    window.addEventListener('load', function () { last = -1; update(); });
    update();

    /* dica de deslize: dá um empurrãozinho na primeira vez que aparece */
    if ('IntersectionObserver' in window && !reduce) {
      var hint = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (en) {
          if (!en.isIntersecting || !phone.matches) return;
          obs.unobserve(en.target);
          if (snap.scrollLeft > 4 || snap.dataset.moved) return;
          snap.style.scrollSnapType = 'none';
          snap.scrollTo({ left: 64, behavior: 'smooth' });
          setTimeout(function () { snap.scrollTo({ left: 0, behavior: 'smooth' }); }, 650);
          setTimeout(function () { snap.style.scrollSnapType = ''; }, 1500);
        });
      }, { threshold: 0.7 });
      hint.observe(snap);
    }
  });

  /* ---------- link ativo + reveal ---------- */
  var links = [].slice.call(document.querySelectorAll('.nav a[href^="#"]:not(.btn)'));
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.classList.remove('is-active'); });
          map[en.target.id].classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) spy.observe(s);
    });

    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px -24px 0px' });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('is-in'); });
  }
})();
