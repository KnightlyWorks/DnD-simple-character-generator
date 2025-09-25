// js/progress-bar.js
document.addEventListener('DOMContentLoaded', () => {
  const progressNavLine = document.getElementById('progress-nav-line');
  const navLinks = Array.from(document.querySelectorAll('.progress-nav-link'));

  // Секции в том же порядке, что и ссылки в навигации. Иначе не заработает!!!. Хоть уже секции не добавлю более...
const sections = [
    document.getElementById('race-display-section'),
    document.getElementById('class-selection-section'),
    document.getElementById('features-section'),
    document.querySelector('.characteristics-skills-abilities'),
    document.getElementById('roleplay-section'), 
    document.querySelector('.proficiencies-section'),
    document.querySelector('.equipment-section')
].filter(Boolean);

  let sectionHeights = [];
  let totalHeight = 0;

  function recalcHeights() {
    sectionHeights = sections.map(sec => sec.offsetHeight);
    totalHeight = sectionHeights.reduce((a, b) => a + b, 0);
    updateProgress();
  }

  function updateProgress() {
    if (totalHeight === 0) {
      progressNavLine.style.width = '0%';
      return;
    }

    const scrollTop = window.scrollY + 100; // Небольшое смещение для лучшего срабатывания... хоть он все равно работает так себе)
    let consumedHeight = 0;

    for (let i = 0; i < sections.length; i++) {
      const sectionTop = sections[i].offsetTop;
      const sectionHeight = sectionHeights[i];
      
      if (scrollTop >= sectionTop + sectionHeight) {
        consumedHeight += sectionHeight;
      } 
      else if (scrollTop > sectionTop) {
        const scrolledInside = scrollTop - sectionTop;
        consumedHeight += Math.min(scrolledInside, sectionHeight);
        break;
      } else {
        break;
      }
    }

    const progress = Math.min((consumedHeight / totalHeight) * 100, 100);
    progressNavLine.style.width = `${progress}%`;

    // Определяем активную секцию
    let currentSectionIndex = -1;
    const viewportCenter = window.innerHeight / 3; // Активируем раньше

    sections.forEach((section, index) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= viewportCenter && rect.bottom >= 0) {
        currentSectionIndex = index;
      }
    });

    // Обновляем активные ссылки
    navLinks.forEach((link, idx) => {
      if (idx <= currentSectionIndex) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }



  const observer = new MutationObserver(() => {
    setTimeout(recalcHeights, 100); 
  });

  sections.forEach(section => {
    observer.observe(section, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: ['class'] // Отслеживаем только изменения классов
    });
  });

  // События
  recalcHeights();
  window.addEventListener('scroll', updateProgress);
  window.addEventListener('resize', () => {
    setTimeout(recalcHeights, 100);
  });

  // Плавная прокрутка по клику на ссылки
  navLinks.forEach((link, index) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (sections[index]) {
        sections[index].scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});