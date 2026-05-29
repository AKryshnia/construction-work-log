# Construction Work Log — Журнал работ на строительном объекте

Небольшой внутренний fullstack-инструмент для учёта выполненных работ на
строительном объекте. Позволяет вести список записей журнала, фильтровать их по
дате, добавлять, редактировать и удалять записи, а вид работ выбирать из
предзаполненного справочника.

![Интерфейс журнала работ](docs/screenshot.png)

## Стек

| Слой        | Технологии                                  |
|-------------|---------------------------------------------|
| Frontend    | Next.js 14 (App Router), React 18, TypeScript, Ant Design 5, TanStack Query 5 |
| Backend     | NestJS 11, TypeScript                        |
| База данных | MySQL 8                                      |
| ORM         | Prisma 6                                      |
| Запуск      | Docker Compose                               |

## Почему выбран этот стек

Стек подобран близко к стеку вакансии (Next.js, React, NestJS, MySQL).

- **NestJS + Prisma** дают типизированный, предсказуемый бэкенд: DTO с валидацией,
  явная модель данных и понятные слои controller → service → ORM.
- **MySQL** хранит рабочие данные; ничего не держится в памяти, JSON-файлах или
  `localStorage`.
- **Next.js + Ant Design** позволяют быстро собрать аккуратный интерфейс
  внутреннего учётного инструмента без собственной дизайн-системы.
- **TanStack Query** убирает ручную работу с состоянием загрузки/ошибок и
  аккуратно инвалидирует список после create/update/delete.
- **Docker Compose** поднимает всю связку (MySQL + backend + frontend) одной
  командой.

## Что реализовано

- Список записей журнала: дата, вид работ, объём, единица измерения, исполнитель,
  комментарий и действия.
- Фильтр по дате (с / по) со сбросом и сортировка по дате (по возрастанию /
  убыванию; по умолчанию — сначала новые).
- Добавление записи через форму в модальном окне.
- Редактирование записи через ту же форму.
- Удаление записи с подтверждением (`Popconfirm`).
- Справочник видов работ: вид выбирается из выпадающего списка, при выборе
  автоматически подставляется единица измерения по умолчанию (её можно изменить).
- Серверная валидация DTO и проверка существования вида работ.
- Состояния интерфейса: загрузка, пустой список, ошибка загрузки, ошибки
  валидации формы, сообщения об успехе.
- Адаптивный интерфейс: на десктопе таблица, на мобильном — карточки записей;
  доступность (заголовок `h1`, `aria-label` для контролов и действий).
- CORS для локальной работы фронтенда с бэкендом.

## Структура проекта

```text
construction-work-log/
  backend/            # NestJS API + Prisma
    prisma/
      schema.prisma   # модель данных
      migrations/     # SQL-миграции (prisma migrate)
      seed.ts         # идемпотентный seed справочника
    src/
      prisma/                 # PrismaModule/PrismaService
      health/                 # health-check эндпоинт
      work-types/             # справочник видов работ
      work-log-entries/       # CRUD журнала + DTO + маппер
    docker-entrypoint.sh      # migrate deploy → seed → start
  frontend/           # Next.js + Ant Design
    src/
      api/            # слой запросов к API
      hooks/          # хуки TanStack Query
      types/          # общие типы
      lib/            # утилиты (форматирование даты)
      components/     # WorkLogPage / Filters / Table / Cards / FormModal
  docs/
  docker-compose.yml
  .env.example
```

## Запуск через Docker Compose

Требуется установленный Docker с Docker Compose v2+.

```bash
# 1. Создать .env из примера
cp .env.example .env

# 2. Поднять всю связку (сборка образов + запуск)
docker compose up --build
```

Миграции и seed применяются автоматически при старте backend-контейнера
(см. `backend/docker-entrypoint.sh`): сначала `prisma migrate deploy`, затем
идемпотентный `prisma db seed`, затем запуск приложения. Backend ждёт готовности
MySQL через healthcheck (`depends_on: service_healthy`), без фиксированных
`sleep`.

После старта:

- Фронтенд: <http://localhost:3000>
- Backend API: <http://localhost:3001>
- MySQL: `localhost:3306`

Остановка и полная очистка (вместе с томом базы):

```bash
docker compose down -v
```

## Миграции и seed

При запуске через Docker Compose делать ничего не нужно — миграции и seed
выполняются автоматически. Команды на случай ручного запуска (из каталога
`backend/`):

```bash
npm install
npx prisma generate         # сгенерировать Prisma Client
npx prisma migrate deploy   # применить миграции
npx prisma db seed          # заполнить справочник видов работ (идемпотентно)
```

Seed заполняет справочник начальными видами работ через `upsert` по уникальному
имени, поэтому его можно запускать повторно без дублей.

## API

Базовый адрес: `http://localhost:3001`

| Метод  | Путь                      | Описание                                            |
|--------|---------------------------|-----------------------------------------------------|
| GET    | `/health`                 | Проверка работоспособности: `{ "status": "ok" }`    |
| GET    | `/work-types`             | Справочник видов работ                              |
| GET    | `/work-log-entries`       | Список записей (вместе с данными вида работ)         |
| POST   | `/work-log-entries`       | Создать запись                                      |
| PATCH  | `/work-log-entries/:id`   | Обновить запись                                      |
| DELETE | `/work-log-entries/:id`   | Удалить запись                                       |

`GET /health` используется как Docker healthcheck для backend-контейнера.

Параметры `GET /work-log-entries`:

- `dateFrom` — дата начала диапазона (`YYYY-MM-DD`);
- `dateTo` — дата конца диапазона (`YYYY-MM-DD`);
- `sort` — направление сортировки по дате: `asc` или `desc` (по умолчанию `desc`).

Правила валидации записи:

- `workDate` — обязателен, ISO-дата;
- `workTypeId` — обязателен, должен существовать в справочнике;
- `volumeValue` — обязателен, больше 0;
- `volumeUnit` — обязателен;
- `performerName` — обязателен;
- `comment` — необязателен.

Ошибки возвращаются понятным JSON (без stack trace): `400` — ошибка валидации
или несуществующий вид работ, `404` — запись не найдена.

## Модель данных

```text
WorkType                         WorkLogEntry
- id                             - id
- name (unique)                  - workDate
- defaultUnit                    - workTypeId  ──► WorkType
- createdAt                      - volumeValue
                                 - volumeUnit
                                 - performerName
                                 - comment
                                 - createdAt
                                 - updatedAt
```

`WorkLogEntry` принадлежит одному `WorkType`.

## Переменные окружения

Хранятся в `.env` (в репозиторий не коммитятся), пример — в `.env.example`:

```env
MYSQL_ROOT_PASSWORD=root
MYSQL_DATABASE=construction_work_log
MYSQL_USER=app_user
MYSQL_PASSWORD=app_password

DATABASE_URL="mysql://app_user:app_password@mysql:3306/construction_work_log"
BACKEND_PORT=3001

NEXT_PUBLIC_API_URL=http://localhost:3001
```

`NEXT_PUBLIC_API_URL` встраивается в клиентский код на этапе сборки и используется
браузером, поэтому указывает на адрес backend на хосте (`localhost:3001`).

## Возможное развитие

В обязательный объём тестового задания не входит, но может быть добавлено далее:

- авторизация и роли пользователей;
- несколько строительных объектов;
- экспорт журнала (Excel/PDF);
- загрузка фотоотчётов;
- история изменений записей;
- статусы проверки/согласования записей.
