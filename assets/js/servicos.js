/* PetNac | servicos.js
   Página de serviços: data mínima, máscara de telefone e validação do agendamento. */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var form = document.getElementById('form-agendamento');
  if (!form) { return; }

  var retorno = document.getElementById('ag-retorno');
  var campoData = document.getElementById('ag-data');
  var campoTelefone = document.getElementById('ag-telefone');

  /* Data mínima: hoje (no fuso do navegador) */
  var hoje = new Date();
  var dataMinima = hoje.getFullYear() + '-' +
    String(hoje.getMonth() + 1).padStart(2, '0') + '-' +
    String(hoje.getDate()).padStart(2, '0');
  campoData.min = dataMinima;

  /* Máscara simples: (00) 00000-0000 */
  campoTelefone.addEventListener('input', function () {
    var digitos = campoTelefone.value.replace(/\D/g, '').slice(0, 11);
    var texto = digitos;
    if (digitos.length > 10) {
      texto = '(' + digitos.slice(0, 2) + ') ' + digitos.slice(2, 7) + '-' + digitos.slice(7);
    } else if (digitos.length > 6) {
      texto = '(' + digitos.slice(0, 2) + ') ' + digitos.slice(2, 6) + '-' + digitos.slice(6);
    } else if (digitos.length > 2) {
      texto = '(' + digitos.slice(0, 2) + ') ' + digitos.slice(2);
    }
    campoTelefone.value = texto;
  });

  /* Mostra ou limpa a mensagem de erro de um campo */
  var marcar = function (idErro, mensagem, campos) {
    var erro = document.getElementById(idErro);
    var recipiente = campos[0].closest('.campo');
    erro.textContent = mensagem;
    recipiente.classList.toggle('is-invalido', mensagem !== '');
    campos.forEach(function (campo) {
      campo.setAttribute('aria-invalid', mensagem !== '' ? 'true' : 'false');
    });
    return mensagem === '';
  };

  var validarTexto = function (id, idErro, mensagem) {
    var campo = document.getElementById(id);
    return marcar(idErro, campo.value.trim().length < 2 ? mensagem : '', [campo]);
  };

  var validadores = [
    function () { return validarTexto('ag-nome', 'ag-nome-erro', 'Informe seu nome.'); },
    function () {
      var campo = document.getElementById('ag-email');
      var valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campo.value.trim());
      return marcar('ag-email-erro', valido ? '' : 'Informe um e-mail válido, como nome@dominio.com.', [campo]);
    },
    function () {
      var digitos = campoTelefone.value.replace(/\D/g, '');
      var valido = digitos.length === 10 || digitos.length === 11;
      return marcar('ag-telefone-erro', valido ? '' : 'Informe o telefone com DDD.', [campoTelefone]);
    },
    function () { return validarTexto('ag-pet', 'ag-pet-erro', 'Informe o nome do pet.'); },
    function () {
      var campo = document.getElementById('ag-especie');
      return marcar('ag-especie-erro', campo.value === '' ? 'Selecione a espécie.' : '', [campo]);
    },
    function () {
      var campo = document.getElementById('ag-servico');
      return marcar('ag-servico-erro', campo.value === '' ? 'Selecione o serviço.' : '', [campo]);
    },
    function () {
      var opcoes = Array.prototype.slice.call(form.querySelectorAll('input[name="porte"]'));
      var marcada = opcoes.some(function (opcao) { return opcao.checked; });
      return marcar('ag-porte-erro', marcada ? '' : 'Selecione o porte do pet.', opcoes);
    },
    function () {
      var valor = campoData.value;
      var mensagem = '';
      if (valor === '') {
        mensagem = 'Escolha a data desejada.';
      } else if (valor < dataMinima) {
        mensagem = 'Escolha uma data a partir de hoje.';
      }
      return marcar('ag-data-erro', mensagem, [campoData]);
    },
    function () {
      var campo = document.getElementById('ag-horario');
      return marcar('ag-horario-erro', campo.value === '' ? 'Selecione o horário.' : '', [campo]);
    },
    function () {
      var campo = document.getElementById('ag-aceite');
      return marcar('ag-aceite-erro', campo.checked ? '' : 'Marque a autorização para podermos confirmar o agendamento.', [campo]);
    }
  ];

  /* Valida somente o campo que perdeu o foco (blur) */
  var porCampo = {
    'ag-nome': 0, 'ag-email': 1, 'ag-telefone': 2, 'ag-pet': 3,
    'ag-especie': 4, 'ag-servico': 5, 'ag-data': 7, 'ag-horario': 8
  };
  form.addEventListener('change', function () { retorno.textContent = ''; });
  Array.prototype.forEach.call(form.querySelectorAll('input, select'), function (campo) {
    campo.addEventListener('blur', function () {
      if (porCampo.hasOwnProperty(campo.id)) { validadores[porCampo[campo.id]](); }
    });
  });

  form.addEventListener('submit', function (evento) {
    evento.preventDefault();
    validadores.forEach(function (validar) { validar(); });
    var primeiroInvalido = form.querySelector('[aria-invalid="true"]');

    if (primeiroInvalido) {
      retorno.textContent = '';
      primeiroInvalido.focus();
      return;
    }

    /* Envio simulado: não há servidor neste projeto de front-end. */
    var nomePet = document.getElementById('ag-pet').value.trim();
    retorno.textContent = 'Pedido enviado! A equipe PetNac vai confirmar o horário de ' + nomePet + ' por telefone ou e-mail.';
    form.reset();
    Array.prototype.forEach.call(form.querySelectorAll('[aria-invalid]'), function (campo) {
      campo.removeAttribute('aria-invalid');
    });
    return resultados;
  });
})();
