# Test Booking

Микросервисное приложение для управления бронированиями на базе NestJS.

## Быстрый старт

### Запуск через Docker Compose

```bash
docker-compose up -d
```

Сервисы будут доступны:
- **API Gateway**: http://localhost:3000
- **Bookings Service**: http://localhost:3002
- **Events Service**: http://localhost:3003
- **RabbitMQ Management**: http://localhost:15672
- **PostgreSQL**: localhost:5432

### Локальный запуск

1. Установите зависимости:
```bash
npm install
```

2. Запустите PostgreSQL и RabbitMQ:
```bash
docker-compose up -d db rabbitmq
```

3. Выполните миграции:
```bash
npm run migration:bookings:run
npm run migration:events:run
```

4. Запустите сервисы:
```bash
# API Gateway
npm run start:gateway

# Bookings Service (в отдельном терминале)
npm run start:bookings

# Events Service (в отдельном терминале)
npm run start:events
```

## Переменные окружения

В рамках **тестового задания** `.env` файлы уже присутствуют в репозитории.  

Содержимое `.env` файлов каждого сервиса:  

### `apps/api-gateway/.env`
```env
PORT=3000
BOOKINGS_SERVICE_URL=http://localhost:3002
```

### `apps/bookings-service/.env`
```env
PORT=3002
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=booking
DB_SYNCHRONIZE=false
DB_LOGGING=false
RABBITMQ_URL=amqp://localhost:5672
```

### `apps/events-service/.env`
```env
PORT=3003
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=booking
DB_SYNCHRONIZE=false
DB_LOGGING=false
RABBITMQ_URL=amqp://localhost:5672
```



## Тестовые данные

После выполнения миграций автоматически создается тестовый ивент:
- **ID**: 1
- **Название**: "Test Event Max 3"
- **Количество мест**: 3

Этот ивент можно использовать для тестирования бронирований через API Gateway.

## Структура проекта

- `apps/api-gateway` - API Gateway сервис
- `apps/bookings-service` - Сервис бронирований
- `apps/events-service` - Сервис событий