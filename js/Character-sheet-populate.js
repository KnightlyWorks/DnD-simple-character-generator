/**
 * @file Полноценный скрипт для заполнения листа персонажа D&D на основе JSON данных.
 * @description Эта функция принимает JSON-объект с данными персонажа и заполняет все соответствующие поля на HTML-странице.
 */

import { collectData } from "./export-data.js";

const IsDebug = false;

// Для localStorage. Что-бы текущий персонаж не терялся :3
if (IsDebug) {
    console.log("Adding event listener to final button...");
}
const finalButton = document.getElementById(`final`);
finalButton.addEventListener(`click`, () => {
    if (IsDebug) {
        console.log("Final button clicked. Collecting data...");
    }
    const character = collectData()
    populateCharacterSheet(character)
    localStorage.setItem(`character`, JSON.stringify(character))
    if (IsDebug) {
        console.log("Character data saved to localStorage:", character);
    }
})

if (IsDebug) {
    console.log("Adding event listener for DOMContentLoaded...");
}
document.addEventListener(`DOMContentLoaded`, () => {
    if (IsDebug) {
        console.log("DOM content loaded. Checking for saved character in localStorage...");
    }
    const character = JSON.parse(localStorage.getItem(`character`))
    if(character && character !== null) {
        if (IsDebug) {
            console.log("Character found in localStorage. Populating sheet...", character);
        }
        populateCharacterSheet(character)
    } else {
        if (IsDebug) {
            console.log("No character found in localStorage.");
        }
    }
})

/**
 * Заполняет HTML-страницу данными персонажа из JSON-объекта.
 * @param {object} characterData - Объект, содержащий все данные о персонаже.
 */
