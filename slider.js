$(document).ready(function() {
    let currentIndex = 0;
    const slidesCount = $('.slide').length;

    function changeSlide(index) {
        if (index >= slidesCount) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = slidesCount - 1;
        } else {
            currentIndex = index;
        }
        const offset = -currentIndex * 33.3;
        $('.slides').css('transform', 'translateX(' + offset + '%)');
    }

    $('#nextBtn').click(function() {
        changeSlide(currentIndex + 1);
    });

    $('#prevBtn').click(function() {
        changeSlide(currentIndex - 1);
    });

    // Автоматичне гортання слайдів кожні 5 секунд
    setInterval(function() {
        changeSlide(currentIndex + 1);
    }, 5000);
});