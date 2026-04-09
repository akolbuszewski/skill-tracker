---
name: Sessions domain backend
overview: "Implementacja mięsa modułu sessions: materializacja z Workout, maszyna stanów (SessionStatus + TaskStatus), transakcje, czas ćwiczenia z frontu (activeDurationSeconds + walidacja). Boilerplate DTO/select/controller już jest."
todos:
  - id: fix-app-module-import
    content: Usunąć zły import SessionsModule (jeśli wróci) — obecnie OK.
    status: completed
  - id: prisma-lifecycle
    content: "Schema z SessionStatus + Task IN_PROGRESS jest; migracja rename enum. Opcjonalnie później: @@unique([sessionId, order]), startedAt na Task, onDelete."
    status: completed
  - id: dto-select
    content: session.select + DTO + controller szkielet — zrobione.
    status: completed
  - id: dto-stop-body
    content: "DTO dla POST stop (i ewent. pause): activeDurationSeconds, notes; opcjonalnie pole przy startTask dla czasu auto-stopniętego poprzedniego taska."
    status: pending
  - id: mapper-materialize
    content: buildTasksFromWorkout w sessions.mapper + użycie w createFromWorkout ($transaction).
    status: pending
  - id: sessions-service
    content: "Wypełnić SessionsService: CRUD, createFromWorkout, lifecycle, invariant max 1× IN_PROGRESS (auto-stop), completeSession zamyka aktywny task; czas z body przy stop/auto-stop."
    status: pending
  - id: sessions_tests
    content: "Rozszerzyć sessions.service.spec: transaction, auto-stop, stop bez start, walidacja activeDurationSeconds."
    status: pending
isProject: false
---

# Plan: domena Session / Task (instancja treningu)

## Stan repozytorium (punkt startu na jutro)

- **Schema** `[skill-backend/prisma/schema.prisma](skill-backend/prisma/schema.prisma)`: `Session.status` → enum `**SessionStatus`** (`INITIATED`, `IN_PROGRESS`, `DONE`, `USER_BREAK`, `CANCELLED`); `Task.status` → `TaskStatus` z `**IN_PROGRESS`**; migracja rename `WorkoutStatus` → `SessionStatus` w `prisma/migrations/`.
- **Boilerplate modułu** `[skill-backend/src/modules/sessions/](skill-backend/src/modules/sessions/)`: DTO, `session.select.ts`, `sessions.mapper.ts` (tylko typ `TaskCreateForSession`), controller z route’ami, `SessionsService` z działającym `**findAll` / `findOne`**; pozostałe metody → `NotImplementedException`.
- **App module**: jeden poprawny import `SessionsModule`.

```mermaid
flowchart LR
  subgraph templates [Szablony]
    W[Workout]
    WS[WorkoutStep]
    E[Exercise]
    W --> WS
    WS --> E
  end
  subgraph instance [Instancja]
    S[Session]
    T[Task]
    S --> T
    T --> E
    S -.->|opcja| W
  end
```



## Wzorzec z projektu


| Element          | Pliki                                                                              |
| ---------------- | ---------------------------------------------------------------------------------- |
| Scoping `userId` | `[workout.service.ts](skill-backend/src/modules/workout/workout.service.ts)`       |
| `select` + DTO   | `[workout.select.ts](skill-backend/src/modules/workout/workout.select.ts)`         |
| Mapper           | `[workout.mapper.ts](skill-backend/src/modules/workout/workout.mapper.ts)`         |
| HTTP + JWT       | `[workout.controller.ts](skill-backend/src/modules/workout/workout.controller.ts)` |


## Pomiar czasu — ustalona strategia (front + walidacja backend)

- **Źródło prawdy dla długości ćwiczenia:** front liczy **tylko aktywny** czas (pauza / `USER_BREAK` = zatrzymanie licznika w UI).
- `**stopTask` (i opcjonalnie dedykowany pause):** body z `**activeDurationSeconds`** (int) → zapis do `actualDurationSeconds`; opcjonalnie `notes`.
- **Backend:** sanity checks (np. ≥ 0, sensowny max np. 86400 s); opcjonalnie później porównanie z `startedAt` serwerowym (soft log przy dużym rozjazdze).
- **Nie** polegaj na samym `endedAt - startedAt` na serwerze jako jedynej prawdzie — przy pauzach ściana zegara ≠ czas ćwiczenia.
- **Auto-stop poprzedniego taska** przy `startTask` na drugim ćwiczeniu: musisz zdefiniować kontrakt — np. body `startTask` z opcjonalnym `**replacedTaskActiveSeconds`** dla taska zamykanego w tej samej transakcji, albo wymuszenie żeby użytkownik najpierw `stop` (gorszy UX). MVP: pole przy `startTask` dla sekund „poprzednika” przy auto-stop.

