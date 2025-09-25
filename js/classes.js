import { classData } from './JSON-data/classData.js';

document.addEventListener('DOMContentLoaded', () => {

    const classDropdown = document.getElementById('class-select');
    const levelInput = document.getElementById('level-input');

    /**
     * Создает и настраивает элемент <option> или <optgroup>
     * @param {string} value Значение для атрибута 'value'.
     * @param {string} text Текст для отображения.
     * @param {object} data Весь объект с данными для сохранения в data-атрибуте.
     * @returns {HTMLElement} Созданный элемент.
     */
    function createOption(value, text, data) {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = text;
        option.dataset.classData = JSON.stringify(data);
        return option;
    }

    /**
     * Заполняет выпадающий список классов и подклассов.
     * @param {object} data Объект с данными о классах.
     */
    function populateClasses(data) {
        // Очищаем список перед заполнением. Чуть не забыл добавить стоковый элемент)
        classDropdown.innerHTML = '<option value="" disabled selected>Выберите класс...</option>';
        
        for (const classKey in data) {
            const classObj = data[classKey];
            
            if (classObj.hasOwnProperty('subclasses') && Object.keys(classObj.subclasses).length > 0) {
                const optgroup = document.createElement('optgroup');
                optgroup.label = classObj.name;
                classDropdown.appendChild(optgroup);
                optgroup.dataset.subclassSelectionLevel = classObj.subclassSelectionLevel;

                const option = createOption(classKey, classObj.name, classObj);
                optgroup.appendChild(option);

                for (const subclassKey in classObj.subclasses) {
                    const subclassObj = classObj.subclasses[subclassKey];
                    const combinedData = { ...classObj };
                    
                    for (const prop in subclassObj) {
                        if (Array.isArray(classObj[prop]) && Array.isArray(subclassObj[prop])) {
                            combinedData[prop] = [...classObj[prop], ...subclassObj[prop]];
                        } else {
                            combinedData[prop] = subclassObj[prop];
                        }
                    }
                    delete combinedData.subclasses;
                    const subclassOption = createOption(`${classKey}-${subclassKey}`, subclassObj.name, combinedData);
                    optgroup.appendChild(subclassOption);
                }
            } else {
                const option = createOption(classKey, classObj.name, classObj);
                classDropdown.appendChild(option);
            }
        }
    }

    /**
     * Updates the visibility of subclasses based on the current level.
     * @param {number} currentLevel The current level entered by the user.
     */
    function updateClassDropdown(currentLevel) {
        const optGroups = classDropdown.querySelectorAll('optgroup[data-subclass-selection-level]');
        
        // If the input is empty or not a number, we can exit early.
        if (isNaN(currentLevel)) {
            return;
        }

        optGroups.forEach(optgroup => {
            const subclassLevel = parseInt(optgroup.dataset.subclassSelectionLevel);
            const options = optgroup.querySelectorAll('option');
            
            const parentOption = options[0]; 

            if (currentLevel >= subclassLevel) {
                parentOption.classList.add('is-hidden');
                for (let i = 1; i < options.length; i++) {
                    options[i].classList.remove('is-hidden');
                }
            } else {
                parentOption.classList.remove('is-hidden');
                for (let i = 1; i < options.length; i++) {
                    options[i].classList.add('is-hidden');
                }
            }
        });
    }

    populateClasses(classData);
    updateClassDropdown(parseInt(levelInput.value));

    levelInput.addEventListener('change', () => {
        updateClassDropdown(parseInt(levelInput.value));
    });
});