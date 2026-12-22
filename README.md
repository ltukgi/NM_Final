# Notch — grove demo

A static prototype of Notch: a shared journal where each day's entry is cut as a notch on a painted post.
No build step and no server: plain HTML, CSS and JavaScript. Entries are saved in the visitor's browser (localStorage).

## Structure

```
notch-grove/
├── index.html      page markup
├── css/style.css   all styles
├── js/app.js       grove, notches, rings and demo logic
├── vercel.json     static hosting settings
└── README.md
```

## Deploy to Vercel

**Option A — GitHub**
1. Push this folder to a new GitHub repository.
2. On vercel.com, choose Add New → Project and import the repository.
3. Framework preset: **Other**. Leave Build Command and Output Directory empty. Deploy.

**Option B — Vercel CLI**
```
npm i -g vercel
cd notch-grove
vercel          # preview
vercel --prod   # production
```

## Run locally

Open `index.html` in a browser, or serve the folder: `npx serve .`

Fonts load from Google Fonts. Friends and their entries are sample data.
