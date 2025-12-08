/**
 * Страница редактирования поста
 */
import Header from '../components/Header.js';
import PostForm from '../components/PostForm.js';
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
 * Загрузить пост и инициализировать форму
 */
async function loadPostAndInitForm() {
    try {
        const postId = getPostIdFromURL();
        
        // Получаем пост из mock данных
        const post = mockPosts.find(p => p.id == postId);
        
        if (!post) {
            throw new Error('Пост не найден');
        }

        // Инициализируем форму с данными поста
        const postForm = new PostForm({
            title: 'Редактировать пост',
            submitButtonText: 'Сохранить изменения',
            initialData: post,
            onSubmit: async (formData) => {
                await handleSubmit(post.id, formData);
            }
        });

        postForm.mount('#form-container');
    } catch (error) {
        console.error('Ошибка при загрузке поста:', error);
        displayError('Пост не найден или произошла ошибка при загрузке.');
    }
}

/**
 * Обработчик отправки формы
 */
async function handleSubmit(postId, formData) {
    try {
        const button = document.querySelector('.btn-primary');
        const originalText = button.textContent;
        button.disabled = true;
        button.textContent = 'Сохранение...';

        const postData = {
            ...formData,
            updatedAt: new Date().toISOString()
        };

        // Отправляем на API
        // const response = await ApiService.updatePost(postId, postData);
        
        console.log('Пост успешно обновлен:', postData);
        
        alert('✓ Пост успешно обновлен!');
        window.location.href = `post.html?id=${postId}`;

    } catch (error) {
        console.error('Ошибка при обновлении поста:', error);
        alert('✗ Ошибка при сохранении поста. Пожалуйста, попробуйте снова.');
        
        const button = document.querySelector('.btn-primary');
        button.disabled = false;
        button.textContent = 'Сохранить изменения';
    }
}

/**
 * Отобразить ошибку
 */
function displayError(message) {
    const container = document.querySelector('#form-container');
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
    loadPostAndInitForm();
});
