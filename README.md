# Pawtopia React Migration

This project is a React + Vite migration of the supplied Pawtopia HTML/CSS/JavaScript project.

## Run

```bash
npm install
npm run dev
```

## Routes

- `/`
- `/veterinary`
- `/grooming`
- `/gallery`
- `/events`

The original design, Tailwind classes, external libraries, local hero image, and legacy JavaScript interactions are preserved during this first migration pass.

The page markup is mounted by React while the existing interaction layer is kept in `src/legacy/` so the migration does not silently remove existing functionality.
