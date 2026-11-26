// Скрипт сайта «Медиастудия ТиЗВ»
// 1) подставляет текущий год в подвал,
// 2) помечает активный пункт меню.

document.addEventListener('DOMContentLoaded', function () {
    // текущий год в подвале
    var yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // активный пункт навигации по имени файла
    var page = window.location.pathname.split('/').pop() || 'index.html';
    var links = document.querySelectorAll('.site-nav a');

    for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href');
        links[i].classList.remove('active');
        if (href === page) {
            links[i].classList.add('active');
        }
    }
});
