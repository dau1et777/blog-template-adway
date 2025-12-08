/**
 * Страница просмотра поста
 */
import Header from '../components/Header.js';
import ApiService from '../api/ApiService.js';
import { mockPosts } from '../api/mockData.js';

// Инициализируем Header
const header = new Header({
    logo: 'NEONBLOG',
    homeLink: 'index.html'
});
header.mount('#header');

/**
 * Получить ID поста из URL параметров
 */
function getPostIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id') || 1;
}

/**
 * Загрузить и отобразить пост
 */
async function loadPost() {
    try {
        const postId = getPostIdFromURL();
        
        // Получаем пост из mock данных
        const post = mockPosts.find(p => p.id == postId);
        
        if (!post) {
            throw new Error('Пост не найден');
        }

        displayPost(post);
    } catch (error) {
        console.error('Ошибка при загрузке поста:', error);
        displayError('Пост не найден или произошла ошибка при загрузке.');
    }
}

/**
 * Отобразить пост
 */
function displayPost(post) {
    const container = document.querySelector('main');
    if (container) {
        container.innerHTML = `
            <article class="post-detail glass-panel">
                <div class="post-header">
                    <time datetime="${post.createdAt || post.date}" class="post-date">${post.date}</time>
                </div>
                <h1 class="post-title">${post.title}</h1>
                <div class="post-content">
                    <p>${post.content || post.description}</p>
                </div>
                <div class="post-actions">
                    <a href="index.html" class="btn btn-secondary">← Вернуться к постам</a>
                    <a href="edit.html?id=${post.id}" class="btn btn-primary">Редактировать</a>
                </div>
            </article>
        `;
    }
}

/**
 * Отобразить ошибку
 */
function displayError(message) {
    const container = document.querySelector('main');
    if (container) {
        container.innerHTML = `
            <div class="error-message glass-panel">
                <h2>Ошибка</h2>
                <p>${message}</p>
                <a href="index.html" class="btn btn-primary">Вернуться на главную</a>
            </div>
        `;
    }
}

// Загружаем пост при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadPost();
});
