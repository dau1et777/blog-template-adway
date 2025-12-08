/**
 * PostForm Component
 * Компонент для создания/редактирования поста
 */
class PostForm {
    constructor(config = {}) {
        this.config = {
            title: config.title || 'Создать новую запись',
            onSubmit: config.onSubmit || (() => {}),
            submitButtonText: config.submitButtonText || 'Опубликовать',
            initialData: config.initialData || null,
            ...config
        };
        this.formElement = null;
    }

    render() {
        const data = this.config.initialData || {};
        
        return `
            <section class="glass-panel">
                <h1 class="post-title">${this.config.title}</h1>
                <form id="post-form">
                    <div class="form-group">
                        <label for="title">Заголовок</label>
                        <input 
                            type="text" 
                            id="title" 
                            name="title"
                            class="form-control" 
                            placeholder="Название вашей истории..." 
                            value="${data.title || ''}"
                            required
                        >
                    </div>

                    <div class="form-group">
                        <label for="description">Краткое описание</label>
                        <textarea 
                            id="description" 
                            name="description"
                            rows="3" 
                            class="form-control" 
                            placeholder="Несколько слов о главном..." 
                            required
                        >${data.description || ''}</textarea>
                    </div>

                    <div class="form-group">
                        <label for="content">Полное содержание</label>
                        <textarea 
                            id="content" 
                            name="content"
                            rows="10" 
                            class="form-control" 
                            placeholder="Расскажите обо всем в деталях..." 
                            required
                        >${data.content || ''}</textarea>
                    </div>
                    
                    <button type="submit" class="btn btn-primary">${this.config.submitButtonText}</button>
                </form>
            </section>
        `;
    }

    mount(selector) {
        const element = document.querySelector(selector);
        if (element) {
            element.innerHTML = this.render();
            this.formElement = document.querySelector('#post-form');
            this.attachListeners();
        }
    }

    attachListeners() {
        if (this.formElement) {
            this.formElement.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = new FormData(this.formElement);
                const data = Object.fromEntries(formData);
                this.config.onSubmit(data);
            });
        }
    }

    getFormData() {
        if (!this.formElement) return null;
        const formData = new FormData(this.formElement);
        return Object.fromEntries(formData);
    }
}

export default PostForm;
