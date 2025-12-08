# SATA - Portfolio Landing Page

**Современный лендинг с Go backend и Next.js frontend**

## 🚀 Tech Stack

### Backend
- **Go 1.21** - основной язык
- **Gin** - веб-фреймворк
- **GORM** - ORM для работы с БД
- **PostgreSQL 15** - база данных
- **gomail.v2** - отправка email уведомлений

### Frontend
- **Next.js 14** - React фреймворк (App Router)
- **TypeScript** - типизация
- **Tailwind CSS** - стилизация
- **Framer Motion** - анимации

### Security
- ✅ XSS Protection (валидация + санитизация)
- ✅ SQL Injection Protection (GORM prepared statements)
- ✅ Rate Limiting (100 req/min per IP)
- ✅ Security Headers (CSP, X-Frame-Options, etc.)
- ✅ CORS настройка

## 📦 Быстрый старт

### 1. Настройка окружения

Скопируйте `.env.example` в `.env` и заполните реальные значения:

```bash
cp .env.example .env
```

Обязательные переменные:
```bash
# Database
POSTGRES_PASSWORD=<сгенерируйте-сильный-пароль>

# Email (для уведомлений о заявках)
SMTP_USER=your-email@gmail.com
SMTP_PASS=<app-password-from-google>
EMAIL_TO=recipient@example.com
```

**Как получить App Password для Gmail:**
1. Перейдите на https://myaccount.google.com/apppasswords
2. Создайте новый App Password для "SATA Website"
3. Скопируйте пароль БЕЗ пробелов
4. Вставьте в `SMTP_PASS` в `.env`

### 2. Запуск проекта

```bash
# Запустить все сервисы (БД + Backend + Frontend)
docker-compose up -d --build

# Проверить статус
docker-compose ps

# Логи
docker logs sata-backend
docker logs sata-frontend
```

### 3. Доступ к приложению

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080
- **Health Check:** http://localhost:8080/health

## 📋 API Endpoints

### Public Endpoints (без авторизации)

```bash
# Health check
GET /health

# Получить проекты
GET /api/v1/projects
GET /api/v1/projects?featured=true
GET /api/v1/projects/:id

# Отправить заявку
POST /api/v1/contacts
{
  "name": "Имя",
  "email": "email@example.com",
  "message": "Сообщение (минимум 10 символов)"
}
```

### Admin Endpoints (только прямой доступ к БД)
- `GET /contacts` - НЕ ДОСТУПЕН (безопасность)
- Чтение контактов только через PostgreSQL

## 🗄️ База данных

### Подключение к PostgreSQL

```bash
# Через Docker
docker exec -it sata-db psql -U sata -d sata

# Локально (если порт открыт)
psql -h localhost -U sata -d sata
```

### Полезные команды

```sql
-- Просмотр всех контактов
SELECT * FROM contacts ORDER BY created_at DESC;

-- Просмотр проектов
SELECT * FROM projects;

-- Статистика заявок
SELECT status, COUNT(*) FROM contacts GROUP BY status;
```

## 🛠️ Разработка

### Backend (локально)

```bash
cd backend

# Установка зависимостей
go mod download

# Запуск в dev режиме
go run main.go

# Компиляция
go build -o sata-backend
```

### Frontend (локально)

```bash
cd frontend

# Установка зависимостей
npm install

# Запуск dev сервера
npm run dev

# Сборка
npm run build
```

## 📧 Email уведомления

При отправке контактной формы автоматически отправляется email на `EMAIL_TO` с деталями заявки:
- Имя отправителя
- Email
- Сообщение
- Дата и время

**Настройка:** см. `EMAIL_SETUP.md`

## 🔒 Безопасность

Полный аудит безопасности: **`SECURITY_AUDIT.md`**

### Защита от атак:
- ✅ **XSS** - валидация всех инпутов, санитизация HTML
- ✅ **SQL Injection** - GORM параметризованные запросы
- ✅ **Rate Limiting** - 100 запросов/минуту
- ✅ **CORS** - только разрешенный frontend
- ✅ **Security Headers** - CSP, X-Frame-Options, etc.

### Валидация формы:
- **Имя:** 2-100 символов, только буквы
- **Email:** валидный формат, max 254 символа
- **Сообщение:** 10-5000 символов, без XSS паттернов

## 🔧 Полезные команды

```bash
# Остановить все контейнеры
docker-compose down

# Пересоздать с новыми настройками
docker-compose down
docker volume rm sata_postgres_data
docker-compose up -d --build

# Просмотр логов
docker-compose logs -f backend
docker-compose logs -f frontend

# Перезапуск отдельного сервиса
docker-compose restart backend

# Выполнить команду в контейнере
docker exec -it sata-backend sh
docker exec -it sata-db psql -U sata -d sata
```

## 📁 Структура проекта

```
sata/
├── backend/
│   ├── config/         # Конфигурация БД
│   ├── controllers/    # API контроллеры
│   ├── middleware/     # Security middleware
│   ├── models/         # Модели данных
│   ├── routes/         # Роутинг API
│   ├── services/       # Email service
│   ├── main.go         # Точка входа
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── app/        # Next.js App Router
│   │   ├── components/ # React компоненты
│   │   └── lib/        # API клиент, утилиты
│   └── Dockerfile
├── docker-compose.yml  # Оркестрация сервисов
├── .env.example        # Шаблон переменных окружения
├── .env                # Реальные переменные (не в git)
├── SECURITY_AUDIT.md   # Отчет о безопасности
└── EMAIL_SETUP.md      # Настройка email
```

## 🚀 Deployment (Production)

### Чеклист для продакшена:

1. **Environment Variables**
   ```bash
   # Изменить в .env:
   POSTGRES_PASSWORD=<strong-random-password>
   GIN_MODE=release
   ENV=production
   FRONTEND_URL=https://yourdomain.com
   ```

2. **Docker Compose** - убрать маппинг порта БД:
   ```yaml
   # Закомментировать:
   # ports:
   #   - "5432:5432"
   ```

3. **HTTPS** - настроить reverse proxy (nginx/Caddy):
   ```nginx
   server {
       listen 443 ssl;
       server_name yourdomain.com;
       
       location / {
           proxy_pass http://localhost:3000;
       }
       
       location /api {
           proxy_pass http://localhost:8080;
       }
   }
   ```

4. **Backups** - настроить регулярные бэкапы PostgreSQL:
   ```bash
   # Создать backup
   docker exec sata-db pg_dump -U sata sata > backup.sql
   
   # Восстановить
   docker exec -i sata-db psql -U sata sata < backup.sql
   ```
