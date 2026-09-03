const botaoMenu = document.querySelector('#btn-menu');
const menu = document.querySelector('.nav');

botaoMenu.addEventListener('click', function () {
    menu.classList.toggle('ativo');

    const menuAberto = menu.classList.contains('ativo');
    botaoMenu.setAttribute('aria-expanded', menuAberto);
});