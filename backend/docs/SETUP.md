# Setup Guide - Separating Backend and Frontend

## Current Status

The project has been separated into:
- **backend/** - All backend code (Node.js, Express, MongoDB)
- **frontend/** - All frontend code (HTML, CSS, JavaScript)

## Migration Steps

### Step 1: Move Frontend Files

Move the following files/folders to `frontend/`:

```bash
# Windows PowerShell
Move-Item -Path "index.html" -Destination "frontend/"
Move-Item -Path "pages" -Destination "frontend/"
Move-Item -Path "assets" -Destination "frontend/"
Move-Item -Path "data" -Destination "frontend/"
Move-Item -Path "code" -Destination "frontend/"
```

Or manually:
- Move `index.html` → `frontend/index.html`
- Move `pages/` → `frontend/pages/`
- Move `assets/` → `frontend/assets/`
- Move `data/` → `frontend/data/`
- Move `code/` → `frontend/code/`

### Step 2: Update Path References

After moving files, update any relative paths in HTML files:

**In `frontend/index.html`:**
- Update links to pages: `pages/members.html` → `pages/members.html` (should still work)
- Update asset paths: `assets/` → `assets/` (should still work)

**In `frontend/pages/*.html`:**
- Update links back to home: `../index.html` (should work)
- Update asset paths: `../assets/` (should work)

### Step 3: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 4: Set Up Backend Environment

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB connection string
```

### Step 5: Start Backend

```bash
cd backend
npm start
```

### Step 6: Open Frontend

Option 1: Open directly in browser
- Navigate to `frontend/index.html` and open it

Option 2: Use a local server
```bash
cd frontend
# Using Python
python -m http.server 8080

# Using Node.js http-server
npx http-server -p 8080
```

Then open `http://localhost:8080` in your browser.

## File Structure After Migration

```
curiosity-weekends/
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── services/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── index.html
│   ├── pages/
│   ├── assets/
│   ├── data/
│   ├── code/
│   └── config/
│
└── README.md
```

## Verification

1. ✅ Backend runs on `http://localhost:3000`
2. ✅ Frontend opens in browser
3. ✅ Frontend can connect to backend API
4. ✅ Lab status displays correctly
5. ✅ Checklist form works

## Notes

- Backend and frontend are now completely separate
- Each has its own `package.json` (backend only)
- Backend runs independently on port 3000
- Frontend can be served from any static file server
- API communication happens via HTTP requests

