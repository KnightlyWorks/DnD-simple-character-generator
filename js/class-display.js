document.addEventListener('DOMContentLoaded', () => {
    
    const classSelect = document.getElementById('class-select');
    const levelInput = document.getElementById('level-input');
    const featureSection = document.getElementById('features-section');
    const showButton = document.getElementById('show-features-button');

    const featureSectionContainer = document.getElementById(`features-list-container`)
    
    const classDetailContainer = document.getElementById('class-details-container');

    const featuresListContainer = document.getElementById('features-list-container');


    classSelect.addEventListener('change', updateClassDetails);
    levelInput.addEventListener('input', updateClassDetails);
    
   
        showButton.addEventListener('click', () => {

            if (featureSectionContainer.classList.contains('is-hidden')) {
                featureSectionContainer.classList.remove('is-hidden');
                showButton.innerHTML = '<span class="material-icons">arrow_drop_up</span>';
                
            } else {
                featureSectionContainer.classList.add('is-hidden');
                showButton.innerHTML = '<span class="material-icons">arrow_drop_down</span>';
            }
        });


    function updateClassDetails() {
        const selectedOption = classSelect.selectedOptions[0];
        

        if (!selectedOption || !selectedOption.dataset.classData) {
            classDetailContainer.classList.add('is-hidden');
            featureSection.classList.add('is-hidden');
            return;
        }

        const data = JSON.parse(selectedOption.dataset.classData);
        const characterLevel = parseInt(levelInput.value, 10);
        

        classDetailContainer.classList.remove('is-hidden');
        classDetailContainer.classList.add(`${data.type}`);
        

        const dice = document.getElementById('hit-dice');
        dice.textContent = data.hitDice;


        const hp1st = document.getElementById('hp-1st-value');
        hp1st.textContent = data.hitPointsAt1stLevel;


        const hpHigher = document.getElementById('hp-higher-value');
        hpHigher.textContent = data.hitPointsAtHigherLevels;
        
        const description = classDetailContainer.querySelector('.class-details__description');
        description.textContent = data.description;
        
        const titleElement = classDetailContainer.querySelector('.class-details-name');
        if (titleElement) {
            titleElement.textContent = data.name;
        }


        featuresListContainer.innerHTML = ''; 
        const levelFeaturesTemplate = document.getElementById('level-features-template');
        const featureItemTemplate = document.getElementById('feature-item-template');

        let hasFeatures = false;
        for (const level in data.features) {
            if (parseInt(level, 10) <= characterLevel) { 
                hasFeatures = true;
                const clonedLevelTemplate = levelFeaturesTemplate.content.cloneNode(true);
                const levelTitle = clonedLevelTemplate.querySelector('.level-title');
                levelTitle.textContent = `Уровень ${level}`;
                
                const featuresList = clonedLevelTemplate.querySelector('.features-list');

                data.features[level].forEach(feature => {
                    const clonedFeatureItem = featureItemTemplate.content.cloneNode(true);
                    const featureTitle = clonedFeatureItem.querySelector('.feature-title');
                    const featureDescription = clonedFeatureItem.querySelector('.feature-description');
                    
                    featureTitle.textContent = feature.name;
                    featureDescription.textContent = feature.description;
                    featuresList.appendChild(clonedFeatureItem);
                });
                

                featuresListContainer.appendChild(clonedLevelTemplate);
            }
        }
    }
});