# Digital Journal App

A personal digital journal / diary web app with mood tracking, tagging, search and filtering. Built with **Node.js, Express, MongoDB (Mongoose)** and **HTML/CSS/vanilla JavaScript**.

## Features
- Create, edit, and delete journal entries
- Track mood per entry (Happy, Sad, Excited, Grateful, Neutral, Anxious, Angry)
- Tag entries and search by keyword
- Filter entries by mood
- Clean, warm-toned single-page interface (no reloads)

## Tech Stack
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Frontend: HTML, CSS, vanilla JavaScript (fetch API)

## Project Structure
```
digital-journal-app/
├── server/
│   ├── index.js
│   ├── config/db.js
│   ├── models/Entry.js
│   └── routes/entries.js
├── public/
│   ├── index.html
│   ├── css/style.css
│   └── js/
│       ├── api.js
│       └── app.js
├── .env.example
├── .gitignore
└── package.json
```

## Setup & Run Locally
1. `npm install`
2. `cp .env.example .env` and set your `MONGO_URI` (MongoDB Atlas free tier works great if you don't have Mongo locally)
3. `npm start` (or `npm run dev` for auto-restart)
4. Open **http://localhost:5001**

## API Endpoints

| Method | Endpoint                          | Description                        |
|--------|-----------------------------------|-------------------------------------|
| GET    | /api/entries                      | List entries (supports ?search= & ?mood=) |
| GET    | /api/entries/:id                  | Get single entry                   |
| POST   | /api/entries                      | Create entry                       |
| PUT    | /api/entries/:id                  | Update entry                       |
| DELETE | /api/entries/:id                  | Delete entry                       |

## Pushing to GitHub
```bash
cd digital-journal-app
git init
git add .
git commit -m "Initial commit: Digital Journal App"
git branch -M main
git remote add origin https://github.com/<your-username>/digital-journal-app.git
git push -u origin main
```

## Internship Note
Built as part of the CODTECH internship (Task 1 — Digital Journal App).

**Intern ID:** CITS7667
