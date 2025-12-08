/**
 * API Service
 * Сервис для работы с MokkyDev API используя fetch
 */

class ApiService {
    constructor(baseURL = 'https://run.mocky.io/v3') {
        this.baseURL = baseURL;
        this.timeout = 5000;
    }

    /**
     * Получить все посты
     */
    async getPosts() {
        try {
            const response = await this.fetch('/posts');
            return response;
        } catch (error) {
            console.error('Ошибка при получении постов:', error);
            throw error;
        }
    }

    /**
     * Получить пост по ID
     */
    async getPost(id) {
        try {
            const response = await this.fetch(`/posts/${id}`);
            return response;
        } catch (error) {
            console.error(`Ошибка при получении поста ${id}:`, error);
            throw error;
        }
    }

    /**
     * Создать новый пост
     */
    async createPost(postData) {
        try {
            const response = await this.fetch('/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(postData),
            });
            return response;
        } catch (error) {
            console.error('Ошибка при создании поста:', error);
            throw error;
        }
    }

    /**
     * Обновить пост
     */
    async updatePost(id, postData) {
        try {
            const response = await this.fetch(`/posts/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(postData),
            });
            return response;
        } catch (error) {
            console.error(`Ошибка при обновлении поста ${id}:`, error);
            throw error;
        }
    }

    /**
     * Удалить пост
     */
    async deletePost(id) {
        try {
            const response = await this.fetch(`/posts/${id}`, {
                method: 'DELETE',
            });
            return response;
        } catch (error) {
            console.error(`Ошибка при удалении поста ${id}:`, error);
            throw error;
        }
    }

    /**
     * Основной метод fetch с обработкой ошибок
     */
    async fetch(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        
        const config = {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
        };

        try {
            const response = await Promise.race([
                fetch(url, config),
                new Promise((_, reject) =>
                    setTimeout(() => reject(new Error('Request timeout')), this.timeout)
                ),
            ]);

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    /**
     * Установить базовый URL
     */
    setBaseURL(url) {
        this.baseURL = url;
        return this;
    }

    /**
     * Установить таймаут
     */
    setTimeout(ms) {
        this.timeout = ms;
        return this;
    }
}

export default new ApiService();
