# Skill Trainer - MVP Backlog (P1)

This backlog is intentionally lean to close Stage 0 and start implementation fast.

## Scope Freeze (MVP)

- Build single-user experience first.
- Support only one primary skill track per user in v1.
- Include subskills, workout types, sessions, and core analytics.
- Skip social, coach collaboration, and advanced gamification.
- Keep UI simple and focus on backend-first delivery.

## P1 User Stories (Stage 1-2)

### Foundation and platform

1. **As a developer, I want a monorepo with `apps/web` and `apps/api`, so I can build frontend and backend consistently.**  
   **AC:** project boots, lint runs, and build passes for both apps.

2. **As a developer, I want CI checks for lint, test, and build, so quality is enforced from the start.**  
   **AC:** PR pipeline runs all checks and blocks failing changes.

3. **As a developer, I want a PostgreSQL + Prisma setup with migrations and seed, so domain features can be implemented quickly.**  
   **AC:** migration creates base schema, seed inserts sample user/skill/subskills.

4. **As a developer, I want a modular NestJS structure (`auth`, `users`, `workouts`, `sessions`, `progress`), so the backend stays maintainable.**  
   **AC:** modules compile and expose initial controllers/services.

### Auth and user

5. **As a user, I want to register and log in securely, so my training data is private.**  
   **AC:** register/login endpoints work, passwords are hashed, JWT access token is issued.

6. **As a user, I want my API routes protected, so only I can access my data.**  
   **AC:** protected routes reject unauthenticated requests with 401.

7. **As a user, I want to read and update my profile, so I can personalize my account.**  
   **AC:** profile endpoint returns current user and supports basic update fields.

### Domain setup for upcoming Stage 3

8. **As a user, I want to define my primary skill and subskills, so sessions can be categorized by learning area.**  
   **AC:** CRUD for subskills is available for authenticated user.

9. **As a user, I want workout types (`routine` or `project`), so recurring practice and finite outcomes are tracked differently.**  
   **AC:** workout schema requires exactly one valid type and persists it.

10. **As a user, I want to create a workout with subskill tags, so each session contributes to meaningful progress analytics.**  
    **AC:** workout create endpoint accepts subskill IDs and validates ownership.

11. **As a user, I want to run a session (start/pause/finish) with notes, so I can track real work done.**  
    **AC:** session lifecycle endpoints store timestamps, duration, and notes.

12. **As a user, I want to see basic weekly metrics, so I can adjust my plan based on data.**  
    **AC:** progress endpoint returns sessions/week, total time/week, streak, and completion rate.

## Nice-to-have Later Ideas (Do Not Pull Into Current Sprint)

- Leaderboards and social sharing.
- Teacher/coach collaboration views.
- Perks, badges, and deep RPG-like progression.
- Recommendation engine for workout planning.
