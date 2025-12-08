/**
 * Страница создания нового поста
 */
import Header from '../components/Header.js';
import PostForm from '../components/PostForm.js';
import ApiService from '../api/ApiService.js';

// Инициализируем Header
const header = new Header({
    logo: 'NEONBLOG',
    homeLink: 'index.html'
});
header.mount('#header');

// Инициализируем форму
const postForm = new PostForm({
    title: 'Создать новую запись',
    submitButtonText: 'Опубликовать',
    onSubmit: async (formData) => {
        await handleSubmit(formData);
    }
});

postForm.mount('#form-container');

/**
 * Обработчик отправки формы
 */
async function handleSubmit(formData) {
    try {
        // Показываем сообщение о загрузке
        const button = document.querySelector('.btn-primary');
        const originalText = button.textContent;
        button.disabled = true;
        button.textContent = 'Опубликование...';

        // Подготавливаем данные
        const postData = {
            ...formData,
            date: new Date().toLocaleDateString('ru-RU', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }),
            createdAt: new Date().toISOString()
        };

        // Отправляем на API
        // const response = await ApiService.createPost(postData);
        
        // Для демонстрации просто показываем успех
        console.log('Пост успешно создан:', postData);
        
        // Показываем успешное сообщение
        alert('✓ Пост успешно опубликован!');
        
        // Перенаправляем на главную страницу
        window.location.href = 'index.html';

    } catch (error) {
        console.error('Ошибка при создании поста:', error);
        alert('✗ Ошибка при публикации поста. Пожалуйста, попробуйте снова.');
        
        // Восстанавливаем кнопку
        const button = document.querySelector('.btn-primary');
        button.disabled = false;
        button.textContent = 'Опубликовать';
    }
}
