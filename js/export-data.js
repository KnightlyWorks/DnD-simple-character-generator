const isDebug = false;
 
/**
 * Собирает все данные о персонаже с веб-страницы.
 * @returns {object} Объект, содержащий все собранные данные.
 */
export function collectData() {
    const characterName = document.getElementById('name-input').value;

    const classSelect = document.getElementById(`class-select`);
    const selectedClassOption = classSelect.options[classSelect.selectedIndex];
    let classData = {};
    if (selectedClassOption && selectedClassOption.dataset.classData) {
        const classDataString = selectedClassOption.dataset.classData;
        classData = JSON.parse(classDataString);
    } else if (isDebug) {
        console.error("No class data found. Is a class selected?");
    }
    
    const raceSelect = document.getElementById(`race-select`);
    const selectedRaceOption = raceSelect.options[raceSelect.selectedIndex];
    let raceData = {};
    
    //выбранный <option> существует и не является заглушкой
    if (selectedRaceOption && !selectedRaceOption.disabled) {
        raceData.name = selectedRaceOption.textContent.trim();
        
        if (selectedRaceOption.dataset.abilityScores) {
            const raceDataString = selectedRaceOption.dataset.abilityScores;
            Object.assign(raceData, JSON.parse(raceDataString));
        }
    } else {
        // Если выбрана заглушка или ничего не выбрано, --- null
        raceData.name = null;
        if (isDebug) {
            console.error("No valid race selected.");
        }
    }

    const backgroundSelect = document.getElementById(`background-select`);
    const selectedBackgroundOption = backgroundSelect.options[backgroundSelect.selectedIndex];
    let backgroundData = {};

    // Проверяем, что выбранная опция существует и не является заглушкой
    if (selectedBackgroundOption && !selectedBackgroundOption.disabled) {
        // Добавляем название предыстории
        backgroundData.name = selectedBackgroundOption.textContent.trim();

        if (selectedBackgroundOption.dataset.backgroundData) {
            const backgroundDataString = selectedBackgroundOption.dataset.backgroundData;
            // Объединяем существующие данные (название) с данными из атрибута
            Object.assign(backgroundData, JSON.parse(backgroundDataString));
        }

        // Этот блок теперь находится внутри условия, так как относится к реальным данным
        if (typeof backgroundData.proficiencies === 'object' && !Array.isArray(backgroundData.proficiencies)) {
            backgroundData.proficiencies = [backgroundData.proficiencies.name];
        }
    } else {
        // Если выбрана заглушка или ничего не выбрано, устанавливаем null
        backgroundData.name = null;
        if (isDebug) {
            console.error("No valid background selected.");
        }
    }

    const bonusCheckboxes = document.querySelectorAll('#race-bonuses-select input[type="checkbox"]:checked');
    const selectedBonuses = [];
    bonusCheckboxes.forEach(checkbox => {
        selectedBonuses.push(checkbox.dataset.abilityType);
    });


    const abilityCards = document.querySelectorAll(`.ability-card[data-ability-type]`);
    const abilityInfo = {};

    abilityCards.forEach(card => {
        const cardType = card.dataset.abilityType;
        abilityInfo[cardType] = {};

        const score = parseInt(card.querySelector('.ability-card__score-score').textContent);
        const modifier = parseInt(card.querySelector('.ability-card__modifier').textContent);

        abilityInfo[cardType].score = score;
        abilityInfo[cardType].modifier = modifier;

        const skillsList = card.querySelectorAll('.ability-card__skill');
        abilityInfo[cardType].skills = {};

        skillsList.forEach(skill => {
            const skillId = skill.dataset.skillId;
            const skillName = skill.querySelector('.ability-card__skill-name').textContent;
            const totalBonus = parseInt(skill.querySelector('.ability-card__skill-total-bonus').textContent);
            const isProficient = skill.querySelector('input[type="checkbox"]').checked;

            abilityInfo[cardType].skills[skillId] = {
                name: skillName,
                bonus: totalBonus,
                isProficient: isProficient
            };
        });
    });


    const levelInput = document.getElementById('level-input');
    const characterLevel = parseInt(levelInput.value);
    classData.level = characterLevel;


    //Чистим classData от лишних свойств-фишек от уровня. Т.к это финальный этап. удаление можно себе позволить, данные не будут использованны больше нигде. 
    for (const level in classData.features) {
    if (classData.features.hasOwnProperty(level)) {
        // Преобразуем ключ в число для сравнения
        if (parseInt(level, 10) > characterLevel) {
        delete classData.features[level];
        }
    }
    }

    


    

    const alignmentInput = document.querySelector('input[name="alignment"]:checked');
    const characterAlignment = alignmentInput ? alignmentInput.value : null;

    // Получение данных из слайдов (черты характера, идеалы и т.д.)
    const roleplaySlides = document.querySelectorAll('.roleplay-section__slide[data-field]');
    const roleplayInfo = {};
    roleplaySlides.forEach(slide => {
        const fieldName = slide.dataset.field;
        const textarea = slide.querySelector('.roleplay-section__input');
        if (textarea) {
            roleplayInfo[fieldName] = textarea.value.trim();
        }
    });
    
    // Получение данных о снаряжении
    const equipmentList = document.querySelectorAll('.selected-equipment-list .selected-equipment-item');
    const selectedEquipment = [];
    equipmentList.forEach(item => {
        const name = item.querySelector('.equipment-item__name').textContent.trim();
        const stats = [];
        item.querySelectorAll('.equipment-stats-list li').forEach(stat => {
            stats.push(stat.textContent.trim());
        });
        selectedEquipment.push({
            name: name,
            stats: stats
        });
    });
    

    const armorClass = document.getElementById('ac-value').textContent;
    const equippedArmorList = document.querySelectorAll('#equipped-armor-list .equipped-armor-item');
    const equippedArmor = [];
    equippedArmorList.forEach(item => {
        equippedArmor.push(item.textContent.replace('X', '').trim());
    });

    // Объединяем все данные в один итоговый объект
    const characterData = {
        name: characterName,
        class: classData,
        race: raceData,
        background: backgroundData,
        alignment: characterAlignment,
        abilityBonuses: selectedBonuses,
        abilities: abilityInfo,
        roleplay: roleplayInfo,
        equipment: selectedEquipment,
        armorClass: parseInt(armorClass),
        equippedArmor: equippedArmor
    };

    if (isDebug) {
        console.log("Собранные данные о персонаже:", characterData);
    }

    return characterData;
}

