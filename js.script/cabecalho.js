const botaoMenu = document.querySelector('.alternar-menu');
const navegacao = document.getElementById('navegacao-site');

function mostrarMenu(aberto) {
    navegacao.classList.toggle('aberta', aberto);
    botaoMenu.setAttribute('aria-expanded', String(aberto));
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    botaoMenu.textContent = aberto ? '×' : '☰';
}

botaoMenu.addEventListener('click', () => {
    mostrarMenu(botaoMenu.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && botaoMenu.getAttribute('aria-expanded') === 'true') {
        mostrarMenu(false);
        botaoMenu.focus();
    }
});
