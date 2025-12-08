/**
 * Страница удаления поста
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
 * Загрузить пост и показать подтверждение
 */
async function loadPostAndShowConfirmation() {
    try {
        const postId = getPostIdFromURL();
        
        // Получаем пост из mock данных
        const post = mockPosts.find(p => p.id == postId);
        
        if (!post) {
            throw new Error('Пост не найден');
        }

        displayConfirmation(post);
    } catch (error) {
        console.error('Ошибка при загрузке поста:', error);
        displayError('Пост не найден или произошла ошибка при загрузке.');
    }
}

/**
 * Отобразить подтверждение удаления
 */
function displayConfirmation(post) {
    const container = document.querySelector('main');
    if (container) {
        container.innerHTML = `
            <div class="delete-confirmation glass-panel">
                <h2>Подтверждение удаления</h2>
                <p>Вы уверены, что хотите удалить пост <strong>"${post.title}"</strong>?</p>
                <p style="color: #d87c4a;">Это действие невозможно отменить.</p>
                <div class="confirmation-actions" style="display: flex; gap: 10px; margin-top: 20px;">
                    <button id="confirm-delete" class="btn btn-danger">Удалить</button>
                    <a href="index.html" class="btn btn-secondary">Отмена</a>
                </div>
            </div>
        `;

        // Добавляем обработчик удаления
        document.getElementById('confirm-delete').addEventListener('click', () => {
            handleDelete(post.id);
        });
    }
}

/**
 * Обработчик удаления
 */
async function handleDelete(postId) {
    try {
        const button = document.getElementById('confirm-delete');
        button.disabled = true;
        button.textContent = 'Удаление...';

        // Отправляем запрос на удаление
        // const response = await ApiService.deletePost(postId);
        
        console.log('Пост успешно удален');
        
        alert('✓ Пост успешно удален!');
        window.location.href = 'index.html';

    } catch (error) {
        console.error('Ошибка при удалении поста:', error);
        alert('✗ Ошибка при удалении поста. Пожалуйста, попробуйте снова.');
        
        const button = document.getElementById('confirm-delete');
        button.disabled = false;
        button.textContent = 'Удалить';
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
    loadPostAndShowConfirmation();
});