function populateCharacterSheet(characterData) {
    if (IsDebug) {
        console.log("Starting to populate character sheet with data:", characterData);
    }
    // Хедер листа
    if (IsDebug) {
        console.log("Populating header...");
    }
    document.getElementById('character-name').textContent = characterData.name || '';
    document.getElementById('class-level').textContent = `${characterData.class.name || ""}, ${characterData.class.level || ""} уровень`;
    document.getElementById('background-name-sheet').textContent = characterData.background.name || 'Не указана.';
    document.getElementById('race-name').textContent = characterData.race.name || 'Не указано'; 
    document.getElementById('alignment').textContent = characterData.alignment || '';

    // 2. Заполнение характеристик
    if (IsDebug) {
        console.log("Populating abilities...");
    }
    const abilityElements = document.querySelectorAll('.abilities .ability');
    const abilityMapping = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'];

    abilityElements.forEach((abilityElement, index) => {
        const abilityType = abilityMapping[index];
        const abilityInfo = characterData.abilities[abilityType];

        if (abilityInfo) {
            if (IsDebug) {
                console.log(`Setting ${abilityType} score and modifier...`);
            }
            abilityElement.querySelector('.ability--score').textContent = abilityInfo.score;
            abilityElement.querySelector('.modifier').textContent = abilityInfo.modifier > 0 ? `+${abilityInfo.modifier}` : abilityInfo.modifier;
        }
    });

    // Навыки/Спасброски
    if (IsDebug) {
        console.log("Populating skills and saving throws...");
    }
    const allSkills = {};
    for (const ability in characterData.abilities) {
        Object.assign(allSkills, characterData.abilities[ability].skills);
    }
    
    //Спасброски
    const savingThrowElements = document.querySelectorAll('.saving-throws .saving-throw span');
    savingThrowElements.forEach(span => {
        const skillId = span.dataset.skillId;
        if (allSkills[skillId]) {
            const bonus = allSkills[skillId].bonus;
            span.textContent = bonus > 0 ? `+${bonus}` : bonus;
            if (IsDebug) {
                console.log(`Setting saving throw for ${skillId} to ${span.textContent}`);
            }
        }
    });
    
    // Навыки
    const skillElements = document.querySelectorAll('.characteristics .characteristic span');
    skillElements.forEach(span => {
        const skillId = span.dataset.skillId;
        if (allSkills[skillId]) {
            const bonus = allSkills[skillId].bonus;
            span.textContent = bonus > 0 ? `+${bonus}` : bonus;
            // Проверка владения и добавление визуального индикатора (класса)
            if (allSkills[skillId].isProficient) {
                span.parentElement.classList.add('font-bold', 'text-blue-600'); 
            } else {
                span.parentElement.classList.remove('font-bold', 'text-blue-600');
            }
            if (IsDebug) {
                console.log(`Setting skill for ${skillId} to ${span.textContent}. Is proficient: ${allSkills[skillId].isProficient}`);
            }
        }
    });

    //Заполнение боевых показателей
    if (IsDebug) {
        console.log("Populating combat stats...");
    }
    const dexterityModifier = characterData.abilities.dexterity.modifier;
    
    document.getElementById('AC').textContent = characterData.armorClass;
    document.getElementById('initiative-value').value = dexterityModifier > 0 ? `+${dexterityModifier}` : dexterityModifier;
    document.getElementById('speed-value').value = characterData.speed || '30 фт.';

    if (IsDebug) {
        console.log("Calculating max HP...");
    }
    const constitutionModifier = parseInt(characterData.abilities.constitution.modifier, 10);
    const hitDiceString = characterData.class.hitDice;
    const level = characterData.class.level;

    let maxHitPoints;
    const diceValue = parseInt(hitDiceString.split('d')[1], 10);

    if (level === 1) {
        maxHitPoints = diceValue + constitutionModifier;
    } else {
        const averageDiceValue = Math.floor(diceValue / 2) + 1;
        maxHitPoints = diceValue + (level - 1) * (averageDiceValue + constitutionModifier);
    }
    if (IsDebug) {
        console.log(`Max HP calculated: ${maxHitPoints}`);
    }

    document.getElementById('max-hp-value').textContent = maxHitPoints;

    document.getElementById('hit-dice').textContent = characterData.class.hitDice || '';

    // Текстовые поля отогрыша
    if (IsDebug) {
        console.log("Populating roleplay text areas...");
    }
    document.querySelector('.textarea-container textarea[data-field-id="personality"]').value = characterData.roleplay['personality-traits'] || '';
    document.querySelector('.textarea-container textarea[data-field-id="ideals"]').value = characterData.roleplay.ideals || '';
    document.querySelector('.textarea-container textarea[data-field-id="bonds"]').value = characterData.roleplay.bonds || '';
    document.querySelector('.textarea-container textarea[data-field-id="flaws"]').value = characterData.roleplay.flaws || '';

    // снаряжения и особенности
    if (IsDebug) {
        console.log("Populating equipment and features...");
    }
    const equipmentTextarea = document.querySelector(`[data-field-id="equipment-text"]`);
    if (characterData.equipment && characterData.equipment.length > 0) {
        const equipmentString = characterData.equipment.map(item => {
            const stats = item.stats.join('; ');
            return `${item.name}: ${stats}`;
        }).join('\n');
        equipmentTextarea.value = equipmentString;
        if (IsDebug) {
            console.log("Equipment string generated:", equipmentString);
        }
    } else {
        equipmentTextarea.value = '';
        if (IsDebug) {
            console.log("No equipment found.");
        }
    }

    const equippedArmorTextarea = document.getElementById('equipped-armor-list');
    equippedArmorTextarea.value = characterData.equippedArmor.join(', ');
    if (IsDebug) {
        console.log("Equipped armor list populated.");
    }

    const featuresTextarea = document.querySelector('[data-field-id="features-traits"]');
    let featuresString = '';
    if (characterData.class && characterData.class.features) {
        if (IsDebug) {
            console.log("Processing class features...");
        }
        for (const level in characterData.class.features) {
            featuresString += `\nУровень ${level}:\n`;
            characterData.class.features[level].forEach(feature => {
                featuresString += `${feature.name}: ${feature.description}\n`;
            });
        }
    }
    featuresTextarea.value = featuresString.trim();
    if (IsDebug) {
        console.log("Features text area populated.");
    }

    const profsTextarea = document.getElementById('profienciencies-languages');
    let proficiencies = new Set();
    if (characterData.class && characterData.class.armorProficiencies) {
        characterData.class.armorProficiencies.forEach(p => proficiencies.add(p));
    }
    if (characterData.class && characterData.class.weaponProficiencies) {
        characterData.class.weaponProficiencies.forEach(p => proficiencies.add(p));
    }
    if (characterData.background && characterData.background.proficiencies) {
        characterData.background.proficiencies.forEach(p => proficiencies.add(p));
    }
    
    profsTextarea.value = [...proficiencies].join(', ');
    if (IsDebug) {
        console.log("Proficiencies populated:", [...proficiencies]);
    }

    if (IsDebug) {
        console.log("Character sheet population finished.");
    }
}
