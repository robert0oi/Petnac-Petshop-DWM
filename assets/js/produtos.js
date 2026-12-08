/* PetNac | produtos.js
   Página de produtos: filtro por categoria, busca, ordenação e abas do guia. */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- Vitrine: filtro, busca e ordenação ---------- */
  var lista = document.getElementById('vitrine-lista');
  if (lista) {
    var cartoes = Array.prototype.slice.call(lista.querySelectorAll('.produto'));
    var botoes = document.querySelectorAll('.filtro[data-categoria]');
    var busca = document.getElementById('busca');
    var ordem = document.getElementById('ordem');
    var status = document.getElementById('vitrine-status');
    var vazio = document.getElementById('vitrine-vazio');
    var categoriaAtual = 'todos';

    var normalizar = function (texto) {
      return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    };

    var atualizar = function () {
      var termo = normalizar(busca.value.trim());
      var visiveis = 0;

      cartoes.forEach(function (cartao) {
        var daCategoria = categoriaAtual === 'todos' || cartao.dataset.categoria === categoriaAtual;
        var doTermo = termo === '' || normalizar(cartao.dataset.nome).indexOf(termo) !== -1;
        var mostrar = daCategoria && doTermo;
        cartao.hidden = !mostrar;
        if (mostrar) { visiveis += 1; }
      });

      vazio.hidden = visiveis !== 0;
      status.textContent = 'Mostrando ' + visiveis + ' de ' + cartoes.length + ' produtos.';
    };

    var ordenar = function () {
      var copia = cartoes.slice();
      if (ordem.value === 'menor') {
        copia.sort(function (a, b) { return parseFloat(a.dataset.preco) - parseFloat(b.dataset.preco); });
      } else if (ordem.value === 'maior') {
        copia.sort(function (a, b) { return parseFloat(b.dataset.preco) - parseFloat(a.dataset.preco); });
      } else if (ordem.value === 'nome') {
        copia.sort(function (a, b) { return a.dataset.nome.localeCompare(b.dataset.nome, 'pt-BR'); });
      }
      copia.forEach(function (cartao) { lista.appendChild(cartao); });
    };

    Array.prototype.forEach.call(botoes, function (botao) {
      botao.addEventListener('click', function () {
        categoriaAtual = botao.dataset.categoria;
        Array.prototype.forEach.call(botoes, function (outro) {
          outro.setAttribute('aria-pressed', outro === botao ? 'true' : 'false');
        });
        atualizar();
      });
    });

    busca.addEventListener('input', atualizar);
    ordem.addEventListener('change', ordenar);
    atualizar();
  }

  /* ---------- Abas do guia de rações ---------- */
  var grupo = document.querySelector('[data-abas]');
  if (grupo) {
    var abas = Array.prototype.slice.call(grupo.querySelectorAll('[role="tab"]'));

    var selecionar = function (aba, focar) {
      abas.forEach(function (item) {
        var ativa = item === aba;
        item.setAttribute('aria-selected', ativa ? 'true' : 'false');
        item.tabIndex = ativa ? 0 : -1;
        document.getElementById(item.getAttribute('aria-controls')).hidden = !ativa;
      });
      if (focar) { aba.focus(); }
    };

    abas.forEach(function (aba, indice) {
      aba.addEventListener('click', function () { selecionar(aba, false); });
      aba.addEventListener('keydown', function (evento) {
        var destino = null;
        if (evento.key === 'ArrowRight') { destino = abas[(indice + 1) % abas.length]; }
        if (evento.key === 'ArrowLeft') { destino = abas[(indice - 1 + abas.length) % abas.length]; }
        if (evento.key === 'Home') { destino = abas[0]; }
        if (evento.key === 'End') { destino = abas[abas.length - 1]; }
        if (destino) {
          evento.preventDefault();
          selecionar(destino, true);
        }
      });
    });

    selecionar(abas[0], false);
  }
})();
