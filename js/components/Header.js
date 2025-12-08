/**
 * Header Component
 * Компонент для отображения заголовка приложения
 */
class Header {
    constructor(config = {}) {
        this.config = {
            logo: config.logo || 'NEONBLOG',
            homeLink: config.homeLink || 'index.html',
            ...config
        };
    }

    render() {
        return `
            <header class="main-header">
                <div class="container">
                    <a href="${this.config.homeLink}" class="logo">${this.config.logo}</a>
                    <nav class="main-nav">
                        <a href="add.html">Новый пост</a>
                    </nav>
                </div>
            </header>
        `;
    }

    mount(selector) {
        const element = document.querySelector(selector);
        if (element) {
            element.innerHTML = this.render();
        }
    }
}

export default Header;
