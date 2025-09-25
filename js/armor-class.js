/**
 * armor-class.js
 *
 * Модуль для расчёта и отображения Класса Брони (КБ)
 * на основе значения Ловкости персонажа, а также кастомных предметов.
 */

// --- Вспомогательные функции (утилиты) ---

function getAbilityModifier(score) {
    return Math.floor((score - 10) / 2);
}

// --- Данные о доспехах и предметах с бонусами к КБ ---
const ARMOR_DATA = [
    {
        name: "Без доспеха",
        type: "armor", // Вообще глупо надевать "ничего" на тело... но так удобнее по логике)
        baseAC: 10,
        dexterityBonus: "full",
        requiredProficiency: null
    },
    {
        name: "Кожаный доспех",
        type: "armor",
        baseAC: 11,
        dexterityBonus: "full",
        requiredProficiency: "лёгкие доспехи"
    },
    {
        name: "Стёганый доспех",
        type: "armor",
        baseAC: 11,
        dexterityBonus: "full",
        requiredProficiency: "лёгкие доспехи"
    },
    {
        name: "Кожаная кольчуга",
        type: "armor",
        baseAC: 12,
        dexterityBonus: "limited",
        requiredProficiency: "средние доспехи"
    },
    {
        name: "Кольчуга",
        type: "armor",
        baseAC: 14,
        dexterityBonus: "limited",
        requiredProficiency: "средние доспехи"
    },
    {
        name: "Нагрудник",
        type: "armor",
        baseAC: 14,
        dexterityBonus: "limited",
        requiredProficiency: "средние доспехи"
    },
    {
        name: "Латы",
        type: "armor",
        baseAC: 18,
        dexterityBonus: "none",
        requiredProficiency: "тяжёлые доспехи"
    },
    {
        name: "Пластинчатый доспех",
        type: "armor",
        baseAC: 17,
        dexterityBonus: "none",
        requiredProficiency: "тяжёлые доспехи"
    },
    {
        name: "Полулаты",
        type: "armor",
        baseAC: 15,
        dexterityBonus: "none",
        requiredProficiency: "тяжёлые доспехи"
    },
    {
        name: "Щит",
        type: "shield",
        baseAC: 2,
        dexterityBonus: "none",
        requiredProficiency: "щиты"
    }
];

// --- Кастомные предметы (пример. Я ничего лучше не придумал.) ---
const CUSTOM_ITEMS = [
    {
        name: "Кольцо Защиты +1",
        type: "ring",
        bonusAC: 1,
        requiredProficiency: null, // не требуется владение
    },
    {
        name: "Носок Ведьмы +1",
        type: "boot",
        bonusAC: 1,
        requiredProficiency: null,
    }
];

const ALL_ITEMS = [...ARMOR_DATA, ...CUSTOM_ITEMS];

// --- Переменные и DOM-элементы ---
const dexterityScoreElement = document.querySelector('.ability-card--dexterity .ability-card__score-score');
const acValueElement = document.getElementById('ac-value');
const equippedArmorContainer = document.querySelector('.equipped-armor-container');
const equippedArmorList = document.getElementById('equipped-armor-list');
const armorSelect = document.getElementById('armor-select');
const addArmorButton = document.getElementById('add-armor-button');
const bodyElement = document.body;

// --- Состояние приложения ---
let equippedItems = {
    armor: ALL_ITEMS[0], // По умолчанию, экипируем "Без доспеха"
    shield: null,
    ring: null,
    boot: null,
};

// --- Функции для работы с КБ ---

/**
 * Рассчитывает и обновляет значение Класса Брони (КБ).
 */
function updateArmorClass() {
    const dexterityScore = parseInt(dexterityScoreElement.textContent, 10);
    const dexterityModifier = getAbilityModifier(dexterityScore);
    
    let baseAC;

    if (equippedItems.armor) {
        if (equippedItems.armor.dexterityBonus === 'full') {
            baseAC = equippedItems.armor.baseAC + dexterityModifier;
        } else if (equippedItems.armor.dexterityBonus === 'limited') {
            baseAC = equippedItems.armor.baseAC + Math.min(dexterityModifier, 2);
        } else {
            baseAC = equippedItems.armor.baseAC;
        }
    } else {
        baseAC = 10 + dexterityModifier; // Если нет доспеха, то базовый КБ 10 + модификатор Ловкости
    }

    let totalAC = baseAC;

    // Добавляем бонусы от других предметов
    for (const slot in equippedItems) {
        if (slot !== 'armor' && equippedItems[slot] && equippedItems[slot].bonusAC) {
            totalAC += equippedItems[slot].bonusAC;
        }
    }

    // Если есть щит, добавляем его бонус
    if (equippedItems.shield) {
        totalAC += equippedItems.shield.baseAC;
    }
    
    acValueElement.textContent = totalAC;
    updateEquippedArmorDisplay();
}

