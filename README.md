# 🎨 NEON BLOG - Компонентная архитектура

Современный блог-приложение с компонентной архитектурой, встроенной интеграцией с MokkyDev API и использованием Fetch API.

## 📋 Основные возможности

✅ **Компонентная архитектура** - код разделен на переиспользуемые компоненты
✅ **Responsive Design** - адаптивный дизайн для всех устройств  
✅ **API Integration** - готовая интеграция с MokkyDev и Fetch API
✅ **CRUD операции** - создание, чтение, обновление и удаление постов
✅ **ES6 Modules** - современный JavaScript с модулями
✅ **No Dependencies** - работает без фреймворков и библиотек

## 📁 Структура проекта

```
blog-template-adway/
├── index.html              # Главная страница
├── add.html                # Страница создания поста
├── edit.html               # Страница редактирования
├── post.html               # Просмотр поста
├── delete.html             # Удаление поста
├── css/
│   └── style.css           # Стили приложения
├── js/
│   ├── components/         # Переиспользуемые компоненты
│   │   ├── Header.js       # Компонент заголовка
│   │   ├── PostCard.js     # Карточка поста
│   │   ├── PostForm.js     # Форма создания/редактирования
│   │   └── PostList.js     # Список постов
│   ├── api/                # API сервисы
│   │   ├── ApiService.js   # Сервис работы с API
│   │   └── mockData.js     # Mock данные для разработки
│   └── pages/              # Логика страниц
│       ├── index.js        # Главная страница логика
│       ├── add.js          # Создание поста логика
│       ├── edit.js         # Редактирование логика
│       ├── post.js         # Просмотр логика
│       └── delete.js       # Удаление логика
└── README.md               # Документация
```

## 🚀 Быстрый старт

### 1. Клонируйте репозиторий

```bash
git clone https://github.com/Dulatttt/blog-template-adway.git
cd blog-template-adway
```

### 2. Откройте в браузере

Просто откройте `index.html` в браузере или используйте Live Server:

```bash
# Если у вас установлен Live Server в VS Code
# Нажмите: Right-click на index.html → Open with Live Server
```

### 3. Используйте MokkyDev API (опционально)

Чтобы подключить реальный API вместо mock данных:

