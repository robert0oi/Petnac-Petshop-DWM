/* PetNac | loja.js
   Filtro do catálogo das páginas da loja (Alimentação, Conforto e Brinquedos).
   Sem JavaScript, todos os itens continuam visíveis. */
(function () {
  'use strict';

  var botoes = document.querySelectorAll('.loja-filtro');
  var itens = document.querySelectorAll('[data-grupo]');
  var status = document.querySelector('[data-loja-status]');
  if (!botoes.length || !itens.length) { return; }

  function filtrar(grupo) {
    var visiveis = 0;
    itens.forEach(function (item) {
      var mostrar = grupo === 'todos' || item.getAttribute('data-grupo') === grupo;
      item.hidden = !mostrar;
      if (mostrar) { visiveis += 1; }
    });
    botoes.forEach(function (botao) {
      botao.setAttribute('aria-pressed', botao.getAttribute('data-filtro') === grupo ? 'true' : 'false');
    });
    if (status) {
      status.textContent = 'Mostrando ' + visiveis + ' de ' + itens.length + ' itens.';
    }
  }

  botoes.forEach(function (botao) {
    botao.addEventListener('click', function () { filtrar(botao.getAttribute('data-filtro')); });
  });

  // Permite abrir a página já filtrada, como brinquedos.html#passeio
  var inicial = window.location.hash.replace('#', '');
  var existe = Array.prototype.some.call(botoes, function (botao) {
    return botao.getAttribute('data-filtro') === inicial;
  });
  filtrar(existe ? inicial : 'todos');
}());
