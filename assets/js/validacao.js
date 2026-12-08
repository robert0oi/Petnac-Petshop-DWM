/* PetNac | validacao.js
   Valida formulários marcados com data-validar (contato e newsletter).
   Eventos usados: blur, focus, change, input e submit. */
(function () {
  'use strict';

  function mensagem(campo) {
    var v = campo.validity;
    if (v.valueMissing) {
      return campo.type === 'checkbox' ? 'Marque esta opção para continuar.' : 'Preencha este campo.';
    }
    if (v.typeMismatch) { return 'Digite um e-mail válido, como nome@email.com.'; }
    if (v.tooShort) { return 'Escreva pelo menos ' + campo.minLength + ' caracteres.'; }
    if (v.rangeUnderflow) { return 'Escolha uma data a partir de hoje.'; }
    if (v.stepMismatch) { return 'Escolha um horário fechado ou de meia em meia hora.'; }
    return '';
  }

  function validar(campo) {
    var texto = mensagem(campo);
    var area = campo.closest('.campo');
    var erro = area.querySelector('[data-erro]');
    area.classList.toggle('is-invalido', texto !== '');
    campo.setAttribute('aria-invalid', texto !== '' ? 'true' : 'false');
    erro.textContent = texto;
    return texto === '';
  }

  document.querySelectorAll('form[data-validar]').forEach(function (form) {
    var campos = form.querySelectorAll('input, select, textarea');
    var retorno = form.querySelector('[data-retorno]');

    campos.forEach(function (campo) {
      campo.addEventListener('blur', function () { validar(campo); });
      campo.addEventListener('change', function () { validar(campo); });
      campo.addEventListener('input', function () {
        if (campo.closest('.campo').classList.contains('is-invalido')) { validar(campo); }
      });
      // Ao focar, limpa a mensagem de sucesso anterior
      campo.addEventListener('focus', function () { retorno.textContent = ''; });
    });

    form.addEventListener('submit', function (evento) {
      evento.preventDefault();
      var primeiroErro = null;
      campos.forEach(function (campo) {
        if (!validar(campo) && !primeiroErro) { primeiroErro = campo; }
      });
      if (primeiroErro) { primeiroErro.focus(); return; }
      // Sem back-end: apenas simula o envio
      form.reset();
      retorno.textContent = form.getAttribute('data-sucesso');
    });
  });
}());
