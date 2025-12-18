# Troubleshooting "Failed to Fetch" Error

## Quick Fixes

### 1. Check PHP Backend is Running

**Using PHP Built-in Server:**
```powershell
cd backend-php
php -S localhost:8000
```

You should see: `Listening on http://localhost:8000`

**Using XAMPP:**
- Start Apache in XAMPP Control Panel
- Access: `http://localhost/backend-php/api/health.php`

**Using WAMP:**
- Start WAMP services
- Access: `http://localhost/backend-php/api/health.php`

### 2. Test API Endpoint

Open browser and visit:
- `http://localhost:8000/api/health.php` (PHP built-in server)
- OR `http://localhost/backend-php/api/health.php` (XAMPP/WAMP)

Should return: `{"status":"ok","database":"connected",...}`

### 3. Update API URL in Frontend

Edit `frontend/src/api.ts` line 2:

**For PHP built-in server:**
```typescript
const API_BASE = 'http://localhost:8000/api';
```

**For XAMPP/WAMP:**
```typescript
const API_BASE = 'http://localhost/backend-php/api';
```

### 4. Check Browser Console

Open browser DevTools (F12) → Console tab
Look for specific error messages:
- `CORS policy` → CORS issue
- `Failed to fetch` → Server not running
- `404 Not Found` → Wrong URL
- `500 Internal Server Error` → PHP/database error

### 5. Common Issues

#### Issue: "CORS policy blocked"
**Solution:** Check `backend-php/api/orders.php` has CORS headers:
```php
header('Access-Control-Allow-Origin: *');
```

#### Issue: "404 Not Found"
**Solution:** 
- Check file path: `backend-php/api/orders.php` exists
- Check URL includes `.php` extension
- For XAMPP/WAMP, ensure files are in `htdocs` or `www` folder

#### Issue: "500 Internal Server Error"
**Solution:**
- Check database connection in `config/database.php`
- Ensure database `flower_shop` exists
- Check PHP error logs

#### Issue: "Network error"
**Solution:**
- PHP server not running
- Wrong port (should be 8000 for built-in server)
- Firewall blocking connection

## Step-by-Step Debugging

1. **Check PHP is installed:**
   ```powershell
   php -v
   ```

2. **Start PHP server:**
   ```powershell
   cd backend-php
   php -S localhost:8000
   ```

3. **Test in browser:**
   - Open: `http://localhost:8000/api/health.php`
   - Should see JSON response

4. **Check frontend console:**
   - Open DevTools (F12)
   - Go to Network tab
   - Try to place order
   - Check what URL is being called
   - Check response status

5. **Verify API URL:**
   - Open `frontend/src/api.ts`
   - Check `API_BASE` value matches your PHP server URL

## Quick Test Script

Create `test-api.html` in `backend-php/`:

```html
<!DOCTYPE html>
<html>
<head>
    <title>API Test</title>
</head>
<body>
    <h1>API Test</h1>
    <button onclick="testAPI()">Test API</button>
    <pre id="result"></pre>
    
    <script>
        async function testAPI() {
            try {
                const response = await fetch('http://localhost:8000/api/health.php');
                const data = await response.json();
                document.getElementById('result').textContent = JSON.stringify(data, null, 2);
            } catch (error) {
                document.getElementById('result').textContent = 'Error: ' + error.message;
            }
        }
    </script>
</body>
</html>
```

Open in browser and click "Test API" button.

## Still Not Working?

1. Check Windows Firewall isn't blocking port 8000
2. Try different port: `php -S localhost:8080`
3. Update API URL to match new port
4. Check PHP error logs
5. Verify database connection works



