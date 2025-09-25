export const skillsByAbility = {
    strength: [
        {title: 'Спасбросок', dataSkillId: 'saving-throw-strength'},
        {title: 'Атлетика', dataSkillId: 'athletics'}
    ],
    dexterity: [
        {title: 'Спасбросок', dataSkillId: 'saving-throw-dexterity'},
        {title: 'Акробатика', dataSkillId: 'acrobatics'}, 
        {title: 'Скрытность', dataSkillId: 'stealth'}, 
        {title: 'Ловкость рук', dataSkillId: 'sleight-of-hand'}
    ],
    constitution: [
        {title: 'Спасбросок', dataSkillId: 'saving-throw-constitution'}
    ],
    intelligence: [
        {title: 'Спасбросок', dataSkillId: 'saving-throw-intelligence'},
        {title: 'Расследование', dataSkillId: 'investigation'},
        {title: 'История', dataSkillId: 'history'},
        {title: 'Магия', dataSkillId: 'arcana'},
        {title: 'Природа', dataSkillId: 'nature'},
        {title: 'Религия', dataSkillId: 'religion'}
    ],
    wisdom: [
        {title: 'Спасбросок', dataSkillId: 'saving-throw-wisdom'},
        {title: 'Проницательность', dataSkillId: 'insight'},
        {title: 'Восприятие', dataSkillId: 'perception'},
        {title: 'Выживание', dataSkillId: 'survival'},
        {title: 'Медицина', dataSkillId: 'medicine'},
        {title: 'Дрессировка животных', dataSkillId: 'animal-handling'}
    ],
    charisma: [
        {title: 'Спасбросок', dataSkillId: 'saving-throw-charisma'},
        {title: 'Запугивание', dataSkillId: 'intimidation'},
        {title: 'Обман', dataSkillId: 'deception'},
        {title: 'Убеждение', dataSkillId: 'persuasion'},
        {title: 'Выступление', dataSkillId: 'performance'}
    ]
};

const users = [
  {name: "Вася", age: 25},
  {name: "Петя", age: 17}, 
  {name: "Маша", age: 30}
];


/**
 * 
 * @param {Array} users 
 */
function usersOverEighteen(users) {
    const usersOverEighteen = [];
    users.forEach(Object => {
        if(Object.age >= 18) {
            usersOverEighteen.push(Object);
        };
    })
    return usersOverEighteen
};