1. Перейдите на [Mocky.io](https://www.mocky.io/) или [MokkyDev](https://mockend.com/)
2. Создайте endpoint с JSON данными вашего блога
3. Обновите URL в `js/api/ApiService.js`:

```javascript
// В конструкторе ApiService измените baseURL
const apiService = new ApiService('https://your-mock-api.com/v1');
```

## 📝 Структура компонентов

### Header Component
```javascript
import Header from './js/components/Header.js';

const header = new Header({
    logo: 'NEONBLOG',
    homeLink: 'index.html'
});
header.mount('#header');
```

### PostCard Component
```javascript
import PostCard from './js/components/PostCard.js';

const card = new PostCard({
    id: 1,
    title: 'Заголовок',
    description: 'Описание',
    date: '08 октября 2025'
});

console.log(card.getHTML()); // Получить HTML
```

### PostForm Component
```javascript
import PostForm from './js/components/PostForm.js';

const form = new PostForm({
    title: 'Создать пост',
    submitButtonText: 'Опубликовать',
    onSubmit: (data) => {
        console.log('Форма отправлена:', data);
    }
});
form.mount('#form-container');
```

### PostList Component
```javascript
import PostList from './js/components/PostList.js';

const list = new PostList([post1, post2, post3]);
list.mount('#posts-container');
```

## 🔌 Работа с API

### ApiService методы

```javascript
import ApiService from './js/api/ApiService.js';

// Получить все посты
const posts = await ApiService.getPosts();

// Получить пост по ID
const post = await ApiService.getPost(1);

// Создать новый пост
const newPost = await ApiService.createPost({
    title: 'Новый пост',
    description: 'Описание',
    content: 'Контент'
});

// Обновить пост
const updated = await ApiService.updatePost(1, {
    title: 'Обновленный заголовок'
});

// Удалить пост
await ApiService.deletePost(1);
```

## 📚 Mock данные

Mock данные находятся в `js/api/mockData.js`. Вы можете добавлять, удалять или изменять посты:

```javascript
export const mockPosts = [
    {
        id: 1,
        title: 'Заголовок',
        description: 'Описание',
        content: 'Полный контент',
        date: '08 октября 2025',
        createdAt: '2025-10-08'
    },
    // ... другие посты
];
```

## 🎨 Стилизация

Проект использует CSS переменные для легкой кастомизации:

```css
:root {
    --color-bg: #f5f3f0;
    --color-surface: #ffffff;
    --color-text-primary: #3a3a3a;
    --color-accent-green: #4a6c52;
    --color-accent-terracotta: #d87c4a;
    /* ... другие переменные */
}
```

Измените эти значения в `css/style.css` для изменения всей цветовой схемы.

## 🔐 Развертывание на GitHub Pages

### 1. Инициализируйте Git репозиторий

```bash
git init
git add .
git commit -m "Initial commit"
```

### 2. Добавьте remote репозиторий

```bash
git remote add origin https://github.com/YOUR_USERNAME/blog-template-adway.git
git branch -M main
git push -u origin main
```

### 3. Включите GitHub Pages

1. Перейдите в Settings репозитория
2. Найдите раздел "Pages"
3. Выберите branch `main` и папку `/ (root)`
4. Сохраните

Ваш сайт будет доступен по адресу: `https://YOUR_USERNAME.github.io/blog-template-adway`

## 📖 Примеры использования

### Создание нового поста

```javascript
// js/pages/add.js

async function handleSubmit(formData) {
    try {
        const postData = {
            ...formData,
            date: new Date().toLocaleDateString('ru-RU'),
            createdAt: new Date().toISOString()
        };

        // Отправить на API
        await ApiService.createPost(postData);
        
        // Перенаправить на главную
        window.location.href = 'index.html';
    } catch (error) {
        console.error('Ошибка:', error);
    }
}
```

### Загрузка и отображение постов

```javascript
// js/pages/index.js

async function loadPosts() {
    try {
        // Получить посты
        const posts = await ApiService.getPosts();
        
        // Отобразить список
        const postList = new PostList(posts);
        postList.mount('#posts-container');
    } catch (error) {
        console.error('Ошибка при загрузке:', error);
    }
}

document.addEventListener('DOMContentLoaded', loadPosts);
```

## 🛠️ Доступные скрипты

Проект использует ванильный JavaScript, поэтому не требует build-процесса. Просто откройте HTML файлы в браузере.

### Рекомендуемые инструменты

- **VS Code** с расширением Live Server
- **Git** для контроля версий
- **Любой современный браузер**

## 📱 Поддерживаемые браузеры

- Chrome/Edge (последние версии)
- Firefox (последние версии)
- Safari (последние версии)
- Мобильные браузеры

## 🐛 Решение проблем

### CORS ошибки при использовании API

Убедитесь, что API endpoint поддерживает CORS. Используйте [Mocky.io](https://www.mocky.io/) или аналогичные сервисы, которые поддерживают CORS по умолчанию.

### Модули не загружаются

Используйте `file://` через Live Server, не напрямую. Модули требуют HTTP/HTTPS.

### Стили не применяются

Проверьте, что CSS файл загружен правильно в консоли браузера (F12).

## 📞 Контакты и поддержка

- GitHub Issues: [Создать issue](https://github.com/Dulatttt/blog-template-adway/issues)
- Email: your-email@example.com

## 📄 Лицензия

MIT License - чувствуйте себя свободно использовать этот проект в своих целях.

## 🙏 Спасибо за использование!

Если проект вам нравится, дайте ему ⭐ на GitHub!

---

**Создано с ❤️ для веб-разработчиков**
