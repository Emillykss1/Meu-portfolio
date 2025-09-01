// JS simples: pega dados do formulário de Contato e mostra um resumo.

document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('form button[type="button"]');
  if (!btn) return; 

  btn.addEventListener('click', function () {
    var nome     = (document.getElementById('nome')||{}).value || '';
    var email    = (document.getElementById('email')||{}).value || '';
    var assunto  = (document.getElementById('assunto')||{}).value || '';
    var pref     = document.querySelector('input[name="pref"]:checked');
    var novidades= document.querySelector('form input[type="checkbox"]');
    var msg      = (document.getElementById('mensagem')||{}).value || '';

    var resumo = 'Mensagem (exemplo):\n' +
      'Nome: ' + nome + '\n' +
      'E-mail: ' + email + '\n' +
      'Assunto: ' + assunto + '\n' +
      'Preferência: ' + (pref ? pref.value : '(não informado)') + '\n' +
      'Novidades: ' + (novidades && novidades.checked ? 'sim' : 'não') + '\n' +
      'Texto: ' + msg;

    localStorage.setItem('ultimaMensagem', resumo); // guarda no navegador
    alert(resumo + '\n\n(Formulário demonstrativo.)');
  });
});
