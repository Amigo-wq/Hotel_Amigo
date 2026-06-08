// Функция для переключения между экранами
function navigate(targetScreenId) {
    // Получаем все экраны
    const screens = document.querySelectorAll('.screen');
    
    // Скрываем все экраны удаляя класс active
    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    // Находим нужный экран и показываем его
    const targetScreen = document.getElementById(targetScreenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        // Прокручиваем страницу наверх при смене экрана
        window.scrollTo(0, 0); 
    }
}

// Функция обработки отправки формы
function submitForm(event) {
    event.preventDefault(); // Предотвращаем перезагрузку страницы
    
    // В реальном проекте здесь был бы код отправки данных на сервер.
    // Сейчас мы просто показываем уведомление об успехе.
    
    alert("Thank you! Your request has been successfully submitted.");
    
    // Очищаем форму
    document.getElementById('bookingForm').reset();
    
    // Возвращаем пользователя на главный экран
    navigate('main-screen');
}