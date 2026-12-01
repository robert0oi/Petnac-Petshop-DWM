/* PetNac | main.js
   Funções compartilhadas por todas as páginas: menu responsivo e mapa do rodapé. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  // Menu responsivo (botão visível apenas no celular)
  var botao = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');

  function alternarMenu(abrir) {
    botao.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    menu.classList.toggle('is-open', abrir);
  }

  if (botao && menu) {
    botao.addEventListener('click', function () {
      alternarMenu(botao.getAttribute('aria-expanded') !== 'true');
    });

    // Fecha ao escolher um link ou ao apertar Esc
    menu.addEventListener('click', function (evento) {
      if (evento.target.closest('a')) { alternarMenu(false); }
    });
    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape') { alternarMenu(false); botao.focus(); }
    });
  }

  // Mantém só um submenu aberto por vez
  var submenus = document.querySelectorAll('.site-nav__sub');
  submenus.forEach(function (atual) {
    atual.addEventListener('toggle', function () {
      if (!atual.open) { return; }
      submenus.forEach(function (outro) {
        if (outro !== atual) { outro.open = false; }
      });
    });
  });
  document.addEventListener('click', function (evento) {
    var alvo = evento.target;
    if (!(alvo instanceof Element)) { return; }
    submenus.forEach(function (atual) {
      if (atual.open && !atual.contains(alvo)) { atual.open = false; }
    });
  });

  // Mapa: o iframe só é criado quando a pessoa clica (economiza dados)
  var mapa = document.querySelector('[data-mapa]');
  if (mapa) {
    mapa.querySelector('button').addEventListener('click', function () {
      var quadro = document.createElement('iframe');
      quadro.src = mapa.getAttribute('data-mapa');
      quadro.title = 'Mapa com a localização da PetNac';
      quadro.loading = 'lazy';
      mapa.innerHTML = '';
      mapa.appendChild(quadro);
    });
  }
}());