## Niezmiennik

W jednej sesji **co najwyżej jeden** `Task` w `IN_PROGRESS`. Przy `startTask` kolejnego: w `**prisma.$transaction`** zamknij poprzedni (jak `stop`: `DONE` + `actualDurationSeconds` z body / domyślne `0` jeśli polityka na MVP).

## Reguły lifecycle (dopasuj do `SessionStatus` w Prismie)

- **startSession:** `INITIATED` → `IN_PROGRESS` (albo z `USER_BREAK` → `IN_PROGRESS` jeśli tak ma działać wznowienie — doprecyzuj w kodzie).
- **completeSession (lub „finish”):** z `IN_PROGRESS` → `DONE`; jeśli jest aktywny task → domknij jak `**stopTask`** (z czasem z body albo 0 — spójnie z auto-stop).
- **Przerwa sesji:** `USER_BREAK` — stan sesji, nie zastępuje `stopTask`; front nie dokłada czasu do licznika ćwiczenia.
- **startTask / stopTask:** jak w niezmienniku + body z czasem przy `stop`.
- **PATCH statusu** z klienta: ostrożnie — nie psuj invariantu `IN_PROGRESS`.

```mermaid
stateDiagram-v2
  direction LR
  [*] --> Initiated: create session
  Initiated --> InProgress: startSession
  UserBreak --> InProgress: resume (optional path)
  InProgress --> UserBreak: pause session
  InProgress --> Done: completeSession
  InProgress --> Cancelled: cancel
```



```mermaid
stateDiagram-v2
  direction LR
  [*] --> Pending: task created
  Pending --> InProgress: startTask
  InProgress --> Done: stopTask
  Pending --> Skipped: skip
```



## HTTP (już w szkielecie; rozszerz body)

- `POST /sessions`, `POST /sessions/from-workout`, `GET`, `GET :id`, `PATCH :id`, `DELETE :id`
- `POST :id/start`, `POST :id/complete`
- `POST :id/tasks`, `PATCH :id/tasks/:taskId`, `POST .../start`, `POST .../stop` — **dopisz DTO pod `stop` (i ewent. `start`)**.

## Kolejność pracy (jutro)

1. `**sessions.mapper`:** `buildTasksFromWorkout` (planned time z kroku vs `Exercise.timeboxSeconds`, snapshot nazw).
2. `**create` + `createFromWorkout`:** transakcja, `findOne` workout po `userId`.
3. `**addTask` / `update` / `remove`** session + task z ownership.
4. **Lifecycle + transakcje:** `startSession`, `completeSession`, `startTask`, `stopTask`, auto-stop, przekazywanie `**activeDurationSeconds`** (i pól przy auto-stop).
5. **DTO:** `StopTaskDto`, ewent. rozszerzenie `startTask` body; `ValidationPipe` już w projekcie powinno to walidować.
6. **Testy:** scenariusze z mockiem Prisma — auto-stop, zła kolejność stanów, odrzucone `activeDurationSeconds`.

## Co z Cursor vs ręcznie

- **Agent:** rozszerzenia DTO, szkielet testów, drobne refaktory po Twoim szkicu metody.
- **Ty:** reguły stanów, transakcje, kontrakt czasu przy auto-stop, kody błędów (`NotFound` vs `Conflict` vs `UnprocessableEntity`).

**Zasada:** CRUD jak w `Workout` możesz przyspieszać; **transakcja + dwa taski + czas z klienta** — przejdź kod sam przed merge.

## Decyzje / backlog opcjonalny

- `**@@unique([sessionId, order])`** na `Task`.
- `**onDelete: Cascade`** tam gdzie chcesz kaskady (User → Session itd.).
- `**startedAt` na Task** — debug i miękka walidacja vs czas klienta.
- Segmenty czasu na serwerze — drugi etap nauki, gdy odetchniesz po MVP.

