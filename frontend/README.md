# Frontend — Skill Matrix React app

This folder contains the **frontend** for the Skill Matrix module: React + Vite + Material UI.

## Folder structure

```
frontend/
├── index.html
├── package.json
├── vite.config.ts        # dev server + /api proxy to backend
├── tsconfig.json
├── src/
│   ├── main.tsx          # entry
│   ├── App.tsx           # layout, tabs, routing
│   ├── api.ts            # API client (base URL, fetch helpers)
│   ├── pages/
│   │   ├── MySkills.tsx
│   │   ├── Framework.tsx
│   │   ├── AddSkill.tsx
│   │   └── Reports.tsx
│   └── vite-env.d.ts
├── dist/                 # build output (after npm run build)
└── README.md             # this file
```

## Run

From the project root or from this folder:

```bash
cd frontend
npm install
npm run dev
```

Then open **http://localhost:5173/**. The Vite dev server proxies `/api` to the backend (default port 3000). For a single process, build and run the backend from root: `npm start` serves the API and `frontend/dist` at **http://localhost:3000/**.
