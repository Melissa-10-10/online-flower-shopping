# Quick Start Guide - VS Code

## Step 1: Open Project in VS Code

1. Open **Visual Studio Code**
2. Click **File** → **Open Folder**
3. Navigate to: `C:\Users\PC\OneDrive\Desktop\Online flower shopping`
4. Click **Select Folder**

## Step 2: Open Terminal in VS Code

- Press `Ctrl + `` (backtick) to open terminal
- Or click **Terminal** → **New Terminal** from menu

## Step 3: Start Backend Server

In the terminal, run:
```powershell
cd backend
npm run dev
```

You should see: `API listening on port 4000`

**Keep this terminal running!**

## Step 4: Start Frontend (New Terminal)

1. Click the **+** button in terminal panel to open a new terminal
2. Or press `Ctrl + Shift + `` (backtick)

In the new terminal, run:
```powershell
cd frontend
npm run dev
```

You should see:
```
VITE v5.4.21  ready in 798 ms
➜  Local:   http://localhost:5173/
```

## Step 5: Test the Application

1. **Open your browser** and go to: `http://localhost:5173/`
2. You should see the flower shopping interface with:
   - 4 flower bouquets with images
   - Prices in Rwandan Francs (RWF)
   - Shopping cart functionality

## Step 6: Test Backend API

Open another browser tab and test the API:

- **Health check**: `http://localhost:4000/api/health`
  - Should return: `{"status":"ok"}`

- **List orders**: `http://localhost:4000/api/orders`
  - Should return: `{"orders":[]}`

## Testing Features

### Frontend Testing:
1. ✅ Click "Add to cart" on any flower bouquet
2. ✅ Check cart updates with items
3. ✅ Use +/- buttons to adjust quantities
4. ✅ Verify total price calculation in RWF

### Backend Testing:
You can test the API using VS Code's REST Client extension or Postman:

**Create an order** (POST to `http://localhost:4000/api/orders`):
```json
{
  "customerName": "John Doe",
  "deliveryDate": "2025-12-20",
  "items": [
    {
      "productId": "rose-bouquet",
      "quantity": 2,
      "message": "Happy Birthday!"
    }
  ],
  "deliveryAddress": "KG 123 St, Kigali",
  "contactPhone": "+250788123456"
}
```

## Running Tests

### Backend Unit Tests:
```powershell
cd backend
npm test
```

## Stopping Servers

- Press `Ctrl + C` in each terminal to stop the servers
- Or close the terminal tabs

## Troubleshooting

**Port already in use?**
```powershell
# Kill Node processes
Get-Process node | Stop-Process -Force
```

**Dependencies not installed?**
```powershell
cd backend
npm install

cd ../frontend
npm install
```

## VS Code Extensions (Optional but Recommended)

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **REST Client** - Test API endpoints
- **Docker** - If using Docker



