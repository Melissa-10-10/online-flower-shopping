# PHP Backend Setup

## Database Setup

1. **Create Database:**
   ```sql
   mysql -u root -p < database/schema.sql
   ```
   Or import `database/schema.sql` in phpMyAdmin

2. **Update Database Config:**
   Edit `config/database.php` with your MySQL credentials:
   - host: localhost (or your MySQL host)
   - db_name: flower_shop
   - username: root (or your MySQL username)
   - password: (your MySQL password)

## Server Setup

### Option 1: Using PHP Built-in Server
```bash
cd backend-php
php -S localhost:8000
```

### Option 2: Using XAMPP/WAMP
1. Copy `backend-php` folder to `htdocs` (XAMPP) or `www` (WAMP)
2. Access via: `http://localhost/backend-php/api/health.php`

### Option 3: Using Apache with Virtual Host
Configure Apache to point to `backend-php` directory

## API Endpoints

- `GET /api/health.php` - Health check
- `GET /api/orders.php` - List all orders
- `POST /api/orders.php` - Create new order

## Frontend Configuration

Update `frontend/src/api.ts`:
```typescript
const API_BASE = 'http://localhost:8000/api'; // or your PHP server URL
```

## Testing

Test health endpoint:
```bash
curl http://localhost:8000/api/health.php
```

Test order creation:
```bash
curl -X POST http://localhost:8000/api/orders.php \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Test User",
    "contactPhone": "+250788123456",
    "deliveryAddress": "KG 123 St",
    "deliveryDate": "2025-12-25",
    "momoPhone": "0791352816",
    "items": [{"productId": "rose-bouquet", "quantity": 1}]
  }'
```



