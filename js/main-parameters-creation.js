// Ждем, пока весь HTML-документ будет загружен и проанализирован
document.addEventListener('DOMContentLoaded', () => {

    // Функция для обновления всех бонусов и модификатора в одной карточке
const updateAbilityCard = (abilityCard) => {
    const scoreElement = abilityCard.querySelector('.ability-card__score-score');
    const modifierElement = abilityCard.querySelector('.ability-card__modifier');
    const currentScore = parseInt(scoreElement.textContent);
    let modifier = Math.floor((currentScore - 10) / 2);
    modifierElement.textContent = modifier >= 0 ? `+${modifier}` : modifier;

    const skillsInCard = abilityCard.querySelectorAll('.ability-card__skill');
    const proficiencyBonus = 2;
    
    skillsInCard.forEach(skill => {
        const skillBonusElement = skill.querySelector('.ability-card__skill-total-bonus');
        const checkbox = skill.querySelector('input[type="checkbox"]');
        const numberField = skill.querySelector('.ability-card__custom-bonus-input');

        let totalBonus = modifier;

        // 1. Сначала добавляем бонус, если есть от предыстории
        if (skill.classList.contains("background-bonus")) {
            totalBonus += proficiencyBonus;
        }

        // 2. Затем, отдельно, добавляем бонус от чекбокса
        if (checkbox.checked) {
            const customBonusValue = parseInt(numberField.value);
            
            if (!isNaN(customBonusValue)) {
                totalBonus += customBonusValue;
            } else {
                totalBonus += proficiencyBonus;
            }
        }
        
        // Обновляем текст с итоговым бонусом
        skillBonusElement.textContent = totalBonus >= 0 ? `+${totalBonus}` : totalBonus;
    });
};

function updateBackgroundBonuses() {
    console.log("▶ Функция updateBackgroundBonuses вызвана");

    const select = document.getElementById("background-select");
    if (!select) {
        console.warn("⚠ Не найден элемент #background-select");
        return;
    }

    const selectedOption = select.options[select.selectedIndex];
    if (!selectedOption) {
        console.warn("⚠ Не выбрана опция предыстории");
        return;
    }

    console.log("✔ Выбрана опция:", selectedOption.textContent);

    let backgroundData = null;
    try {
        backgroundData = selectedOption.dataset.backgroundData
            ? JSON.parse(selectedOption.dataset.backgroundData)
            : null;
    } catch (err) {
        console.error("❌ Ошибка парсинга JSON в data-background-data:", err);
    }

    if (!backgroundData) {
        console.warn("⚠ Нет данных предыстории (backgroundData пустой)");
        return;
    }

    console.log("✔ Данные предыстории:", backgroundData);

    // --- Чистим старые бонусы и собираем уникальные карточки для обновления ---
    const cardsToUpdate = new Set();
    document.querySelectorAll(".ability-card__skills-list-container li").forEach(li => {
        const parentCard = li.closest('.ability-card');
        if (parentCard) {
            cardsToUpdate.add(parentCard);
        }
        li.classList.remove("background-bonus");
        if (li.dataset.tooltip && li.dataset.tooltip.startsWith("Бонус от предыстории")) {
            delete li.dataset.tooltip;
        }
    });

    if (!backgroundData.skills || !Array.isArray(backgroundData.skills)) {
        console.warn("⚠ У предыстории нет массива skills");
        // Обновляем все карточки, с которых сняли бонусы
        cardsToUpdate.forEach(card => updateAbilityCard(card));
        return;
    }

    // --- Проставляем новые бонусы ---
    backgroundData.skills.forEach(skillObj => {
        const skillName = skillObj.dataSkillId;
        const skillTitle = skillObj.title;

        console.log(`▶ Обрабатываю скилл: ${skillTitle} (${skillName})`);

        const skillElement = document.querySelector(
            `.ability-card__skills-list-container li[data-skill-id="${skillName}"]`
        );

        if (!skillElement) {
            console.warn(`⚠ Не найден элемент <li> для скилла: ${skillName}`);
            return;
        }

        skillElement.classList.add("background-bonus");
        skillElement.dataset.tooltip = `Бонус от предыстории: ${backgroundData.name} (${skillTitle})`;
        cardsToUpdate.add(skillElement.closest('.ability-card'));
    });

    cardsToUpdate.forEach(card => updateAbilityCard(card));

    console.log("Обновление бонусов завершено");
}

// Вешаем слушатель
document.getElementById("background-select")?.addEventListener("change", updateBackgroundBonuses);


    function clearAbillities () {
        const allAbilitySCores = document.querySelectorAll(`.ability-card__score-score`);
        const allAbilityCards = document.querySelectorAll(`.ability-card`);
        
        allAbilitySCores.forEach(score => {
            score.textContent = 8;
            // Очищаем все data-атрибуты связанные с бонусами
            delete score.dataset.tooltip;
            delete score.dataset.scoreBonus;
        });
        
        // Сбрасываем min/max значения для всех карточек
        allAbilityCards.forEach(card => {
            card.dataset.maxOfCounter = 15;
            card.dataset.minOfCounter = 8;
            updateAbilityCard(card);
        });
        
        // Снимаем все плавающие бонусы
        const allFloatingBonusCheckboxes = document.querySelectorAll('input[type="checkbox"][data-ability-type]');
        allFloatingBonusCheckboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
    }

    // --- СЛУШАТЕЛЬ КЛИКОВ ПО КНОПКАМ +/- ---
    const scoreButtons = document.querySelectorAll('.ability-card__score-button');
    scoreButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const abilityCard = event.target.closest('.ability-card');
            if (!abilityCard) return;

            const scoreElement = abilityCard.querySelector('.ability-card__score-score');
            let currentScore = parseInt(scoreElement.textContent);
            const buttonText = event.target.textContent.trim();

            const maxLimit = parseInt(abilityCard.dataset.maxOfCounter) || 15;
            const minLimit = parseInt(abilityCard.dataset.minOfCounter) || 8;

            if (buttonText === '+' && currentScore < maxLimit) {  
                currentScore++;
                
            } else if (buttonText === '-' && currentScore > minLimit) {
                currentScore--;
            }
            
            scoreElement.textContent = currentScore;
            
            // Обновляем tooltip если есть бонус
            const scoreBonus = scoreElement.dataset.scoreBonus;
            if (scoreBonus) {
                UpdateTooltip(scoreElement, parseInt(scoreBonus), currentScore);
            }
            
            updateAbilityCard(abilityCard);
        });
    });

    function generateSkillsForCard(abilityType, arrayOfSkills) {
        const abilityCard = document.querySelector(`.ability-card[data-ability-type="${abilityType}"]`);
        if (!abilityCard) return;

        const skillsListContainer = abilityCard.querySelector('.ability-card__skills-list-container');
        if (!skillsListContainer) return;
        
        skillsListContainer.innerHTML = '';
        
        for (let i = 0; i < arrayOfSkills.length; i++) {
            const newSkillItem = document.createElement('li');
            newSkillItem.classList.add('ability-card__skill');
            newSkillItem.dataset.skillId = arrayOfSkills[i].dataSkillId;
            
            newSkillItem.innerHTML = `
                <span class="ability-card__skill-name">${arrayOfSkills[i].title}</span>
                <div class="ability-card__proficiency-options">
                    <input type="checkbox" name="${arrayOfSkills[i].dataSkillId}-proficiency" value="proficient" data-tooltip="Бонус мастерства">
                    
                    <input type="number" class="ability-card__custom-bonus-input hidden" data-default-bonus="2" placeholder="2" value="2">
                </div>
                <span class="ability-card__skill-total-bonus">+0</span>
            `;
            
            // Добавляем новый элемент в DOM
            skillsListContainer.appendChild(newSkillItem);

            // --- КЛЮЧЕВОЕ ИСПРАВЛЕНИЕ: ДОБАВЛЕНИЕ СЛУШАТЕЛЯ СРАЗУ ---
            const checkbox = newSkillItem.querySelector('input[type="checkbox"]');
            checkbox.addEventListener('change', () => {
                updateAbilityCard(abilityCard);
            });

            const customBonusInput = newSkillItem.querySelector('.ability-card__custom-bonus-input');
            customBonusInput.addEventListener('input', () => {
                updateAbilityCard(abilityCard);
            });
            // --- КОНЕЦ ИСПРАВЛЕНИЯ ---
        }
        updateAbilityCard(abilityCard);
    }

    //Функция для подсветки "беслпатных"(от класса) checkbox-ов
    const classSelect = document.getElementById(`class-select`);
    
    classSelect.addEventListener(`change`, () => {

        //убираем green-glow
        removeGreenGlow();

        const selectedOption = classSelect.selectedOptions[0];
        const data = JSON.parse(selectedOption.dataset.classData); // общая data по классу

        const skillChoices = data.skillChoices;
        const skillsID = skillChoices.skillsID; // Все id нужных классов
        
        const allSkills = document.querySelectorAll(`.ability-card__skill`) //Все навыки
        console.log(allSkills)

        let allPressedCheckboxes = 0
        const maxPressCheckboxes = skillChoices.choose

        allSkills.forEach((element) => {
            if(skillsID.includes(element.dataset.skillId)) {
                const checkbox = element.querySelector('input[type="checkbox"]')
                checkbox.classList.add(`green-glow`)
                element.dataset.tooltip = "Бесплатный бонус от класса"
                checkbox.addEventListener(`change`,() => {
                    if(checkbox.checked) {
                        allPressedCheckboxes++
                    } else {
                        allPressedCheckboxes--
                    };
                    updateCounter()

                });
                
            }
        });

            function updateCounter() {
                const allCounters = document.querySelectorAll(`.skill-points-counter`);
                if(allPressedCheckboxes<maxPressCheckboxes) {
                    allCounters.forEach(element => {
                            element.classList.remove(`is-hidden`);
                            element.textContent = `Выбрано бесплатных бонусов: ${allPressedCheckboxes} из ${maxPressCheckboxes}`;
                    });
                }
                
                // Костыль №1: Сначала убираем свечение со ВСЕХ элементов
                removeGreenGlow(); 

                // Костыль №2: Если выбрано меньше, чем можно, то добавляем свечение обратно
                if (allPressedCheckboxes < maxPressCheckboxes) {
                    
                    // Получаем список навыков, которые могут быть "бесплатными"
                    const allSkills = document.querySelectorAll(`.ability-card__skill`);
                    const skillChoices = JSON.parse(classSelect.selectedOptions[0].dataset.classData).skillChoices;
                    const skillsID = skillChoices.skillsID;

                    // Проходимся по всем навыкам...
                    allSkills.forEach((element) => {
                        // ...и если ID навыка есть в списке "бесплатных"...
                        if (skillsID.includes(element.dataset.skillId)) {
                            const checkbox = element.querySelector('input[type="checkbox"]');
                            // ...то добавляем ему свечение обратно!
                            checkbox.classList.add(`green-glow`);
                        }
                    });
                } else {
                
                        allCounters.forEach(element => {
                            element.classList.add(`is-hidden`);
                            element.textContent = `Выбрано бесплатных бонусов: ${allPressedCheckboxes} из ${maxPressCheckboxes}`;
                        });
                }
            } 

            // Функции для удаления/добавления
            function removeGreenGlow() {
                const allGreenGlowElements = document.querySelectorAll(`.green-glow`);
                allGreenGlowElements.forEach(element => {
                    element.classList.remove(`green-glow`);
                });
            }

    })

    //Бонусы от рассы.
    const raceSelect = document.getElementById(`race-select`);

    raceSelect.addEventListener(`change`, () => {

        clearAbillities();

        const selectedOption = raceSelect.selectedOptions[0];
        const abilityScores = JSON.parse(selectedOption.dataset.abilityScores)

        console.log(abilityScores)
        
        const keys = Object.keys(abilityScores)

        const allAbilityCards = document.querySelectorAll(`.ability-card`);
        allAbilityCards.forEach(element => {
            const elementType = element.dataset.abilityType
           if(keys.includes(elementType)) {
            const scoreElement = element.querySelector(`.ability-card__score-score`)
                let currentScore = parseInt(scoreElement.textContent);
                currentScore += abilityScores[elementType]
                console.log(`бонус ${elementType} = ${currentScore}`)
                scoreElement.textContent = currentScore

                const closestAbilityCafd = scoreElement.closest(`.ability-card`)
                closestAbilityCafd.dataset.maxOfCounter = 15+abilityScores[elementType] //по правилам при создании не более 20, но оставим пространство для homerules. 
                closestAbilityCafd.dataset.minOfCounter = 8+abilityScores[elementType] //меняем максимум и минимум для счёткичика

                //Создание описания, для того что-бы было понятно откуда бонус
                UpdateTooltip(scoreElement,abilityScores[elementType],currentScore)
                //Зашью это, что-бы можно было легко обновлять
                scoreElement.dataset.scoreBonus = abilityScores[elementType]

                updateAbilityCard(closestAbilityCafd);
           }
        });
    })

    const allFloatingBonusCheckboxes = document.querySelectorAll('input[type="checkbox"][data-ability-type]');

    allFloatingBonusCheckboxes.forEach(checkbox => {
        console.log(`Добавлен обработчик для чекбокса (Тип: ${checkbox.dataset.abilityType})`);
        
        checkbox.addEventListener(`change`, (event) => {
            const changedCheckbox = event.target;
            const card = document.querySelector(`.ability-card[data-ability-type="${changedCheckbox.dataset.abilityType}"]`);

            if (card) {
                const scoreElement = card.querySelector(`.ability-card__score-score`);
                let currentScore = parseInt(scoreElement.textContent);
                const bonusValue = parseInt(changedCheckbox.dataset.customBonus);

                // текущий бонус от расы (если есть)
                const existingRaceBonus = parseInt(scoreElement.dataset.scoreBonus) || 0;
                
                if (changedCheckbox.checked) {
                    currentScore += bonusValue;
                    
                    // Общий бонус = бонус от расы + плавающий бонус
                    const totalBonus = existingRaceBonus + bonusValue;
                    scoreElement.dataset.scoreBonus = totalBonus;
                    
                    // Обновляем лимиты
                    card.dataset.maxOfCounter = 15 + totalBonus;
                    card.dataset.minOfCounter = 8 + totalBonus;
                    
                } else {
                    currentScore -= bonusValue;
                    
                    // Возвращаем к бонусу только от расы
                    scoreElement.dataset.scoreBonus = existingRaceBonus;
                    
                    // Обновляем лимиты
                    card.dataset.maxOfCounter = 15 + existingRaceBonus;
                    card.dataset.minOfCounter = 8 + existingRaceBonus;
                }
                
                scoreElement.textContent = currentScore;
                UpdateTooltip(scoreElement, parseInt(scoreElement.dataset.scoreBonus), currentScore);
                
                updateAbilityCard(card);

            } else {
                console.warn(`Карточка с типом ${changedCheckbox.dataset.abilityType} не найдена.`);
            }
        });
    });

    function UpdateTooltip (scoreElement, bonusValue, currentScore) {
        
        if(bonusValue === 0 || currentScore <= 8) {
            delete scoreElement.dataset.tooltip
        } else {
            scoreElement.dataset.tooltip = `бонус ${bonusValue}; Значение без бонуса: ${currentScore-bonusValue}`
        }
    }

    //Бонусы от предыстории
    const backgroundSelect = document.getElementById(`background-select`);
    

