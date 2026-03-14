# How to run the Skill Matrix module

You can run the **API + frontend** locally (stub) or run the full stack **inside ITP**.

---

## Option 1: Run locally (this repo, stub mode)

Runs the Skill Matrix **API and a simple frontend** on your machine with **no database** — endpoints return empty data or placeholders.

### 1. Install dependencies

```bash
npm install
```

### 2. Start the server

```bash
npm start
```

You should see:

```
Skill Matrix API (stub) at http://localhost:3000/api/skill-matrix
Frontend at http://localhost:3000/
```

### 3. Run the frontend (React + Material UI)

The frontend is **React + Vite + Material UI**. In a **second terminal**:

```bash
cd frontend
npm install
npm run dev
```

Then open **http://localhost:5173/** in your browser. The Vite dev server proxies `/api` to the API on port 3000.

You’ll get a Material UI app with tabs:

- **My skills** — list of your skills (empty until DB is wired)
- **Framework** — categories and skills from the API (empty until seeded)
- **Add skill** — form to add a skill (POST will fail until the API is wired to a DB)
- **Reports** — skill gaps (stub response)

**Summary:** Terminal 1: `npm start` (API on 3000). Terminal 2: `cd frontend && npm run dev` (React on 5173). Open http://localhost:5173/

**Optional — single server:** Build the frontend and serve it from the API server so you only run one process:

```bash
cd frontend && npm install && npm run build && cd ..
npm start
```

The repo uses two top-level folders: **`backend/`** (API + server) and **`frontend/`** (React app). `npm start` runs `backend/server.ts`, which serves the API and (if built) the frontend from `frontend/dist`.

Then open **http://localhost:3000/** — the same server serves both the API and the React app.

### 4. Or call the API directly

Examples (from another terminal or browser):

```bash
curl http://localhost:3000/api/skill-matrix/categories
curl http://localhost:3000/api/skill-matrix/me/skills
curl http://localhost:3000/api/skill-matrix/reports/skill-gaps
```

POST/PUT (e.g. add skill) will return **400** or **501** until the services are wired to a real DB. Use Option 2 for that.

### Ports

- API: default **3000**. Override with `PORT=4000 npm start`. If you change it, set the proxy in `frontend/vite.config.ts` to match.
- Frontend: default **5173** (Vite). Override with `npm run dev -- --port 4000`.

---

## Option 2: Run inside In Time Pro (ITP)

For the full app (real users, DB, auth), run the Skill Matrix **inside the ITP codebase**:

1. **Copy into ITP**  
   Copy (or link) `backend/src/SkillMatrix/` and `backend/migrations/001_skill_matrix_schema.sql` into your ITP repo.

2. **Database**  
   Run the migration in your ITP DB (adjust `employee_id` type to match ITP’s employee table).  
   Seed at least one Category → SubCategory → Skill (e.g. Development → Frontend → React).

3. **Wire services**  
   Connect the four services to your DB/ORM:
   - `FrameworkService`
   - `EmployeeSkillService`
   - `CertificationService`
   - `ReportsService`

4. **Auth**  
   In ITP, set `req.user.employee_id` and `req.user.role` from your auth middleware so the Skill Matrix routes see the current user.

5. **Mount routes**  
   Call `registerSkillMatrixRoutes(router)` and mount under `/api/skill-matrix` (see `backend/src/SkillMatrix/REGISTER.md`).

6. **Certification uploads**  
   Implement file upload (PDF/JPG/PNG, max 5MB) using ITP’s document storage and set `file_ref` in `CertificationService.upload`.

Detailed steps and task list: **IMPLEMENTATION.md** and **specs/001-skill-matrix-module/quickstart.md**.
