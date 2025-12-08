/**
 * Главная страница с списком постов
 */
import Header from '../components/Header.js';
import PostList from '../components/PostList.js';
import ApiService from '../api/ApiService.js';
import { mockPosts } from '../api/mockData.js';

// Инициализируем Header
const header = new Header({
    logo: 'NEONBLOG',
    homeLink: 'index.html'
});
header.mount('#header');

// Инициализируем список постов
const postList = new PostList();

// Получаем посты с API или используем mock данные
async function loadPosts() {
    try {
        // Попытаемся получить посты с API
        // const posts = await ApiService.getPosts();
        // Для демонстрации используем mock данные
        const posts = mockPosts;
        postList.setPosts(posts);
        postList.mount('#posts-container');
    } catch (error) {
        console.error('Ошибка при загрузке постов:', error);
        // Используем mock данные в случае ошибки
        postList.setPosts(mockPosts);
        postList.mount('#posts-container');
    }
}

// Загружаем посты при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadPosts();
});
