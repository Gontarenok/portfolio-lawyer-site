# Анна Петрова — сайт-визитка юриста

Многостраничный статический сайт на Astro 4+ с Tailwind CSS для частного юриста по семейному и наследственному праву.

## Быстрый старт

```bash
# Установка зависимостей
npm install

# Режим разработки (http://localhost:4321)
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр собранного сайта
npm run preview
```

## Стек

- **Astro 4+** — статическая генерация страниц (SSG)
- **Tailwind CSS 4** — стилизация через `@tailwindcss/vite`
- **Content Collections** — Markdown-контент для услуг
- **@astrojs/sitemap** — автоматическая генерация sitemap.xml

Без React/Vue — только нативные Astro-компоненты.

## Структура проекта

```
lawyer-site/
├── public/
│   ├── favicon.svg          # Иконка сайта
│   ├── og-default.svg       # OG-изображение по умолчанию
│   └── robots.txt           # Файл для поисковых роботов
├── src/
│   ├── components/
│   │   ├── ContactForm.astro   # Форма с валидацией и toast
│   │   ├── Footer.astro
│   │   ├── Header.astro        # Sticky-шапка с эффектом скролла
│   │   └── ServiceCard.astro
│   ├── content/
│   │   ├── config.ts           # Схема Content Collections
│   │   └── services/           # Markdown-файлы услуг
│   │       ├── family-law.md
│   │       ├── inheritance-law.md
│   │       ├── corporate-disputes.md
│   │       └── real-estate-disputes.md
│   ├── data/
│   │   └── site.ts             # Контакты, навигация, SEO-данные
│   ├── layouts/
│   │   └── BaseLayout.astro    # Общий layout с SEO и OG-тегами
│   ├── pages/
│   │   ├── index.astro           # Главная
│   │   ├── about.astro           # Обо мне
│   │   ├── contacts.astro        # Контакты
│   │   └── services/
│   │       ├── index.astro       # Список услуг
│   │       └── [slug].astro      # Динамическая страница услуги
│   └── styles/
│       └── global.css            # Tailwind + кастомная тема
├── astro.config.mjs
└── package.json
```

## Страницы

| URL | Описание |
|-----|----------|
| `/` | Главная: hero, услуги, блок «Об Анне», CTA |
| `/services` | Список услуг по категориям |
| `/services/[slug]` | Детальная страница услуги |
| `/about` | Биография, образование, опыт, отзывы |
| `/contacts` | Контакты, форма, плейсхолдер карты |

## Как добавить новую услугу

1. Создайте файл в `src/content/services/`, например `mediation.md`:

```markdown
---
title: Медиация
shortDescription: Досудебное урегулирование семейных и наследственных споров.
order: 5
category: Family Law
---

## Медиация

Текст страницы услуги в формате Markdown...
```

2. Поля frontmatter:

| Поле | Тип | Описание |
|------|-----|----------|
| `title` | string | Название услуги |
| `shortDescription` | string | Краткое описание для карточек |
| `order` | number | Порядок сортировки |
| `category` | enum | `Family Law`, `Inheritance Law`, `Corporate Disputes`, `Real Estate Disputes` |

3. Имя файла (`mediation.md`) становится URL-slug: `/services/mediation`

4. Пересоберите проект — Astro автоматически сгенерирует новую страницу через `getStaticPaths()` в `src/pages/services/[slug].astro`.

## Как добавить новую контентную страницу

1. Создайте файл в `src/pages/`, например `src/pages/blog.astro`
2. Используйте `BaseLayout` для SEO и общей обёртки:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="Блог" description="Статьи по семейному праву">
  <!-- контент страницы -->
</BaseLayout>
```

3. Добавьте пункт в навигацию в `src/data/site.ts`:

```ts
export const navItems = [
  // ...
  { href: '/blog', label: 'Блог' },
];
```

4. Sitemap обновится автоматически при сборке.

## Настройка сайта

Основные данные (контакты, ИНН, ОГРН, URL) — в `src/data/site.ts`.

URL сайта для sitemap и canonical — в `astro.config.mjs`:

```js
site: 'https://anna-petrova-lawyer.ru',
```

## SEO

- Метатеги и Open Graph — в `BaseLayout.astro`
- `robots.txt` — в `public/robots.txt`
- `sitemap-index.xml` — генерируется автоматически при сборке

## Форма обратной связи

Форма на `/contacts` работает только на клиенте: валидация полей и toast-уведомление при «отправке». Бэкенд не подключён.
