/* PetNac | home.js
   Funcionalidades da página inicial: carousel de ofertas, contadores animados
   (Sobre nós), filtro e carousel das avaliações. */
(function () {
  'use strict';

  var reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Fundos do hero
  var fundosHero = document.querySelectorAll('.hero__fundo');
  if (fundosHero.length > 1 && !reduzirMovimento) {
    var fundoAtual = 0;
    window.setInterval(function () {
      fundosHero[fundoAtual].classList.remove('is-active');
      fundoAtual = (fundoAtual + 1) % fundosHero.length;
      fundosHero[fundoAtual].classList.add('is-active');
    }, 3000);
  }

  // 2. Carousel de ofertas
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

  // 3. Contadores animados (começam quando a seção aparece na tela)
  var numeros = document.querySelectorAll('[data-contar]');

  function contar(elemento) {
    var alvo = Number(elemento.getAttribute('data-contar'));
    if (reduzirMovimento) { elemento.textContent = alvo.toLocaleString('pt-BR'); return; }
    var inicio = null;
    function passo(agora) {
      if (inicio === null) { inicio = agora; }
      var progresso = Math.min((agora - inicio) / 1200, 1);
      elemento.textContent = Math.round(alvo * progresso).toLocaleString('pt-BR');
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

  // 4. Carrossel e filtro das avaliações (Todas, Produtos, Serviços)
  var botoes = document.querySelectorAll('.filtro');
  var cards = document.querySelectorAll('.avaliacao');
  var controles = document.querySelector('[data-avaliacoes-controles]');
  var anterior = document.querySelector('[data-avaliacoes-anterior]');
  var proximo = document.querySelector('[data-avaliacoes-proximo]');
  var status = document.querySelector('[data-avaliacoes-status]');
  var filtroAtual = 'todos';
  var paginaAtual = 0;

  function atualizarAvaliacoes() {
    var quantidadePorPagina = window.matchMedia('(min-width: 56em)').matches ? 3 :
      (window.matchMedia('(min-width: 36em)').matches ? 2 : 1);
    var filtradas = Array.prototype.filter.call(cards, function (card) {
      return filtroAtual === 'todos' || card.getAttribute('data-tipo') === filtroAtual;
    });
    var ultimaPagina = Math.max(Math.ceil(filtradas.length / quantidadePorPagina) - 1, 0);
    paginaAtual = Math.min(paginaAtual, ultimaPagina);

    cards.forEach(function (card) { card.hidden = true; });
    filtradas.slice(paginaAtual * quantidadePorPagina, (paginaAtual + 1) * quantidadePorPagina)
      .forEach(function (card) { card.hidden = false; });

    controles.hidden = filtradas.length <= quantidadePorPagina;
    anterior.disabled = paginaAtual === 0;
    proximo.disabled = paginaAtual >= ultimaPagina;
    status.textContent = filtradas.length ?
      'Mostrando ' + (paginaAtual * quantidadePorPagina + 1) + '-' +
        Math.min((paginaAtual + 1) * quantidadePorPagina, filtradas.length) +
        ' de ' + filtradas.length + ' avaliações' :
      'Nenhuma avaliação encontrada.';
  }

  if (controles && anterior && proximo && status) {
    atualizarAvaliacoes();
    anterior.addEventListener('click', function () {
      paginaAtual -= 1;
      atualizarAvaliacoes();
    });
    proximo.addEventListener('click', function () {
      paginaAtual += 1;
      atualizarAvaliacoes();
    });
    window.addEventListener('resize', atualizarAvaliacoes);
  }

  botoes.forEach(function (botao) {
    botao.addEventListener('click', function () {
      filtroAtual = botao.getAttribute('data-filtro');
      paginaAtual = 0;
      botoes.forEach(function (outro) {
        outro.setAttribute('aria-pressed', outro === botao ? 'true' : 'false');
      });
      if (controles && anterior && proximo && status) { atualizarAvaliacoes(); }
    });
  });

  // 5. Galeria: revelação dos cards ao rolar a página
  var fotosRevelar = document.querySelectorAll('[data-revelar]');
  if (reduzirMovimento || !('IntersectionObserver' in window)) {
    fotosRevelar.forEach(function (foto) { foto.classList.add('is-visivel'); });
  } else {
    var obsFotos = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) { entrada.target.classList.add('is-visivel'); obs.unobserve(entrada.target); }
      });
    }, { threshold: 0.15 });
    fotosRevelar.forEach(function (foto, i) {
      foto.style.transitionDelay = (i % 3) * 90 + 'ms';
      obsFotos.observe(foto);
    });
  }

  // 6. Galeria: lightbox com navegação por setas e teclado
  var abridores = document.querySelectorAll('.foto-card__abrir');
  var lightbox = document.getElementById('lightbox');
  if (abridores.length && lightbox) {
    var lbImg = lightbox.querySelector('[data-lb-img]');
    var lbLegenda = lightbox.querySelector('[data-lb-legenda]');
    var lbLista = Array.prototype.map.call(abridores, function (a) {
      return { href: a.getAttribute('href'), alt: a.querySelector('img').getAttribute('alt'), legenda: a.getAttribute('data-legenda') };
    });
    var lbAtual = 0;
    var lbOrigem = null;

    function lbMostrar(indice) {
      lbAtual = (indice + lbLista.length) % lbLista.length;
      lbImg.src = lbLista[lbAtual].href;
      lbImg.alt = lbLista[lbAtual].alt;
      lbLegenda.textContent = lbLista[lbAtual].legenda;
    }
    function lbAbrir(indice, origem) {
      lbOrigem = origem;
      lbMostrar(indice);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      lightbox.querySelector('[data-lb-fechar]').focus();
    }
    function lbFechar() {
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lbOrigem) { lbOrigem.focus(); }
    }

    abridores.forEach(function (a, i) {
      a.addEventListener('click', function (evento) { evento.preventDefault(); lbAbrir(i, a); });
    });
    lightbox.addEventListener('click', function (evento) {
      if (evento.target === lightbox) { lbFechar(); return; }
      var botao = evento.target.closest('button');
      if (!botao) { return; }
      if (botao.hasAttribute('data-lb-fechar')) { lbFechar(); }
      else if (botao.hasAttribute('data-lb-anterior')) { lbMostrar(lbAtual - 1); }
      else if (botao.hasAttribute('data-lb-proximo')) { lbMostrar(lbAtual + 1); }
    });
    document.addEventListener('keydown', function (evento) {
      if (lightbox.hidden) { return; }
      if (evento.key === 'Escape') { lbFechar(); }
      else if (evento.key === 'ArrowLeft') { lbMostrar(lbAtual - 1); }
      else if (evento.key === 'ArrowRight') { lbMostrar(lbAtual + 1); }
    });
  }

  // 7. Galeria: curtidas salvas no navegador
  var botoesFav = document.querySelectorAll('.foto-card__fav');
  var curtidas = {};
  try { curtidas = JSON.parse(window.localStorage.getItem('petnac-curtidas') || '{}'); } catch (erro) { curtidas = {}; }
  botoesFav.forEach(function (botao) {
    var id = botao.getAttribute('data-fav-id');
    var contador = botao.querySelector('[data-fav-count]');
    var base = Number(botao.getAttribute('data-fav-base') || 0);
    if (curtidas[id]) { botao.classList.add('is-ativo'); botao.setAttribute('aria-pressed', 'true'); }
    contador.textContent = base + (curtidas[id] ? 1 : 0);
    botao.addEventListener('click', function () {
      var ativo = botao.classList.toggle('is-ativo');
      botao.setAttribute('aria-pressed', String(ativo));
      curtidas[id] = ativo;
      contador.textContent = base + (ativo ? 1 : 0);
      try { window.localStorage.setItem('petnac-curtidas', JSON.stringify(curtidas)); } catch (erro) { /* armazenamento indisponível */ }
    });
  });
}());