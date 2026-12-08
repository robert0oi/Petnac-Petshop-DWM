/* PetNac | main.js
   Funções compartilhadas por todas as páginas: menu responsivo, newsletter e mapa. */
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

  // Abre o formulário de contato a partir de todos os links para a seção
  var contatoModal = document.getElementById('contato-modal');
  var abrirContato = document.querySelectorAll('a[href$="#contato"], [data-contato-abrir]');
  var fecharContato = document.querySelector('[data-contato-fechar]');
  if (contatoModal && fecharContato && typeof contatoModal.showModal === 'function') {
    var ultimoAcionadorContato = null;
    abrirContato.forEach(function (acionador) {
      acionador.addEventListener('click', function (evento) {
        evento.preventDefault();
        ultimoAcionadorContato = acionador;
        contatoModal.showModal();
      });
    });
    fecharContato.addEventListener('click', function () {
      contatoModal.close();
    });
    contatoModal.addEventListener('click', function (evento) {
      if (evento.target === contatoModal) { contatoModal.close(); }
    });
    contatoModal.addEventListener('close', function () {
      if (!ultimoAcionadorContato) { return; }
      if (menu && menu.contains(ultimoAcionadorContato) && botao && !window.matchMedia('(min-width: 70em)').matches) {
        botao.focus();
      } else {
        ultimoAcionadorContato.focus();
      }
    });
  }

  // Modal da newsletter
  var newsletterModal = document.getElementById('newsletter-modal');
  var abrirNewsletter = document.querySelector('[data-newsletter-abrir]');
  var fecharNewsletter = document.querySelector('[data-newsletter-fechar]');
  if (newsletterModal && abrirNewsletter && fecharNewsletter && typeof newsletterModal.showModal === 'function') {
    abrirNewsletter.addEventListener('click', function () {
      newsletterModal.showModal();
    });
    fecharNewsletter.addEventListener('click', function () {
      newsletterModal.close();
    });
    newsletterModal.addEventListener('click', function (evento) {
      if (evento.target === newsletterModal) { newsletterModal.close(); }
    });
    newsletterModal.addEventListener('close', function () {
      abrirNewsletter.focus();
    });
  }

  // Campo de data: impede escolher um dia que já passou
  var camposData = document.querySelectorAll('[data-minimo-hoje]');
  if (camposData.length) {
    var hoje = new Date();
    var iso = hoje.getFullYear() + '-' +
      String(hoje.getMonth() + 1).padStart(2, '0') + '-' +
      String(hoje.getDate()).padStart(2, '0');
    camposData.forEach(function (campo) { campo.setAttribute('min', iso); });
  }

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
