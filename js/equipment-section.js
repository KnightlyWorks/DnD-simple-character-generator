document.addEventListener('DOMContentLoaded', () => {

    const equipmentDropdown = document.getElementById('equipment-select');

    const addButton = document.getElementById('equipment-add-button'); 
    const finalContainer = document.querySelector('.selected-equipment-list');
    const template = document.getElementById('equipment-template');
    
    // Плэйсхолдер для данных
    const equipmentData = {
        'sword': {
            name: 'Длинный меч',
            stats: ['Урон: 1d8', 'Тип: Рубящий', 'Свойство: Универсальное (1d10)'],
        },
        'backpack': {
            name: 'Рюкзак',
            stats: ['Вместимость: 30 фунтов', 'Вес: 5 фунтов'],
        },
        'rope': {
            name: 'Веревка',
            stats: ['Длина: 50 футов', 'Материал: Пенька'],
        },
        'bow': {
            name: 'Короткий лук',
            stats: ['Урон: 1d6', 'Тип: Проникающий', 'Свойство: Двуручное'],
        },
        'torch': {
            name: 'Факел',
            stats: ['Время горения: 1 час', 'Радиус света: 20 футов'],
        }
    };

    /**
     * Создает и добавляет опции в выпадающий список.
     * @param {object} items - Объект с данными предметов.
     */
    function populateDropdown(items) {
        // Очищаем список перед заполнением
        equipmentDropdown.innerHTML = '';
        for (const key in items) {
            const item = items[key];
            const option = document.createElement('option');
            option.value = key;
            option.textContent = item.name;
            equipmentDropdown.appendChild(option);
        }
    }

    /**
     * Обрабатывает добавление предмета.
     */
    function handleAddEquipment() {
        const selectedValue = equipmentDropdown.value;
        const selectedItem = equipmentData[selectedValue];
        
        if (!selectedItem) return;


        const templateContent = template.content.cloneNode(true);
        
        const title = templateContent.querySelector('.equipment-item__name');
        const containerOfEquipment = templateContent.querySelector('.equipment-stats-list');
        const deleteButton = templateContent.querySelector('.equipment-delete-button');

        title.textContent = selectedItem.name;
        

        const statsList = selectedItem.stats.map(stat => {
            const li = document.createElement('li');
            li.textContent = stat;
            return li;
        });
        
        containerOfEquipment.append(...statsList);

        // Вешаем слушатель события на кнопку удаления
        deleteButton.addEventListener('click', () => {
            deleteButton.closest('li').remove();
        });

        finalContainer.appendChild(templateContent);
    }
    
    // --- Инициализация и слушатели событий ---
    populateDropdown(equipmentData);
    addButton.addEventListener('click', handleAddEquipment);

}); 