# Quick Fix for "Failed to Fetch" Error

## ✅ IMMEDIATE SOLUTION

The frontend is now configured to use the **Node.js backend** that's already running on port 4000.

**The app should work now!** Just refresh your browser.

## What I Fixed

1. ✅ Updated API URL to use Node.js backend (`http://localhost:4000/api`)
2. ✅ Added `momoPhone` field support to Node.js backend
3. ✅ Improved error messages

## Verify It's Working

1. **Check Node.js backend is running:**
   - Should see: `API listening on port 4000`
   - If not, run: `cd backend && npm run dev`

2. **Test API:**
   - Open: `http://localhost:4000/api/health`
   - Should return: `{"status":"ok"}`

3. **Try placing an order:**
   - The checkout form should now work
   - MoMo phone field will be saved

## To Use PHP Backend Later (Optional)

If you want to switch to PHP backend:

1. **Install PHP:**
   - Download from: https://windows.php.net/download/
   - OR install XAMPP: https://www.apachefriends.org/

2. **Setup Database:**
   ```sql
   mysql -u root -p < backend-php/database/schema.sql
   ```

3. **Start PHP Server:**
   ```powershell
   cd backend-php
   php -S localhost:8000
   ```

4. **Update Frontend:**
   Edit `frontend/src/api.ts` line 2:
   ```typescript
   const API_BASE = 'http://localhost:8000/api';
   ```

## Current Setup (Working Now)

- ✅ **Frontend**: Running on `http://localhost:5173`
- ✅ **Backend**: Node.js on `http://localhost:4000`
- ✅ **Database**: In-memory (orders stored temporarily)

The app should work perfectly now with the Node.js backend!



