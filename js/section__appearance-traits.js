import * as personalityTraits from './JSON-data/section__appearance-traits/personality-traits.js';
import * as ideals from './JSON-data/section__appearance-traits/ideals.js';
import * as bonds from './JSON-data/section__appearance-traits/bonds.js';
import * as flaws from './JSON-data/section__appearance-traits/flaws.js';
import * as appearance from './JSON-data/section__appearance-traits/appearance.js';
import * as biography from './JSON-data/section__appearance-traits/biography.js';

// Словарь для удобного доступа к данным
const dataModules = {
    'personality-traits': personalityTraits,
    'ideals': ideals,
    'bonds': bonds,
    'flaws': flaws,
    'appearance': appearance,
    'biography': biography
};

const slides = document.querySelectorAll('.roleplay-section__slide');
const prevBtn = document.querySelector('.nav-btn.prev-btn');
const nextBtn = document.querySelector('.nav-btn.next-btn');

let currentSlide = 0; // Значение по умолчанию

const isMobile = window.innerWidth <= 480; // Проверяем, если ширина экрана <= 480px

if (isMobile) {
    currentSlide = 1; // Если это телефон, начинаем со слайда с индексом 1
}

// 2. Функция для обновления видимости кнопок
const updateButtons = () => {
    // Определяем минимальный слайд в зависимости от устройства
    const minSlide = isMobile ? 1 : 0;
    
    // Если это минимальный слайд для устройства, скрываем кнопку "Назад"
    prevBtn.classList.toggle('is-hidden', currentSlide === minSlide);

    // Если это последний слайд, меняем текст кнопки
    if (currentSlide === slides.length - 1) {
        nextBtn.textContent = 'Завершить';
    } else {
        nextBtn.textContent = 'Далее';
    }
};

const goToSlide = (slideIndex, direction) => {
    if (slideIndex < 0 || slideIndex >= slides.length) return;

    slides[currentSlide].classList.remove('active');
    slides[currentSlide].classList.add(direction === 'next' ? 'to-left' : 'to-right');

    currentSlide = slideIndex;

    slides[currentSlide].classList.remove(direction === 'next' ? 'to-right' : 'to-left');
    slides[currentSlide].classList.add('active');

    updateButtons();
};

nextBtn.addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
        goToSlide(currentSlide + 1, 'next');
    } else {
        
        // Визуальные изменения
        nextBtn.textContent = 'Сохранение...'; 
        nextBtn.disabled = true;
        nextBtn.style.pointerEvents = 'none'; // Дополнительно отключаем клики

        // Имитация задержки в 2 секунды
        setTimeout(() => {
            // После "сохранения" меняем текст и цвет
            nextBtn.textContent = 'Готово!';
            nextBtn.style.backgroundColor = '#4CAF50';

        }, 2000); // 2000 миллисекунд = 2 секунды
    }
});

prevBtn.addEventListener('click', () => {
    nextBtn.textContent = 'Далее';
    nextBtn.disabled = false;
    nextBtn.style.backgroundColor = ''; // Сбрасываем цвет
    nextBtn.style.pointerEvents = 'auto'; // Включаем клики обратно
    
    goToSlide(currentSlide - 1, 'prev');
});

// 5. Логика для кнопки "А если..."
const generateIdeaButtons = document.querySelectorAll('.generate-idea-btn');

generateIdeaButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const slideElement = event.target.closest('.roleplay-section__slide');
        const fieldName = slideElement.dataset.field;
        const module = dataModules[fieldName];
        const outputElement = button.nextElementSibling;

        if (module && module.ideas) {
            const randomIdea = module.ideas[Math.floor(Math.random() * module.ideas.length)];
            
            outputElement.textContent = randomIdea;
            outputElement.classList.remove('is-hidden');
            
        } else {
            console.error(`Модуль для поля ${fieldName} не найден.`);
        }
    });
});

// Инициализируем состояние при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    // Начальный слайд
    slides[currentSlide].classList.add('active');
    updateButtons();
});