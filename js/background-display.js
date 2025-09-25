document.addEventListener('DOMContentLoaded', () => {

    const backgroundSelect = document.getElementById('background-select');
    const backgroundDetailsContainer = document.getElementById('background-details-container');

    const isDebug = false;// Дебаг

    backgroundSelect.addEventListener('change', () => {
        const selectedOption = backgroundSelect.selectedOptions[0];

        if (!selectedOption || selectedOption.value === 'custom' || !selectedOption.dataset.backgroundData) {
            backgroundDetailsContainer.classList.add('is-hidden');
            if (isDebug) {
                console.log('Выбрана пустая или кастомная предыстория, прячем детали.');
            }
            return;
        }

        const data = JSON.parse(selectedOption.dataset.backgroundData);
        if (isDebug) {
            console.log('Данные выбранной предыстории:', data);
        }

        backgroundDetailsContainer.classList.remove('is-hidden');

        // Обновляем и скрываем секции
        updateSection('name', data.name);
        updateSection('description', data.description);
        updateSection('proficiencies', getProficienciesText(data.proficiencies));
        updateSection('skills', getSkillsText(data.skills));
        updateSection('equipment', data.equipment);
        updateSection('feature', data.feature);
    });

    /**
     * Helper-функция для обновления и скрытия секций, если нет данных.
     * @param {string} sectionName - Название секции.
     * @param {string} content - Контент, который нужно вставить.
     */
    function updateSection(sectionName, content) {
        const wrapperName = sectionName === 'name' || sectionName === 'description' ? sectionName : `${sectionName}--wrapper`;
        
        const sectionElement = backgroundDetailsContainer.querySelector(`.background-details__${wrapperName}`);
        const contentElement = backgroundDetailsContainer.querySelector(`.background-details__${sectionName}`);

        if (!sectionElement || !contentElement) {
             if (isDebug) {
                console.error(`Не удалось найти секцию для ${sectionName}.`);
            }
            return;
        }

        if (content && content.length > 0) {
            sectionElement.classList.remove('is-hidden');
            contentElement.textContent = content;
        } else {
            sectionElement.classList.add('is-hidden');
        }
    }

    // Helper-функция для форматирования владений.
    function getProficienciesText(proficiencies) {
        if (Array.isArray(proficiencies)) {
            return proficiencies.join(', ');
        } else if (proficiencies && typeof proficiencies === 'object' && proficiencies.name) {
            return proficiencies.name;
        } else if (typeof proficiencies === 'string') {
            return proficiencies;
        }
        return '';
    }

    // Helper-функция для форматирования навыков.
    function getSkillsText(skills) {
        if (Array.isArray(skills)) {
            const skillTitles = skills.map(skill => skill.title);
            return skillTitles.join(', ');
        }
        return skills || '';
    }

});