/**
 * Обновляет список экипированных предметов на странице.
 */
function updateEquippedArmorDisplay() {
    equippedArmorList.innerHTML = ''; // Очищаем список
    
    const equippedItemsDisplay = Object.values(equippedItems).filter(item => item && item.name !== "Без доспеха");
    
    if (equippedItemsDisplay.length > 0) {
        equippedArmorContainer.classList.remove('is-hidden');
        equippedItemsDisplay.forEach(item => {
            const listItem = document.createElement('li');
            listItem.classList.add('equipped-armor-item');
            listItem.innerHTML = `${item.name} <button data-item-type="${item.type}" class="remove-item-btn">X</button>`;
            equippedArmorList.appendChild(listItem);
        });
    } else {
        equippedArmorContainer.classList.add('is-hidden');
    }
}

/**
 * Заполняет выпадающий список доступными доспехами и предметами.
 */
function populateArmorSelect() {
    const classSelect = document.getElementById('class-select');
    const selectedClassOption = classSelect.options[classSelect.selectedIndex];
    const classData = (selectedClassOption && selectedClassOption.dataset.classData) 
                        ? JSON.parse(selectedClassOption.dataset.classData) 
                        : {};
    
    const armorProficiencies = classData.armorProficiencies || [];
    
    armorSelect.innerHTML = '<option value="">Выберите предмет...</option>';

    const hasAllArmorProficiency = armorProficiencies.includes("Все доспехи");

    ALL_ITEMS.forEach(item => {
        // Проверяем владения. Если это не доспех, владения не нужны
        const isAvailable = !item.requiredProficiency || armorProficiencies.includes(item.requiredProficiency) || hasAllArmorProficiency;
        
        if (isAvailable) {
            const option = document.createElement('option');
            option.value = item.name;
            option.textContent = item.name;
            option.dataset.itemType = item.type;
            armorSelect.appendChild(option);
        }
    });
}

/**
 * Обрабатывает экипировку выбранного предмета.
 */
function handleAddArmor() {
    const selectedItemName = armorSelect.value;
    if (selectedItemName) {
        const selectedItem = ALL_ITEMS.find(item => item.name === selectedItemName);
        if (selectedItem) {
            // Если выбран "Без доспеха", сбрасываем слот "armor"
            if (selectedItem.name === "Без доспеха") {
                equippedItems.armor = selectedItem;
            } else {
                equippedItems[selectedItem.type] = selectedItem;
            }
            updateArmorClass();
        }
    }
}

/**
 * Удаляет экипированный предмет.
 * @param {string} itemType - Тип слота, из которого нужно удалить предмет.
 */
function handleRemoveItem(itemType) {
    if (equippedItems[itemType] && equippedItems[itemType].name !== "Без доспеха") {
        if (itemType === 'armor') {
            equippedItems.armor = ALL_ITEMS[0];
        } else {
            equippedItems[itemType] = null;
        }
        updateArmorClass();
    }
}

// --- Слушатели событий ---
bodyElement.addEventListener('click', (event) => {
    if (event.target.closest('.ability-card--dexterity .ability-card__score-button')) {
        setTimeout(updateArmorClass, 0); 
    }

    if (event.target.classList.contains('remove-item-btn')) {
        const itemType = event.target.dataset.itemType;
        handleRemoveItem(itemType);
    }
});

addArmorButton.addEventListener('click', handleAddArmor);

const classSelect = document.getElementById('class-select');
classSelect.addEventListener('change', () => {
    populateArmorSelect();
    equippedItems = {
        armor: ALL_ITEMS[0],
        shield: null,
        ring: null,
        boot: null,
    };
    updateArmorClass();
});

// --- Инициализация при загрузке страницы ---
document.addEventListener('DOMContentLoaded', () => {
    populateArmorSelect();
    updateArmorClass();
});