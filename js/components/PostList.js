/**
 * PostList Component
 * Компонент для отображения списка постов
 */
import PostCard from './PostCard.js';

class PostList {
    constructor(posts = []) {
        this.posts = posts;
        this.container = null;
    }

    addPost(post) {
        this.posts.push(post);
        return this;
    }

    addPosts(posts) {
        this.posts = [...this.posts, ...posts];
        return this;
    }

    setPosts(posts) {
        this.posts = posts;
        return this;
    }

    render() {
        if (this.posts.length === 0) {
            return '<p class="no-posts">Постов еще нет</p>';
        }

        return this.posts
            .map(post => new PostCard(post).getHTML())
            .join('');
    }

    mount(selector) {
        this.container = document.querySelector(selector);
        if (this.container) {
            this.container.innerHTML = this.render();
        }
    }

    update(posts) {
        this.setPosts(posts);
        if (this.container) {
            this.container.innerHTML = this.render();
        }
    }
}

export default PostList;