// --- Навыки Силы ---
generateSkillsForCard('strength', [
    {title: 'Спасбросок', dataSkillId: 'saving-throw-strength'},
    {title: 'Атлетика', dataSkillId: 'athletics'}
]);

// --- Навыки Ловкости ---
generateSkillsForCard('dexterity', [
    {title: 'Спасбросок', dataSkillId: 'saving-throw-dexterity'},
    {title: 'Акробатика', dataSkillId: 'acrobatics'}, 
    {title: 'Скрытность', dataSkillId: 'stealth'}, 
    {title: 'Ловкость рук', dataSkillId: 'sleight-of-hand'}
]);

// --- Навыки Телосложения ---
generateSkillsForCard('constitution', [
    {title: 'Спасбросок', dataSkillId: 'saving-throw-constitution'}
]);

// --- Навыки Интеллекта ---
generateSkillsForCard('intelligence', [
    {title: 'Спасбросок', dataSkillId: 'saving-throw-intelligence'},
    {title: 'Анализ/Расследование', dataSkillId: 'investigation'},
    {title: 'История', dataSkillId: 'history'},
    {title: 'Магия', dataSkillId: 'arcana'},
    {title: 'Природа', dataSkillId: 'nature'},
    {title: 'Религия', dataSkillId: 'religion'}
]);

// --- Навыки Мудрости ---
generateSkillsForCard('wisdom', [
    {title: 'Спасбросок', dataSkillId: 'saving-throw-wisdom'},
    {title: 'Проницательность', dataSkillId: 'insight'},
    {title: 'Внимательность/Восприятие', dataSkillId: 'perception'},
    {title: 'Уход за животными', dataSkillId: 'animal-handling'},
    {title: 'Выживание', dataSkillId: 'survival'},
    {title: 'Медицина', dataSkillId: 'medicine'}
]);

// --- Навыки Харизмы ---
generateSkillsForCard('charisma', [
    {title: 'Спасбросок', dataSkillId: 'saving-throw-charisma'},
    {title: 'Запугивание', dataSkillId: 'intimidation'},
    {title: 'Обман', dataSkillId: 'deception'},
    {title: 'Убеждение', dataSkillId: 'persuasion'},
    {title: 'Выступление', dataSkillId: 'performance'}
]);

});