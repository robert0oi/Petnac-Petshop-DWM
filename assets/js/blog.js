/* PetNac | blog.js
   Blog: filtro por categoria, busca, "ver mais", leitura expansível e newsletter. */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var POR_PAGINA = 6;

  /* ---------- Lista de dicas ---------- */
  var lista = document.getElementById('blog-lista');
  if (lista) {
    var posts = Array.prototype.slice.call(lista.querySelectorAll('.post'));
    var botoes = document.querySelectorAll('.filtro[data-categoria]');
    var busca = document.getElementById('busca-blog');
    var status = document.getElementById('blog-status');
    var vazio = document.getElementById('blog-vazio');
    var maisBloco = document.getElementById('blog-mais');
    var maisBotao = document.getElementById('blog-mais-botao');
    var categoriaAtual = 'todos';
    var limite = POR_PAGINA;

    var normalizar = function (texto) {
      return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    };

    var atualizar = function () {
      var termo = normalizar(busca.value.trim());
      var correspondentes = posts.filter(function (post) {
        var daCategoria = categoriaAtual === 'todos' || post.dataset.categoria === categoriaAtual;
        var doTermo = termo === '' || normalizar(post.dataset.titulo).indexOf(termo) !== -1;
        return daCategoria && doTermo;
      });

      posts.forEach(function (post) { post.hidden = true; });
      correspondentes.slice(0, limite).forEach(function (post) { post.hidden = false; });

      var mostrados = Math.min(limite, correspondentes.length);
      vazio.hidden = correspondentes.length !== 0;
      maisBloco.hidden = correspondentes.length <= limite;
      status.textContent = 'Mostrando ' + mostrados + ' de ' + correspondentes.length + ' dicas.';
    };

    Array.prototype.forEach.call(botoes, function (botao) {
      botao.addEventListener('click', function () {
        categoriaAtual = botao.dataset.categoria;
        limite = POR_PAGINA;
        Array.prototype.forEach.call(botoes, function (outro) {
          outro.setAttribute('aria-pressed', outro === botao ? 'true' : 'false');
        });
        atualizar();
      });
    });

    busca.addEventListener('input', function () {
      limite = POR_PAGINA;
      atualizar();
    });

    maisBotao.addEventListener('click', function () {
      limite += POR_PAGINA;
      atualizar();
    });

    /* Leitura expansível de cada dica */
    Array.prototype.forEach.call(lista.querySelectorAll('.post__mais'), function (botao) {
      botao.addEventListener('click', function () {
        var texto = document.getElementById(botao.getAttribute('aria-controls'));
        var abrir = botao.getAttribute('aria-expanded') !== 'true';
        texto.hidden = !abrir;
        botao.setAttribute('aria-expanded', abrir ? 'true' : 'false');
        botao.textContent = abrir ? 'Fechar dica' : 'Ler dica';
      });
    });

    atualizar();
  }

  /* ---------- Newsletter ---------- */
  var form = document.getElementById('form-newsletter');
  if (form) {
    var retorno = document.getElementById('nl-retorno');

    var marcar = function (campo, idErro, mensagem) {
      document.getElementById(idErro).textContent = mensagem;
      campo.closest('.campo').classList.toggle('is-invalido', mensagem !== '');
      campo.setAttribute('aria-invalid', mensagem !== '' ? 'true' : 'false');
      return mensagem === '';
    };

    var campoNome = document.getElementById('nl-nome');
    var campoEmail = document.getElementById('nl-email');

    var validarNome = function () {
      return marcar(campoNome, 'nl-nome-erro', campoNome.value.trim().length < 2 ? 'Informe seu nome.' : '');
    };
    var validarEmail = function () {
      var valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campoEmail.value.trim());
      return marcar(campoEmail, 'nl-email-erro', valido ? '' : 'Informe um e-mail válido, como nome@dominio.com.');
    };

    campoNome.addEventListener('blur', validarNome);
    campoEmail.addEventListener('blur', validarEmail);

    form.addEventListener('submit', function (evento) {
      evento.preventDefault();
      var nomeOk = validarNome();
      var emailOk = validarEmail();

      if (!nomeOk || !emailOk) {
        retorno.textContent = '';
        (nomeOk ? campoEmail : campoNome).focus();
        return;
      }

      /* Envio simulado: não há servidor neste projeto de front-end. */
      retorno.textContent = 'Inscrição feita! Você vai receber as próximas dicas em ' + campoEmail.value.trim() + '.';
      form.reset();
      campoNome.removeAttribute('aria-invalid');
      campoEmail.removeAttribute('aria-invalid');
    });
  }
})();
