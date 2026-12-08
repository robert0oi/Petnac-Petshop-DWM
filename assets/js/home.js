/* PetNac | home.js
   Funcionalidades da página inicial: carousel de ofertas, contadores animados
   (Sobre nós) e filtro das avaliações. */
(function () {
  'use strict';

  var reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Carousel de ofertas
  var carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    var slides = carousel.querySelectorAll('.slide');
    var pontos = carousel.querySelectorAll('.carousel__ponto');
    var atual = 0;

    function mostrar(indice) {
      atual = (indice + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === atual);
      });
      pontos.forEach(function (ponto, i) {
        ponto.setAttribute('aria-current', i === atual ? 'true' : 'false');
      });
    }

    carousel.addEventListener('click', function (evento) {
      var botao = evento.target.closest('button');
      if (!botao) { return; }
      if (botao.getAttribute('data-acao') === 'anterior') { mostrar(atual - 1); }
      else if (botao.getAttribute('data-acao') === 'proximo') { mostrar(atual + 1); }
      else { mostrar(Array.prototype.indexOf.call(pontos, botao)); }
    });
  }

  // 2. Contadores animados (começam quando a seção aparece na tela)
  var numeros = document.querySelectorAll('[data-contar]');

  function contar(elemento) {
    var alvo = Number(elemento.getAttribute('data-contar'));
    if (reduzirMovimento) { elemento.textContent = alvo; return; }
    var inicio = null;
    function passo(agora) {
      if (inicio === null) { inicio = agora; }
      var progresso = Math.min((agora - inicio) / 1200, 1);
      elemento.textContent = Math.round(alvo * progresso);
      if (progresso < 1) { window.requestAnimationFrame(passo); }
    }
    window.requestAnimationFrame(passo);
  }

  if ('IntersectionObserver' in window && numeros.length) {
    var observador = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) { contar(entrada.target); obs.unobserve(entrada.target); }
      });
    }, { threshold: 0.6 });
    numeros.forEach(function (numero) { observador.observe(numero); });
  }

  // 3. Filtro das avaliações (Todas, Produtos, Serviços)
  var botoes = document.querySelectorAll('.filtro');
  var cards = document.querySelectorAll('.avaliacao');

  botoes.forEach(function (botao) {
    botao.addEventListener('click', function () {
      var filtro = botao.getAttribute('data-filtro');
      botoes.forEach(function (outro) {
        outro.setAttribute('aria-pressed', outro === botao ? 'true' : 'false');
      });
      cards.forEach(function (card) {
        card.hidden = filtro !== 'todos' && card.getAttribute('data-tipo') !== filtro;
      });
    });
  });
}());
