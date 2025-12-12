# API Testing Guide

## Quick Test Commands

### 1. Test Health Endpoint
```bash
# Using curl
curl http://localhost:4000/api/health

# Using PowerShell (Windows)
Invoke-WebRequest -Uri http://localhost:4000/api/health -Method GET
```

### 2. Test Lab Status
```bash
# Using curl
curl http://localhost:4000/api/lab-status

# Using PowerShell
Invoke-WebRequest -Uri http://localhost:4000/api/lab-status -Method GET
```

### 3. Test Checklist Endpoint Info (GET)
```bash
# Using curl
curl http://localhost:4000/api/checklist

# Using PowerShell
Invoke-WebRequest -Uri http://localhost:4000/api/checklist -Method GET
```

### 4. Submit a Checklist (POST)
```bash
# Using curl
curl -X POST http://localhost:4000/api/checklist \
  -H "Content-Type: application/json" \
  -d "{\"filledBy\":\"Salman\",\"type\":\"open\",\"tasksCompleted\":[{\"taskName\":\"CCTV Working\",\"isDone\":true}],\"remarks\":\"Test submission\"}"

# Using PowerShell
$body = @{
    filledBy = "Salman"
    type = "open"
    tasksCompleted = @(
        @{ taskName = "CCTV Working"; isDone = $true }
    )
    remarks = "Test submission"
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:4000/api/checklist -Method POST -Body $body -ContentType "application/json"
```

### 5. Get Checklist History
```bash
# Using curl
curl http://localhost:4000/api/checklists?limit=10

# Using PowerShell
Invoke-WebRequest -Uri "http://localhost:4000/api/checklists?limit=10" -Method GET
```

## Testing in Browser

1. **Health Check**: Open `http://localhost:4000/api/health` in your browser
2. **Lab Status**: Open `http://localhost:4000/api/lab-status` in your browser
3. **Checklist Info**: Open `http://localhost:4000/api/checklist` in your browser (shows endpoint documentation)

**Note**: POST requests cannot be tested directly in a browser. Use the form on the website or the curl/PowerShell commands above.

## Common Issues

### CORS Error
If you see CORS errors, make sure:
- The server is running (`npm start`)
- CORS is enabled in `server.js` (already configured)
- You're accessing from the correct origin

### Connection Refused
If you see "connection refused":
- Make sure the server is running on port 4000 (or your configured PORT)
- Check if MongoDB is connected
- Verify the server started successfully

### 404 Not Found
- Make sure you're using the correct endpoint path (`/api/checklist` not `/checklist`)
- Check that routes are properly registered in `server.js`

### 6. Live Activity Endpoints

```bash
# Create a live activity update
curl -X POST http://localhost:4000/api/live-activities \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Hafiz Salman",
    "role": "Software Developer",
    "project": "IoT Smart Home System",
    "activityType": "Coding",
    "status": "active",
    "activeDuration": "2h 15m",
    "notes": "Building device provisioning workflow"
  }'

# Get active members
curl http://localhost:4000/api/live-activities/active

# Get recent activity feed
curl http://localhost:4000/api/live-activities/feed

# Get live activity stats
curl http://localhost:4000/api/live-activities/stats
```
