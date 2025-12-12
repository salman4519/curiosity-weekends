# Quick Start Guide

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Set Up MongoDB

### Option A: Local MongoDB
1. Make sure MongoDB is installed and running
2. MongoDB should be accessible at `mongodb://localhost:27017`

### Option B: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster and get your connection string
3. Update `.env` file with your MongoDB Atlas connection string

## Step 3: Configure Environment (Optional)
Create a `.env` file in the root directory:
```
MONGODB_URI=mongodb://localhost:27017/curiosity-weekends
PORT=4000
NODE_ENV=development
```

## Step 4: Start the Server

### Windows (PowerShell)
```powershell
npm start
```

Or double-click `start-server.bat`

### Mac/Linux
```bash
npm start
```

You should see:
```
🚀 Server running on port 3000
📡 API available at http://localhost:3000/api
MongoDB Connected: ...
```

## Step 5: Test the Server

### In Browser
Open these URLs:
- http://localhost:3000/api/health
- http://localhost:3000/api/lab-status
- http://localhost:3000/api/checklist

### Using PowerShell
```powershell
# Test health
Invoke-WebRequest -Uri http://localhost:3000/api/health

# Test lab status
Invoke-WebRequest -Uri http://localhost:3000/api/lab-status
```

## Step 6: Use the Website

1. Open `index.html` in your browser
2. The lab status should appear automatically
3. Click "Submit" button or go to "Sub Projects" → "Checklist System"
4. Fill out and submit the checklist form

## Troubleshooting

### Server won't start
- Check if port 3000 is already in use
- Make sure Node.js is installed: `node --version`
- Check if dependencies are installed: `npm install`

### MongoDB Connection Error
- Make sure MongoDB is running
- Check your connection string in `.env`
- For local MongoDB, ensure the service is started

### CORS Errors
- The server is configured to allow all origins
- If you still see CORS errors, check browser console for details
- Make sure the server is running on port 3000

### "Connection Refused" Error
- Make sure the server is running (`npm start`)
- Check if the port is correct (default: 3000)
- Verify firewall isn't blocking the connection

### Checklist Form Not Working
- Open browser console (F12) to see error messages
- Make sure server is running
- Check that API_BASE_URL is correct in the JavaScript files

## Need Help?

Check the console output for error messages. Common issues:
- MongoDB not connected → Check MongoDB connection
- Port already in use → Change PORT in `.env`
- Module not found → Run `npm install`

