/**
 * PostCard Component
 * Компонент для отображения карточки поста
 */
class PostCard {
    constructor(post) {
        this.post = {
            id: post.id || '',
            title: post.title || 'Без названия',
            description: post.description || '',
            date: post.date || new Date().toLocaleDateString('ru-RU'),
            link: post.link || 'post.html',
            ...post
        };
    }

    render() {
        return `
            <section class="post-card glass-panel">
                <a href="${this.post.link}">
                    <div class="post-meta">
                        <time datetime="${this.post.date}">${this.post.date}</time>
                    </div>
                    <h2 class="post-title">${this.post.title}</h2>
                    <p class="post-description">${this.post.description}</p>
                </a>
            </section>
        `;
    }

    getHTML() {
        return this.render();
    }
}

export default PostCard;
