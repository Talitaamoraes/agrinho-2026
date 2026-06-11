// Botão "Saiba Mais" rola para a seção sobre
document.getElementById('saibaMais').addEventListener('click', () => {
    document.getElementById('sobre').scrollIntoView({ behavior: 'smooth' });
});

// Mensagem de confirmação no envio do formulário
document.getElementById('formContato').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Obrigado pelo contato! Responderemos em breve.');
    this.reset();
});
