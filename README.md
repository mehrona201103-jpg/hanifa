# ASTRA TECH

Сайт IT-студии из Худжанда на русском, таджикском и английском языках. React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide и Three.js. Проект работает на статическом хостинге. Шрифты и изображения поставляются вместе с сайтом.

## Запуск

Понадобятся Node.js 22 LTS с npm и терминал. Распакуйте архив и перейдите в папку `astra-tech`, где находится `package.json`. Для установки по зафиксированному списку версий выполните

```bash
npm ci
npm run dev
```

Откройте [http://localhost:5173](http://localhost:5173). Команда `npm install` тоже подходит для первого запуска. Для проверки готовой версии выполните

```bash
npm run typecheck
npm run build
npm test
npm run preview
```

Проверьте [http://localhost:4173](http://localhost:4173). В архиве уже присутствует готовая папка `dist`. Размещайте её содержимое в корне домена через HTTP или HTTPS. Для обычного просмотра нужен локальный сервер, так как ссылки на ресурсы начинаются с корня сайта.

## Разделы и демонстрации

- Главная содержит `#home`, `#services`, `#portfolio`, `#about`, `#pricing` и `#contact`.
- `/demo/fashion/` содержит каталог одежды, корзину, изменение количества и расчёт суммы.
- `/demo/restaurant/` содержит категории меню и предварительный просмотр бронирования с выбором даты, времени, места и числа гостей.
- `/demo/luxury/` показывает часы с тремя вариантами отделки. Повернуть модель можно перетаскиванием или ползунком с клавиатуры. Без WebGL 2 отображается изображение. Модуль Three.js загружается только на этой странице.
- Для неизвестных адресов есть отдельная страница `404.html`. Сборка создаёт собственный HTML для каждой из четырёх страниц, поэтому общая переадресация всех URL на главную не нужна.

Все примеры в портфолио демонстрационные. Заказы, бронирования и платежи по ним не принимаются.

## Контакты и обработка заявок

В [src/config/site.ts](src/config/site.ts) находятся все внешние контакты. Пока поля пусты, соответствующие каналы подписаны как ненастроенные. Подставьте только проверенные адреса студии.

| Поле | Что указать |
| --- | --- |
| contacts.telegram | Полный HTTPS-адрес профиля t.me |
| contacts.whatsapp | Ссылку wa.me с международным номером без знака плюс и пробелов |
| contacts.instagram | Полный HTTPS-адрес профиля Instagram |
| contacts.email | Публичный адрес почты без префикса mailto |
| formEndpoint | Необязательный HTTPS-адрес собственного сервера приёма заявок |

В режиме без сервера посетитель заполняет обязательные поля, проверяет адрес почты и готовит текст. Его можно скопировать, скачать или передать через системное меню «Поделиться», если браузер поддерживает эту функцию. После заполнения email появится кнопка открытия черновика в почтовой программе. Посетитель сам отправляет письмо. Сайт не хранит персональные данные в localStorage. В нём сохраняется только язык под ключом `astra-lang`.

При подключении сервера форма отправляет POST с Content-Type application/json и полями `name`, `email`, `project`, `message`. Подтверждение показывается только при HTTP 2xx и JSON с полем `ok`, равным `true`. На ошибке доступен текст для ручной отправки. Таймаут равен 15 секундам. На сервере настройте повторную валидацию, CORS для сайта, ограничение частоты запросов и безопасное хранение данных. Перед подключением протестируйте фактическое получение заявки и разместите условия обработки данных. Не добавляйте секретные ключи или пароли в клиентский проект.

Проверьте описания, состав пакетов и цены в трёх словарях `src/translations/`. Меню отображает код TJ, а документ использует языковой код `tg`. После изменений запустите сборку заново.

## GitHub

Исходники проекта находятся в [отдельной ветке astra-tech](https://github.com/mehrona201103-jpg/hanifa/tree/astra-tech). Для обновления сайта удобно клонировать только эту ветку.

```bash
git clone --single-branch --branch astra-tech https://github.com/mehrona201103-jpg/hanifa.git astra-tech
cd astra-tech
npm ci
```

Отредактируйте контакты и проверьте сайт. Затем выполните

```bash
git add src/config/site.ts
git commit -m "Update ASTRA TECH contacts"
git push origin astra-tech
```

Основная ветка репозитория используется другим проектом. Оставьте её без изменений. Если нужна независимая копия, создайте на GitHub новый пустой репозиторий, откройте распакованную папку проекта и подставьте свой логин в команду с адресом.

```bash
git init -b main
git add .
git commit -m "Publish ASTRA TECH"
git remote add origin https://github.com/YOUR_LOGIN/astra-tech.git
git push -u origin main
```

## Публикация на Render

В Dashboard выберите New → Static Site, подключите GitHub и репозиторий. Для текущего сайта используйте ветку `astra-tech`, для отдельной копии — её основную ветку. Корневая директория репозитория содержит package.json.

| Настройка | Значение |
| --- | --- |
| Build Command | `npm ci --include=dev && npm run build` |
| Publish Directory | `dist` |
| SKIP_INSTALL_DEPS | `true` при явном npm ci |
| Node.js | 22, задан в .node-version |
| Auto-Deploy | При обновлении выбранной ветки |

Для собственного домена привяжите его в Render, дождитесь выпуска HTTPS и задайте переменную сборки `SITE_URL` с полным публичным адресом вида `https://example.org`. Без неё сборка берёт `RENDER_EXTERNAL_URL` у Render, а при локальной сборке использует `http://localhost:4173`. Адрес влияет на canonical, Open Graph, sitemap.xml и robots.txt. При смене домена запустите повторную сборку.

Для публикации без Git можно загрузить содержимое `dist` в Cloudflare Pages. Сначала пересоберите с переменной `SITE_URL`, соответствующей новому домену. Сохраните `404.html` и `_headers` в корне.

## Автоматические проверки

После сборки `npm test` проверяет статические страницы и ссылки на локальные файлы. Для браузерной проверки исходной конфигурации с пустым сервером нужен Python 3 с Playwright. Освободите порт 4173, тест запускает и останавливает сервер самостоятельно.

```bash
python -m pip install playwright
python -m playwright install chromium
python tests/browser-test.py
```

Для системного Chromium можно задать переменную `CHROMIUM_PATH`. Список выполненных проверок приведён в [QA.md](QA.md).

## Структура проекта

```text
.gitignore
.node-version
.prettierrc
QA.md
README.md
index.html
package-lock.json
package.json
public/_headers
public/favicon.svg
public/media/collection-0.webp
public/media/collection-1.webp
public/media/collection-2.webp
public/media/collection-3.webp
public/media/collection-4.webp
public/media/collection-5.webp
public/media/orbit-mobile.webp
public/media/orbit.webp
public/og.jpg
render.yaml
scripts/build-pages.mjs
src/App.tsx
src/assets/stars.ts
src/components/Header.tsx
src/components/Visuals.tsx
src/components/Watch.tsx
src/components/watchScene.ts
src/config/site.ts
src/hooks/useLanguage.ts
src/main.tsx
src/pages/Demos.tsx
src/sections/Contact.tsx
src/sections/Hero.tsx
src/sections/Home.tsx
src/styles/main.css
src/translations/en.ts
src/translations/index.ts
src/translations/ru.ts
src/translations/tj.ts
tests/browser-test.py
tests/build.test.mjs
tsconfig.json
vite.config.ts
dist/  (готовая сборка прилагается к ZIP и исключена из Git)
```
