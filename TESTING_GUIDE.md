# Testing Guide

## Quick Test Steps

### 1. Open VS Code
- File → Open Folder → Select `Online flower shopping`

### 2. Start Backend (Terminal 1)
```powershell
cd backend
npm run dev
```
✅ Should see: `API listening on port 4000`

### 3. Start Frontend (Terminal 2 - New Terminal)
```powershell
cd frontend
npm run dev
```
✅ Should see: `Local: http://localhost:5173/`

### 4. Open Browser
Go to: **http://localhost:5173/**

## Frontend Testing Checklist

### ✅ Visual Tests
- [ ] See 4 flower bouquets with images
- [ ] Prices display in RWF format (e.g., "RWF 45,000")
- [ ] Beautiful gradient background
- [ ] Responsive card layout

### ✅ Cart Functionality
- [ ] Click "Add to cart" - item appears in cart
- [ ] Click "+" button - quantity increases
- [ ] Click "-" button - quantity decreases
- [ ] Remove all items - cart shows "No items yet"
- [ ] Total price updates correctly

### ✅ Checkout Flow
- [ ] Add items to cart
- [ ] Click "Checkout" button
- [ ] Fill out form:
  - Name: "Test User"
  - Phone: "+250788123456"
  - Address: "KG 123 St, Kigali"
  - Date: Select future date
- [ ] Click "Place Order"
- [ ] See success message: "✅ Order placed successfully!"
- [ ] Cart clears after order

## Backend API Testing

### Test 1: Health Check
Open browser: `http://localhost:4000/api/health`
**Expected:** `{"status":"ok"}`

### Test 2: List Orders (Empty)
Open browser: `http://localhost:4000/api/orders`
**Expected:** `{"orders":[]}`

### Test 3: Create Order (Using Browser Console)

Open browser console (F12) and run:
```javascript
fetch('http://localhost:4000/api/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    customerName: "John Doe",
    deliveryDate: "2025-12-25",
    items: [
      { productId: "rose-bouquet", quantity: 2 }
    ],
    deliveryAddress: "KG 123 St, Kigali",
    contactPhone: "+250788123456"
  })
})
.then(r => r.json())
.then(console.log);
```

**Expected:** Order object with `id`, `status: "pending"`, etc.

### Test 4: List Orders (With Data)
After Test 3, refresh: `http://localhost:4000/api/orders`
**Expected:** Array with your order

## Unit Tests

Run backend tests:
```powershell
cd backend
npm test
```

**Expected:** All tests pass ✅

## Common Issues

### Port Already in Use
```powershell
Get-Process node | Stop-Process -Force
```

### CORS Error
- Make sure backend is running on port 4000
- Check `frontend/src/api.ts` has correct API URL

### Images Not Loading
- Check internet connection (uses Unsplash CDN)
- Images load from: `https://images.unsplash.com/...`

## Test Data Examples

### Valid Order:
```json
{
  "customerName": "Alice Mukamana",
  "deliveryDate": "2025-12-20",
  "items": [
    {
      "productId": "rose-bouquet",
      "quantity": 1,
      "message": "Happy Birthday!"
    },
    {
      "productId": "sunny-mix",
      "quantity": 2
    }
  ],
  "deliveryAddress": "KG 456 St, Kigali, Rwanda",
  "contactPhone": "+250788999888"
}
```

### Invalid Order (Should Fail):
```json
{
  "customerName": "",
  "deliveryDate": "",
  "items": [],
  "deliveryAddress": "",
  "contactPhone": "123"
}
```



