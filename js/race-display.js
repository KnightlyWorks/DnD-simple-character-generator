document.addEventListener(`DOMContentLoaded`, () => {
    const raceDropdown = document.getElementById(`race-select`);
    const allCheckboxes = document.querySelectorAll(`.race-display__checbox`)
    clearCheckboxes();
    raceDropdown.addEventListener(`change`, () => {

        // Находим выбранный <option>
        clearCheckboxes();
        enableAllCheckboxes();
        const selectedOption = raceDropdown.selectedOptions[0];
        console.log(selectedOption)

        // Получаем значение data-tooltip с выбранной опции
        const tooltipText = selectedOption.dataset.tooltip;
        
        const raceDisplaySection = document.getElementById(`race-display-section`);
        const raceDisplayWrapper = document.querySelector(`.race-display__info--wrapper`);
        const raceDiscription = raceDisplayWrapper.querySelector(`p`);

        //Название рассы
        const raceTitle = raceDisplayWrapper.querySelector(`h4`)
        raceTitle.textContent = selectedOption.textContent

    
        //Добавляем элементы из массива в лист

        const traits = JSON.parse(selectedOption.dataset.traits); //Массив
        const list = raceDisplayWrapper.querySelector(`#traits-list`)
        list.innerHTML = '';
        traits.forEach(element => {
            const item = document.createElement(`li`);
            item.textContent = String(element)
            
            list.appendChild(item);
        });

        // Проверяем, что элементы и значение существуют
        if (raceDiscription && tooltipText) {
            raceDiscription.textContent = tooltipText;

            // Проверяем, есть ли содержимое и убираем класс, если нужно
            if (raceDiscription.textContent.trim() !== ``) {
                raceDisplaySection.classList.remove(`is-hidden`);
            }
        } else {
            // Если данных нет, можно скрыть блок
            raceDisplaySection.classList.add(`is-hidden`);
        }

        //Логика для выбора плавающих характеристик.
        const container = document.getElementById(`race-bonuses-select`)

        const abilityScores = JSON.parse(selectedOption.dataset.abilityScores); //обьект
        const keys = Object.keys(abilityScores).filter(key => key !== "choice" && key !== "customBonus")
        console.log(`Ключи race-display =  ${keys}`)
        console.log(abilityScores)
        if(abilityScores.choice) {
            container.classList.remove(`is-hidden`)
            const counter = document.getElementById(`bonus-counter`)
            



            allCheckboxes.forEach(checkbox => {
                checkbox.dataset.customBonus = abilityScores.customBonus
                    if(keys.includes(checkbox.dataset.abilityType)) {
                        checkbox.disabled = true
                        console.log(`${checkbox.dataset.abilityType} чекбокс отключен`)
                    }

                checkbox.addEventListener(`change`, () => {
                    const checkedCheckboxes = document.querySelectorAll(`.race-display__checbox:checked`);
                    let allPressedCheckboxes = checkedCheckboxes.length;

                    if (allPressedCheckboxes >= abilityScores.choice) {
                        disableUncheckedCheckboxes();
                    } else {
                        enableAllCheckboxes();
                    }

                    

                    counter.textContent = `Выбранно  ${allPressedCheckboxes} из ${abilityScores.choice}`
                })
            });

            
        } else {
            container.classList.add(`is-hidden`)
        }

    });

            // Эта функция будет отключать невыбранные чекбоксы, если достигнут лимит
            function disableUncheckedCheckboxes() {
                const allCheckboxes = document.querySelectorAll(`.race-display__checbox`);
                allCheckboxes.forEach(checkbox => {
                    // Если чекбокс НЕ отмечен, мы его отключаем
                    if (!checkbox.checked) {
                        checkbox.disabled = true;
                    }
                });
            }

            // А эта функция будет включать все чекбоксы, когда лимит еще не достигнут
            function enableAllCheckboxes() {
                const selectedOption = raceDropdown.selectedOptions[0];
                const allCheckboxes = document.querySelectorAll(`.race-display__checbox`);
                const abilityScores = JSON.parse(selectedOption.dataset.abilityScores); //обьект
                const keys = Object.keys(abilityScores).filter(key => key !== "choice" && key !== "customBonus")

                allCheckboxes.forEach(checkbox => {
                    if(!keys.includes(checkbox.dataset.abilityType)) {
                        checkbox.disabled = false;
                    }

                });
            }
            
            function clearCheckboxes() {
                allCheckboxes.forEach(checkbox => {
                    if(checkbox.checked) {
                        checkbox.checked = false
                    }
                });
            }
    
});