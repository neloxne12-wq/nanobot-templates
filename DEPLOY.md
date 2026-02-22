# Развёртывание Mini App «Шаблоны»

## Шаг 1: Аккаунт GitHub (если нет)

1. Зайди на [github.com](https://github.com)
2. Нажми **Sign up** и создай аккаунт
3. Войди в аккаунт

---

## Шаг 2: Репозиторий для Mini App

### Вариант А: Отдельный репозиторий (проще для Vercel)

1. На GitHub нажми **+** → **New repository**
2. Имя: `nanobot-templates` (или любое)
3. Public, без README
4. **Create repository**

5. Открой терминал в папке `templates-app`:
   ```powershell
   cd c:\Users\RedCap\nanobot\templates-app
   git init
   git add .
   git commit -m "Initial templates mini app"
   git branch -M main
   git remote add origin https://github.com/ТВОЙ_ЮЗЕРНЕЙМ/nanobot-templates.git
   git push -u origin main
   ```
   Замени `ТВОЙ_ЮЗЕРНЕЙМ` на свой логин GitHub.

---

## Шаг 3: Vercel (бесплатный хостинг)

1. Зайди на [vercel.com](https://vercel.com)
2. Нажми **Sign Up** → выбери **Continue with GitHub**
3. Разреши доступ Vercel к GitHub

4. Нажми **Add New** → **Project**
5. Выбери репозиторий `nanobot-templates`
6. **Root Directory** оставь `./` или выбери папку с index.html
7. **Framework Preset**: Other
8. Нажми **Deploy**

9. Через 1–2 минуты появится ссылка:  
   `https://nanobot-templates-xxx.vercel.app`

---

## Шаг 4: Подключение к боту

1. Открой `c:\Users\RedCap\nanobot\.env`
2. Добавь строку (подставь свой URL из Vercel):
   ```
   TEMPLATES_APP_URL=https://nanobot-templates-xxx.vercel.app
   ```
3. Перезапусти бота

---

## Шаг 5: Проверка

1. Открой бота в Telegram
2. В главном меню должна появиться кнопка **📋 Шаблоны**
3. Нажми на неё — откроется Mini App с шаблонами

---

## Альтернатива: GitHub Pages

1. В репозитории GitHub: **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main`, папка: `/ (root)`
4. Сохрани
5. Через пару минут будет URL:  
   `https://ТВОЙ_ЮЗЕРНЕЙМ.github.io/nanobot-templates/`
6. В `.env`:
   ```
   TEMPLATES_APP_URL=https://ТВОЙ_ЮЗЕРНЕЙМ.github.io/nanobot-templates/
   ```

---

## Редактирование шаблонов

Файл `templates-app/app.js` — массив `TEMPLATES`. Добавляй объекты:

```javascript
{
  id: "уникальный_id",
  name: "🎯 Название",
  prompt: "текст промпта для генерации"
}
```

После правок сделай `git add .`, `git commit`, `git push` — Vercel обновит сайт сам.
