$(document).ready(function() {
            $('.filter-btn').click(function() {
                // Зміна активного стилю кнопки
                $('.filter-btn').removeClass('active');
                $(this).addClass('active');

                // Отримуємо значення фільтру з атрибуту data-filter
                let filterValue = $(this).attr('data-filter');

                if (filterValue === 'all') {
                    // Показуємо всі картки з плавним ефектом (fadeIn)
                    $('.news-card').fadeIn(300);
                } else {
                    // Приховуємо всі картки
                    $('.news-card').hide();
                    // Плавно показуємо лише ті, які мають відповідний клас
                    $('.filter-' + filterValue).fadeIn(300);
                }
            });
        });