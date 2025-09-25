import { questions } from './JSON-data/alignment/questions.js';
import { alignmentDescriptions } from './JSON-data/alignment/aligment-description.js';

document.addEventListener('DOMContentLoaded', () => {  //Фрэймворк бы упростил это... 

    // --- DOM ЭЛЕМЕНТЫ ---
    const alignmentStartOptions = document.getElementById('alignment-start-options');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const manualSelectBtn = document.getElementById('manual-select-btn');

    const alignmentQuiz = document.getElementById('alignment-quiz');
    const quizQuestionText = document.querySelector('.quiz-question-text');
    const quizAnswersWrapper = document.querySelector('.quiz-answers-wrapper');

    const alignmentResult = document.getElementById('alignment-result');
    const alignmentResultText = document.getElementById('alignment-result-text');
    const alignmentResultDescription = document.querySelector('.alignment-result-description');
    const alignmentConfirmBtn = document.getElementById('alignment-confirm-btn');
    const alignmentChangeFromResultBtn = document.getElementById('alignment-change-from-result-btn');
    
    const alignmentManualSelect = document.getElementById('alignment-manual-select');
    const manualSelectForm = document.getElementById('alignment-manual-select');
    
    // Элемент для сообщения
    const messageOverlay = document.createElement('div');
    messageOverlay.id = 'message-overlay';
    messageOverlay.classList.add('is-hidden');
    document.body.appendChild(messageOverlay);


    // --- ДАННЫЕ ДЛЯ ВИКТОРИНЫ
    const isDebug = false;

    let currentQuestionIndex = 0;
    let scores = { law: 0, chaos: 0, good: 0, evil: 0 };


    // --- ФУНКЦИИ ---

    function showSection(section) {
        // Скрываем все секции, кроме нужной
        alignmentStartOptions.classList.add('is-hidden');
        alignmentQuiz.classList.add('is-hidden');
        alignmentResult.classList.add('is-hidden');
        alignmentManualSelect.classList.add('is-hidden');

        section.classList.remove('is-hidden');
    }

    function showMessage(message) {
        messageOverlay.textContent = message;
        messageOverlay.classList.remove('is-hidden');

        setTimeout(() => {
            messageOverlay.classList.add('is-hidden');
        }, 2000); // Сообщение исчезнет через 2 секунды
    }

    function showQuestion() {
        if (currentQuestionIndex < questions.length) {
            const currentQuestion = questions[currentQuestionIndex];
            quizQuestionText.textContent = currentQuestion.question;
            quizAnswersWrapper.innerHTML = ''; // Очищаем предыдущие ответы

            currentQuestion.answers.forEach((answer, index) => {
                const answerElement = document.createElement('button');
                answerElement.type = 'button'; // Устанавливаем тип "button"
                answerElement.classList.add('quiz-answer-btn');
                answerElement.textContent = answer.text;
                answerElement.dataset.answerIndex = index; 
                quizAnswersWrapper.appendChild(answerElement);
            });
        } else {
            // Если вопросы закончились, показываем результат
            calculateAlignment();
        }
    }

    function handleAnswerClick(event) {
        if (event.target.classList.contains('quiz-answer-btn')) {
            const selectedIndex = parseInt(event.target.dataset.answerIndex);
            const selectedAnswer = questions[currentQuestionIndex].answers[selectedIndex];
            
            // Добавляем очки
            scores.law += selectedAnswer.scores.law;
            scores.chaos += selectedAnswer.scores.chaos;
            scores.good += selectedAnswer.scores.good;
            scores.evil += selectedAnswer.scores.evil;
            
            if (isDebug) {
                console.log(`Текущие очки: Law=${scores.law}, Chaos=${scores.chaos}, Good=${scores.good}, Evil=${scores.evil}`);
            }

            currentQuestionIndex++;
            showQuestion();
        }
    }

    function calculateAlignment() {
        const lawVsChaosDiff = scores.law - scores.chaos;
        const goodVsEvilDiff = scores.good - scores.evil;

        let lawVsChaos = '';
        const neutralThreshold = 2; // можно настроить, чем больше число, тем легче получить "нейтральное". Хоть это мой костыль.

        if (Math.abs(lawVsChaosDiff) <= neutralThreshold) {
            lawVsChaos = 'Нейтрально-';
        } else if (lawVsChaosDiff > 0) {
            lawVsChaos = 'Законно-';
        } else {
            lawVsChaos = 'Хаотично-';
        }
        
        let goodVsEvil = '';
        if (Math.abs(goodVsEvilDiff) <= neutralThreshold) {
            goodVsEvil = 'нейтральный';
        } else if (goodVsEvilDiff > 0) {
            goodVsEvil = 'добрый';
        } else {
            goodVsEvil = 'злой';
        }

        let finalAlignment;
        // Особый случай для Истинно-нейтрального
        if (lawVsChaos === 'Нейтрально-' && goodVsEvil === 'нейтральный') {
            finalAlignment = 'Истинно-нейтральный';
        } else {
            finalAlignment = lawVsChaos + goodVsEvil;
        }

        alignmentResultText.textContent = finalAlignment.trim();

        const descriptionObject = alignmentDescriptions[finalAlignment.trim()];
        if (descriptionObject) {
            alignmentResultDescription.textContent = descriptionObject.description;
        } else {
            alignmentResultDescription.textContent = 'Описание не найдено.';
        }

        if (isDebug) {
            console.log(`Итоговое мировоззрение: ${finalAlignment.trim()}`);
            console.log(`Описание: ${descriptionObject.description}`);
        }

        showSection(alignmentResult);
    }


    // --- ОБРАБОТЧИКИ СОБЫТИЙ ---
    startQuizBtn.addEventListener('click', () => {
        showSection(alignmentQuiz);
        showQuestion();
    });

    manualSelectBtn.addEventListener('click', () => {
        showSection(alignmentManualSelect);
    });

    quizAnswersWrapper.addEventListener('click', handleAnswerClick);

    alignmentChangeFromResultBtn.addEventListener('click', () => {
        showSection(alignmentManualSelect);
    });

    alignmentConfirmBtn.addEventListener('click', () => {
        const selectedAlignment = alignmentResultText.textContent.trim();
        
        // Ищем соответствующую радиокнопку и отмечаем её
        const radioBtn = manualSelectForm.querySelector(`input[type="radio"][value="${selectedAlignment}"]`);
        if (radioBtn) {
            radioBtn.checked = true;
        }

        showMessage('Мировозрение принято!');
        showSection(alignmentManualSelect);
    });




    const tooltip = document.createElement('div');
    tooltip.classList.add('alignment-tooltip', 'is-hidden');
    document.body.appendChild(tooltip);

    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (event) => {
            const tooltipText = element.getAttribute('data-tooltip');
            tooltip.textContent = tooltipText;
            tooltip.style.left = `${event.clientX + 15}px`;
            tooltip.style.top = `${event.clientY + 15}px`;
            tooltip.classList.remove('is-hidden');
        });

        element.addEventListener('mouseleave', () => {
            tooltip.classList.add('is-hidden');
        });

        element.addEventListener('mousemove', (event) => {
            tooltip.style.left = `${event.clientX + 15}px`;
            tooltip.style.top = `${event.clientY + 15}px`;
        });
    });


    const alignmentMap = {  // Словарь. Очень удобно.
        "Законно-добрый": "LG",
        "Нейтрально-добрый": "NG",
        "Хаотично-добрый": "CG",
        "Законно-нейтральный": "LN",
        "Истинно-нейтральный": "TN",
        "Хаотично-нейтральный": "CN",
        "Законно-злой": "LE",
        "Нейтрально-злой": "NE",
        "Хаотично-злой": "CE"
    };

    alignmentConfirmBtn.addEventListener("click", () => {
        const resultText = alignmentResultText.textContent.trim();
        const value = alignmentMap[resultText];

        if (value) {
            const radio = document.querySelector(`input[name="alignment"][value="${value}"]`);
            if (radio) {
                radio.checked = true;
            }
        }
    });

    showSection(alignmentStartOptions);
});
