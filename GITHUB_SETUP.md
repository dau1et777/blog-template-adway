# 🚀 Инструкция по загрузке на GitHub

## Вариант 1: Если вы хотите добавить это к своему существующему репозиторию

### Шаг 1: Измените remote URL на свой репозиторий

```bash
cd c:\Users\konra\blog-template-adway

# Удалите текущий remote
git remote remove origin

# Добавьте свой remote (замените USERNAME на ваш логин GitHub)
git remote add origin https://github.com/USERNAME/blog-template-adway.git

# Или если используете SSH:
git remote add origin git@github.com:USERNAME/blog-template-adway.git
```

### Шаг 2: Загрузите изменения на GitHub

```bash
git push -u origin main
```

## Вариант 2: Если хотите создать новый репозиторий на GitHub

1. Перейдите на GitHub: https://github.com/new
2. Создайте новый репозиторий с названием `blog-template-adway`
3. Затем выполните:

```bash
cd c:\Users\konra\blog-template-adway

# Удалите старый remote
git remote remove origin

# Добавьте новый remote
git remote add origin https://github.com/YOUR_USERNAME/blog-template-adway.git

# Загрузите
git push -u origin main
```

## Вариант 3: Если у вас есть SSH ключ (более безопасно)

```bash
cd c:\Users\konra\blog-template-adway

git remote remove origin
git remote add origin git@github.com:YOUR_USERNAME/blog-template-adway.git
git push -u origin main
```

## 🔑 Если вас просит пароль

Используйте Personal Access Token вместо пароля:

1. Перейдите: https://github.com/settings/tokens
2. Нажмите "Generate new token (classic)"
3. Дайте права: `repo` (full control of private repositories)
4. Скопируйте token
5. Когда git просит пароль, введите этот token

## ✅ Проверка

После загрузки выполните:

```bash
git status
git log -1  # Покажет последний коммит
```

---

**Все изменения готовы к загрузке!** Структура проекта теперь полностью модульная с компонентами.
