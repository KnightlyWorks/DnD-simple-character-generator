import { backgrounds } from './JSON-data/backgrounds.js';
import { skillsByAbility } from './JSON-data/skills.js';
import { proficiencies } from './JSON-data/proficiencies.js';

document.addEventListener(`DOMContentLoaded`, () => {

    // --- Функция для создания универсальных элементов <option> ---
    /**
     * Создает HTML-элемент <option> на основе переданных данных.
     * @param {object} data - Объект с данными для создания опции.
     * @returns {HTMLOptionElement} Созданный HTML-элемент <option>.
     */
    const createOption = (data) => {
        const option = document.createElement('option');

        if (data.title && data.dataSkillId) {
            option.textContent = data.title;
            option.value = data.dataSkillId;
            option.dataset.skillId = data.dataSkillId;
        } 
        // Если это объект предыстории (включая кастомные)
        else if (data.name) {
            option.textContent = data.name;
            option.value = data.value || data.name; // для кастомных используем name как value
            option.dataset.backgroundData = JSON.stringify(data);
        }
        
        return option;
    };

    const backgroundSelect = document.getElementById(`background-select`);
    const customBackgroundContainer = document.getElementById(`custom-background-options`);

    // --- Функции для заполнения списков ---

    const populateBackgroundSelect = () => {
        // Очищаем список перед заполнением
        backgroundSelect.innerHTML = '<option value="" disabled selected>-- Выберите предысторию --</option>';

        const keys = Object.keys(backgrounds)
        keys.forEach(backgroundKey => {
            const backgroundData = backgrounds[backgroundKey];
            const option = createOption(backgroundData);
            backgroundSelect.appendChild(option);
        });

        // Добавляем опцию для создания своей предыстории
        const customOption = document.createElement('option');
        customOption.value = 'custom';
        customOption.textContent = 'Своя предыстория...';
        backgroundSelect.appendChild(customOption);
    };

    const allSkillsArray = Object.keys(skillsByAbility).flatMap(key => {
        return skillsByAbility[key];
    });

    const skillsToDisplay = allSkillsArray.filter(skill => skill.title !== 'Спасбросок'); // Это "костыль", но рабочий :)

    const customSkill1 = document.getElementById(`custom-skill-1`);
    const customSkill2 = document.getElementById(`custom-skill-2`);

    const populateCustomSkills = (customSkillSelect) => {
        skillsToDisplay.forEach(skill => {
            const option = createOption(skill);
            customSkillSelect.appendChild(option);
        });
    }

    // функция для владений в кастомных предысториях
    /**
     * Заполняет элемент <select> опциями из одной или нескольких категорий.
     * @param {HTMLSelectElement} selectElement - Элемент <select>, который нужно заполнить.
     * @param {string[]} categories - Массив строк с названиями категорий (например, ['tools', 'languages']).
     * @param {object} allProficiencies - Объект со всеми данными о владениях.
     */
    const populateProficiencies = (selectElement, categories, allProficiencies) => {
        // Проходим по каждой категории, переданной в массиве
        categories.forEach(categoryName => {
            const categoryItems = allProficiencies[categoryName];

            // Добавляем заголовок или разделитель для каждой категории
            const categoryLabel = document.createElement('optgroup');
            categoryLabel.label = categoryName.charAt(0).toUpperCase() + categoryName.slice(1); // Делаем первую букву заглавной
            selectElement.appendChild(categoryLabel);

            // Проходим по элементам внутри текущей категории и добавляем их в список
            if (categoryItems) {
                categoryItems.forEach(item => {
                    const option = document.createElement('option');
                    option.textContent = item.name;
                    option.value = item.value;
                    categoryLabel.appendChild(option);
                });
            }
        });
    };

    // --- Основная логика

    populateBackgroundSelect();
    populateCustomSkills(customSkill1);
    populateCustomSkills(customSkill2);

    backgroundSelect.addEventListener(`change`, () => {
        const selectedValue = backgroundSelect.value;
        if (selectedValue === 'custom') {
            customBackgroundContainer.classList.remove(`is-hidden`)
        } else {
            customBackgroundContainer.classList.add(`is-hidden`)
        }
    });

    const reSelectionLock = (list, locktarget) => {
        const selectedOption = list.options[list.selectedIndex];
        const dataSkillId = selectedOption.dataset.skillId;
        const targetOption = locktarget.querySelector(`option[data-skill-id="${dataSkillId}"]`);
        
        if (targetOption) {
            targetOption.disabled = true;
        } else {
            console.warn(`Свойство ${targetOption} не найдено.`);
        }
    }

    const unlockAllOptions = (...lists) => {
        lists.forEach(list => {
            [...list.options].forEach(option => {
                if(option.value !== "") {
                    option.disabled = false;
                }
            });
        });
    };

    customSkill1.addEventListener(`change`, () => {
        unlockAllOptions(customSkill1, customSkill2);
        reSelectionLock(customSkill1, customSkill2);
    })

    customSkill2.addEventListener(`change`, () => {
        unlockAllOptions(customSkill1, customSkill2);
        reSelectionLock(customSkill2, customSkill1);
    });

    //в этом проекте сделаю так... но никогда больше не буду нарошно делать конфликтующие форматы данных. Очень неприятный урок).

    class customBackground {
        constructor(title, proficiencies, description, skills) {
            this.name = title;
            this.proficiencies = proficiencies;
            this.description = description;
            this.skills = skills;
            this.value = title; // добавляем value для совместимости с createOption. Я долго искал)
        }
    }

    //заполнение всех инструментов 
    const customToolSelect = document.getElementById('custom-tool');
    populateProficiencies(customToolSelect, ['tools', 'languages'], proficiencies);

    const backgroundSaveButton = document.getElementById(`custom-background-save`);

    backgroundSaveButton.addEventListener(`click`, () => {
        // ИСПРАВЛЕНО: правильное получение данных
        const backgroundTitleField = document.getElementById(`background-name`).value;

        // Получаем данные о навыках правильно
        const selectedOptionOfSkill1 = customSkill1.options[customSkill1.selectedIndex];
        const selectedOptionOfSkill2 = customSkill2.options[customSkill2.selectedIndex];
        
        const skills = [
            {
                title: selectedOptionOfSkill1.textContent,
                dataSkillId: selectedOptionOfSkill1.dataset.skillId
            },
            {
                title: selectedOptionOfSkill2.textContent,
                dataSkillId: selectedOptionOfSkill2.dataset.skillId
            }
        ];

        const backgroundStory = document.getElementById(`background-story`).value;


        const selectedTool = customToolSelect.options[customToolSelect.selectedIndex];
        const proficiencyData = {
            name: selectedTool.textContent,
            value: selectedTool.value
        };

        // Создаем кастомный бэкграунд
        const background = new customBackground(
            backgroundTitleField,
            proficiencyData,
            backgroundStory,
            skills
        );

        const newOption = createOption(background);
        backgroundSelect.appendChild(newOption);

        customBackgroundContainer.classList.add(`is-hidden`);
        
        console.log('Создан кастомный бэкграунд:', background);
    });
});