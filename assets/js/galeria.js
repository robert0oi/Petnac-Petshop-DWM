/* PetNac | galeria.js
   Galeria de fotos: visualizador ampliado com navegação por botões e teclado. */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var links = Array.prototype.slice.call(document.querySelectorAll('.foto__link'));
  var visualizador = document.getElementById('visualizador');
  if (!links.length || !visualizador || typeof visualizador.showModal !== 'function') { return; }

  var imagem = document.getElementById('visualizador-imagem');
  var legenda = document.getElementById('visualizador-legenda');
  var contador = document.getElementById('visualizador-contador');
  var atual = 0;
  var origem = null;

  var mostrar = function (indice) {
    atual = (indice + links.length) % links.length;
    var link = links[atual];
    var miniatura = link.querySelector('img');
    imagem.src = link.getAttribute('href');
    imagem.alt = miniatura.alt;
    legenda.textContent = link.closest('.foto').querySelector('figcaption').textContent;
    contador.textContent = 'Foto ' + (atual + 1) + ' de ' + links.length;
  };

  links.forEach(function (link, indice) {
    link.addEventListener('click', function (evento) {
      evento.preventDefault();
      origem = link;
      mostrar(indice);
      visualizador.showModal();
    });
  });

  document.getElementById('visualizador-anterior').addEventListener('click', function () { mostrar(atual - 1); });
  document.getElementById('visualizador-proxima').addEventListener('click', function () { mostrar(atual + 1); });
  document.getElementById('visualizador-fechar').addEventListener('click', function () { visualizador.close(); });

  /* Fecha ao clicar fora da foto (no fundo escurecido) */
  visualizador.addEventListener('click', function (evento) {
    if (evento.target === visualizador) { visualizador.close(); }
  });

  /* Setas do teclado */
  visualizador.addEventListener('keydown', function (evento) {
    if (evento.key === 'ArrowLeft') { mostrar(atual - 1); }
    if (evento.key === 'ArrowRight') { mostrar(atual + 1); }
  });

  /* Devolve o foco à foto que abriu o visualizador */
  visualizador.addEventListener('close', function () {
    if (origem) { origem.focus(); }
  });
})();
