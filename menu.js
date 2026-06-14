$(document).ready(function() {
    // Функція для відкриття меню
    $('#menuToggle').click(function() {
        $('#navMenu').addClass('open');
        $('#menuOverlay').addClass('active');
        $('body').css('overflow', 'hidden'); // Блокуємо прокрутку сайту під меню
    });

    // Функція для закриття меню
    function closeMenu() {
        $('#navMenu').removeClass('open');
        $('#menuOverlay').removeClass('active');
        $('body').css('overflow', 'auto'); // Повертаємо прокрутку сайту
    }

    // Закриваємо при кліку на хрестик
    $('#menuClose').click(closeMenu);

    // Закриваємо при кліку на темне тло навколо меню
    $('#menuOverlay').click(closeMenu);
});