document.addEventListener('DOMContentLoaded', () => {
    // При загрузке страницы изначальная вкладка "Создание персонажа".
    const defaultRadio = document.querySelector('input[name="tab-switch"][value="character-creation"]');
    if (defaultRadio) {
        defaultRadio.checked = true;
    }

    // все радиокнопки для переключения вкладок
    const tabRadios = document.querySelectorAll('input[name="tab-switch"]');


    const heroSection = document.querySelector('.hero-section');
    const mainContainer = document.querySelector('.main-container');
    const characterSheet = document.querySelector('.character-sheet');
    const progressBar = document.querySelector('.progress-nav-menu');

    // Скрываем вкладку с листом персонажа при первой загрузке
    characterSheet.classList.add('is-hidden');

    tabRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            // Если выбрано "Создание персонажа"
            if (radio.value === 'character-creation') {


                heroSection.classList.remove('is-hidden');
                mainContainer.classList.remove('is-hidden');
                progressBar.classList.remove('is-hidden');


                characterSheet.classList.add('is-hidden');
            } 
            // Если выбрана вкладка "Лист персонажа"
            else if (radio.value === 'overview') {


                heroSection.classList.add('is-hidden');
                mainContainer.classList.add('is-hidden');
                progressBar.classList.add('is-hidden');


                characterSheet.classList.remove('is-hidden');
            }
        });
    });
});


//Переписал полностью, ибо изначально выглядело страшно)