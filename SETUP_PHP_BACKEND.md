# PHP Backend Setup Guide

## Prerequisites
- PHP 7.4+ installed
- MySQL/MariaDB installed
- XAMPP/WAMP (optional, but recommended for Windows)

## Step 1: Database Setup

### Option A: Using Command Line
```bash
# Login to MySQL
mysql -u root -p

# Run the schema
source database/schema.sql
```

### Option B: Using phpMyAdmin
1. Open phpMyAdmin (usually at `http://localhost/phpmyadmin`)
2. Click "New" to create a database
3. Name it: `flower_shop`
4. Click "Import"
5. Select file: `backend-php/database/schema.sql`
6. Click "Go"

## Step 2: Configure Database Connection

Edit `backend-php/config/database.php`:

```php
private $host = "localhost";      // Your MySQL host
private $db_name = "flower_shop";  // Database name
private $username = "root";         // Your MySQL username
private $password = "";             // Your MySQL password
```

## Step 3: Start PHP Server

### Option A: PHP Built-in Server
```powershell
cd backend-php
php -S localhost:8000
```

### Option B: Using XAMPP
1. Copy `backend-php` folder to `C:\xampp\htdocs\`
2. Access via: `http://localhost/backend-php/api/health.php`

### Option C: Using WAMP
1. Copy `backend-php` folder to `C:\wamp64\www\`
2. Access via: `http://localhost/backend-php/api/health.php`

## Step 4: Update Frontend API URL

Edit `frontend/src/api.ts`:

```typescript
// For PHP built-in server:
const API_BASE = 'http://localhost:8000/api';

// For XAMPP/WAMP:
const API_BASE = 'http://localhost/backend-php/api';
```

## Step 5: Test the Setup

### Test Health Endpoint
Open browser: `http://localhost:8000/api/health.php`
Should return: `{"status":"ok","database":"connected",...}`

### Test Order Creation
Use browser console or Postman:
```javascript
fetch('http://localhost:8000/api/orders.php', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    customerName: "Test User",
    contactPhone: "+250788123456",
    deliveryAddress: "KG 123 St, Kigali",
    deliveryDate: "2025-12-25",
    momoPhone: "0791352816",
    items: [
      { productId: "rose-bouquet", quantity: 1 }
    ]
  })
})
.then(r => r.json())
.then(console.log);
```

## Troubleshooting

### Database Connection Error
- Check MySQL is running
- Verify credentials in `config/database.php`
- Ensure database `flower_shop` exists

### CORS Errors
- Check `.htaccess` file exists in `backend-php/`
- Verify Apache mod_rewrite is enabled (for XAMPP/WAMP)

### 404 Not Found
- Check PHP server is running
- Verify file paths are correct
- For XAMPP/WAMP, ensure files are in `htdocs` or `www` folder

## Application Flow

1. **User opens app** → Sees checkout form first
2. **If cart empty** → Shows "Browse Flowers" button
3. **User clicks "Browse Flowers"** → Goes to home page with flowers
4. **User adds items to cart** → Can proceed to checkout
5. **User fills checkout form** → Includes MoMo phone (default: 0791352816)
6. **User clicks "Place Order"** → Order saved to database
7. **After order** → Redirects to home page with flowers

## MoMo Payment

- Default MoMo number: **0791352816**
- User can change it in checkout form
- Payment info is stored in database with order
- Status starts as "pending" until payment is confirmed



