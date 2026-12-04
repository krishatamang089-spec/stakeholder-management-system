# Stakeholder Management & Engagement System (React)

React + Vite version of the HTML/CSS prototype. Same pages, same stylesheet (`src/index.css`).

## Run
```
npm install
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173).

## Build
```
npm run build
npm run preview
```

## Structure
- `src/App.jsx` – routes (public, Stakeholder Manager, Admin) with role-protected routes
- `src/context/AppContext.jsx` – shared state: login role, stakeholders, engagements, plans, audit trail
- `src/data/initialData.js` – the sample data from the HTML version
- `src/components/` – layouts, badge, stat card, bar chart, plans table
- `src/pages/` – one file per original HTML page

## What now works (was static in HTML)
- Login as Stakeholder Manager or Admin (role decides which sidebar and pages you get)
- Search/filter, add and edit stakeholders; record engagements
- Create plans (they appear as Pending for the Admin)
- Admin approve/reject updates the plan and writes to the audit trail
- Reports filter by date and stakeholder; PDF via print dialog, Excel as CSV

Data lives in memory only, so a page refresh resets it. Add a backend or localStorage to keep it.
