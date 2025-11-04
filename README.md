# Curiosity Weekends - Website Structure

## 📁 Folder Organization

This website is organized in a simple way that's easy to understand:

```
cw/
├── index.html          ← Main home page (start here!)
├── pages/              ← All other pages
│   ├── members.html    ← Members page
│   ├── projects.html   ← Projects page
│   ├── achievement.html ← Achievements page
│   └── live activity.html ← Live activity page
├── assets/             ← All pictures and videos
│   ├── heroimage.png   ← Hero section image
│   └── herovideo.mp4   ← Hero section video
├── data/               ← All data files (information)
│   ├── membersData.js
│   ├── projectsData.js
│   ├── achievementsData.js
│   ├── liveActivityData.js
│   └── communityData.js
└── code/               ← All code files (functions)
    ├── renderMembers.js
    ├── renderAchievements.js
    └── renderLiveActivity.js
```

## 🎯 What Each Folder Does

- **`index.html`** - The main page that visitors see first
- **`pages/`** - All the other pages of the website
- **`assets/`** - All images and videos used in the website
- **`data/`** - All the information/data (like member lists, project details)
- **`code/`** - All the JavaScript functions that make things work

## 🚀 How to Use

1. Open `index.html` in your browser to see the website
2. All pages link to each other automatically
3. To add new images/videos, put them in the `assets/` folder
4. To add new data, put it in the `data/` folder
5. To add new functions, put them in the `code/` folder

