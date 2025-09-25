document.addEventListener('DOMContentLoaded', () => {
    const backgroundSelect = document.getElementById('background-select');
    const classSelect = document.getElementById('class-select');
    const raceSelect = document.getElementById('race-select');

    const backgroundProficienciesList = document.querySelector('.background-proficiencies .proficiencies-list-container');
    const classProficienciesList = document.querySelector('.class-proficiencies .proficiencies-list-container');
    const proficienciesContainer = document.querySelector('.proficiencies-container');

    let raceProficienciesSection = document.querySelector('.race-proficiencies');
    if (!raceProficienciesSection) {
        raceProficienciesSection = document.createElement('div');
        raceProficienciesSection.classList.add('race-proficiencies');
        raceProficienciesSection.innerHTML = `
            <h4>Владения от расы</h4>
            <ul class="proficiencies-list-container"></ul>
        `;
        proficienciesContainer.appendChild(raceProficienciesSection);
    }
    const raceProficienciesList = raceProficienciesSection.querySelector('.proficiencies-list-container');

    document.querySelector('.background-proficiencies').classList.add('is-hidden');
    document.querySelector('.class-proficiencies').classList.add('is-hidden');
    raceProficienciesSection.classList.add('is-hidden');

    function createProficiencyItems(proficiencies, listElement) {
        listElement.innerHTML = '';
        if (proficiencies && proficiencies.length > 0) {
            proficiencies.forEach(proficiency => {
                const li = document.createElement('li');
                li.classList.add('proficiencies-item');
                li.textContent = proficiency;
                listElement.appendChild(li);
            });
        } else {
            const li = document.createElement('li');
            li.classList.add('proficiencies-item');
            li.textContent = 'Нет владений';
            listElement.appendChild(li);
        }
    }

    function toggleSectionVisibility(proficiencies, listElement) {
        const sectionContainer = listElement.closest('div');
        if (proficiencies.length === 0) {
            sectionContainer.classList.add('is-hidden');
        } else {
            sectionContainer.classList.remove('is-hidden');
        }
    }

    function updateProficiencies() {
        const selectedBackgroundOption = backgroundSelect.options[backgroundSelect.selectedIndex];
        let backgroundProficiencies = [];
        if (selectedBackgroundOption && selectedBackgroundOption.dataset.backgroundData) {
            try {
                const backgroundData = JSON.parse(selectedBackgroundOption.dataset.backgroundData);
                if (Array.isArray(backgroundData.proficiencies)) {
                    backgroundProficiencies = backgroundData.proficiencies;
                } else if (typeof backgroundData.proficiencies === 'object' && backgroundData.proficiencies.name) {
                    backgroundProficiencies.push(backgroundData.proficiencies.name);
                }
            } catch (e) {
                console.error('Ошибка при парсинге данных предыстории:', e);
            }
        }
        createProficiencyItems(backgroundProficiencies, backgroundProficienciesList);
        toggleSectionVisibility(backgroundProficiencies, backgroundProficienciesList);

        const selectedClassOption = classSelect.options[classSelect.selectedIndex];
        let classProficiencies = [];
        if (selectedClassOption && selectedClassOption.dataset.classData) {
            try {
                const classData = JSON.parse(selectedClassOption.dataset.classData);
                classProficiencies = [
                    ...(classData.armorProficiencies || []),
                    ...(classData.weaponProficiencies || []),
                    ...(classData.toolProficiencies || [])
                ];
            } catch (e) {
                console.error('Ошибка при парсинге данных класса:', e);
            }
        }
        createProficiencyItems(classProficiencies, classProficienciesList);
        toggleSectionVisibility(classProficiencies, classProficienciesList);

        const selectedRaceOption = raceSelect.options[raceSelect.selectedIndex];
        let raceProficiencies = [];
        if (selectedRaceOption && selectedRaceOption.dataset.raceData) {
            try {
                const raceData = JSON.parse(selectedRaceOption.dataset.raceData);
                if (raceData.proficiencies && Array.isArray(raceData.proficiencies)) {
                    raceProficiencies = raceData.proficiencies;
                }
            } catch (e) {
                console.error('Ошибка при парсинге данных расы:', e);
            }
        }
        createProficiencyItems(raceProficiencies, raceProficienciesList);
        toggleSectionVisibility(raceProficiencies, raceProficienciesList);

        const proficienciesSection = document.querySelector(`.proficiencies-section`);
        if (proficienciesSection) {
            proficienciesSection.classList.remove(`is-hidden`);
        }
    }

    backgroundSelect.addEventListener('change', updateProficiencies);
    classSelect.addEventListener('change', updateProficiencies);
    raceSelect.addEventListener('change', updateProficiencies);

    updateProficiencies();
});