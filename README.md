# Генератор персонажей для D&D 5e

Простой веб-инструмент для создания персонажей в Dungeons & Dragons 5-й редакции. Учебный проект для изучения основ веб-разработки - HTML, CSS и JavaScript.

## 🚀 Демо

**[Живая Demo](https://knightlyworks.github.io/dnd-simple-character-generator/)**

## 📷 Скриншоты

### Итоговый лист персонажа
Результат работы генератора - готовый персонаж с базовыми характеристиками.

![Итоговый лист персонажа D&D](images/final-character-sheet.png)

### Процесс создания
Простая пошаговая форма для заполнения основных параметров персонажа.

![Процесс создания персонажа](images/creation-process.png)

### Ролевые элементы
Базовая генерация предыстории и черт характера для персонажа.

![Ролевые элементы](images/roleplay-elements.png)

## ✨ Что умеет

- Пошаговое создание персонажа через веб-форму
- Автоматический расчёт базовых характеристик и модификаторов
- Генерация простых ролевых элементов (черты характера, предыстория)

## ⚠️ Важно - требования к запуску

**Проект не будет работать при простом открытии `index.html` в браузере** из-за ограничений CORS. Необходимо использовать локальный сервер.

## 🛠️ Установка и запуск

### Windows

**Вариант 1: Live Server (VS Code)**
1. Установите [Visual Studio Code](https://code.visualstudio.com/)
2. Установите расширение "Live Server"
3. Откройте папку проекта в VS Code
4. Кликните правой кнопкой на `index.html` → "Open with Live Server"

**Вариант 2: Python (если установлен)**
```cmd
# Перейдите в папку проекта
cd путь\к\проекту

# Python 3
python -m http.server 8000

# Или Python 2
python -m SimpleHTTPServer 8000
```

**Вариант 3: Node.js**
```cmd
# Установите http-server глобально
npm install -g http-server

# Запустите в папке проекта
http-server

# Или используйте без установки
npx serve .
```

### Linux

**Вариант 1: Live Server (VS Code)**
```bash
# Установите VS Code (Ubuntu/Debian)
sudo snap install code --classic

# Или через APT
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg
sudo install -o root -g root -m 644 packages.microsoft.gpg /etc/apt/trusted.gpg.d/
sudo sh -c 'echo "deb [arch=amd64,arm64,armhf signed-by=/etc/apt/trusted.gpg.d/packages.microsoft.gpg] https://packages.microsoft.com/repos/code stable main" > /etc/apt/sources.list.d/vscode.list'
sudo apt update
sudo apt install code
```

**Вариант 2: Python**
```bash
# Перейдите в папку проекта
cd /path/to/project

# Python 3 (обычно предустановлен)
python3 -m http.server 8000

# Python 2 (если нужен)
python -m SimpleHTTPServer 8000
```

**Вариант 3: Node.js**
```bash
# Установите Node.js (Ubuntu/Debian)
sudo apt update
sudo apt install nodejs npm

# Установите http-server
sudo npm install -g http-server

# Запустите в папке проекта
http-server

# Или без установки
npx serve .
```

**Вариант 4: PHP (если установлен)**
```bash
# Простой PHP-сервер
php -S localhost:8000
```

### После запуска

Откройте браузер и перейдите по адресу:
- `http://localhost:8000` (для большинства серверов)
- `http://127.0.0.1:5500` (для Live Server)

## 🔧 Технологии

- HTML5
- CSS3
- JavaScript (ES6+)

## 🎯 Кому может быть полезно

- Изучающим веб-разработку (как пример работы с формами и JavaScript)
- Новичкам в D&D для быстрого создания первого персонажа
- Тем, кому нужен простой инструмент без лишних функций

## ⚠️ Ограничения

- Реализованы только базовые правила D&D 5e
- Нет расширенных классов и рас
- Простая логика без сложных вычислений
- Учебный проект, не претендует на полноту функционала

## 👤 Автор

Учебный проект начинающего фронтенд-разработчика
- GitHub: [@KnightlyWorks](https://github.com/KnightlyWorks)

## 📚 Полезные ресурсы

- [Официальные правила D&D 5e](https://dnd.wizards.com/)
