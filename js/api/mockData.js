/**
 * Mock Data Configuration
 * Пример данных для интеграции с MokkyDev
 */

export const mockPosts = [
    {
        id: 1,
        title: 'Будущее за Glassmorphism',
        description: 'Почему размытые интерфейсы снова в моде и как создать эффект "матового стекла" с помощью CSS.',
        content: 'Glassmorphism — это современный тренд в веб-дизайне, который вызывает интерес своей элегантностью и эстетикой. Давайте разберемся, почему это работает и как это реализовать.',
        date: '08 октября 2025',
        createdAt: '2025-10-08'
    },
    {
        id: 2,
        title: 'Магия CSS-анимаций',
        description: 'Создаем живые и дышащие интерфейсы без единой строчки JavaScript. От простого к сложному.',
        content: 'CSS-анимации могут сделать ваш сайт неживым и скучным в полностью живым и интерактивным. В этой статье мы рассмотрим различные техники и лучшие практики.',
        date: '05 октября 2025',
        createdAt: '2025-10-05'
    },
    {
        id: 3,
        title: 'TypeScript для начинающих',
        description: 'Введение в статическую типизацию JavaScript и почему это может спасти ваш проект.',
        content: 'TypeScript предоставляет мощный инструмент для создания более надежного кода. Давайте начнем с основ и постепенно перейдем к более сложным концепциям.',
        date: '01 октября 2025',
        createdAt: '2025-10-01'
    }
];

export const mockConfig = {
    apiUrl: 'https://run.mocky.io/v3',
    // Здесь вы можете добавить ID эндпоинтов из MokkyDev
    endpoints: {
        posts: 'd9c68c37-f6cc-4b6c-b2f6-8a7c9b1e2d3a',
        // Добавьте свои эндпоинты
    }
};

/**
 * Преобразование mock данных в формат API
 */
export function formatMockPosts(posts = mockPosts) {
    return {
        success: true,
        data: posts,
        timestamp: new Date().toISOString()
    };
}

/**
 * Преобразование одного поста
 */
export function formatMockPost(post) {
    return {
        success: true,
        data: post,
        timestamp: new Date().toISOString()
    };
}

export default {
    mockPosts,
    mockConfig,
    formatMockPosts,
    formatMockPost
};
