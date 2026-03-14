# Backend — Skill Matrix API

This folder contains the **backend** for the Skill Matrix module: Express server, API routes, services, and DB migrations.

## Folder structure

```
backend/
├── server.ts              # Express app: API + optional static frontend
├── src/
│   └── SkillMatrix/
│       ├── Api/           # routes, role-access
│       ├── Common/        # constants, errors, validation, logger, middleware
│       ├── Models/        # types and domain models
│       └── Services/      # Framework, EmployeeSkill, Certification, Reports
├── migrations/            # SQL schema (e.g. 001_skill_matrix_schema.sql)
└── README.md              # this file
```

## Run from repo root

From the project root:

```bash
npm install
npm start
```

This runs `tsx backend/server.ts`. The API is at `http://localhost:3000/api/skill-matrix`. If the frontend is built (`frontend/dist`), the same server serves it at `http://localhost:3000/`.

## ITP integration

To run inside In Time Pro (ITP), copy `backend/src/SkillMatrix/` and `backend/migrations/001_skill_matrix_schema.sql` into the ITP repo and follow `backend/src/SkillMatrix/REGISTER.md` and root **IMPLEMENTATION.md**.
