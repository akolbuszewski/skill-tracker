---
name: Fullstack Skill Tracker Plan
overview: Zbudujemy MVP aplikacji do trackowania nauki skilla w stacku Next.js + NestJS, z naciskiem na nowoczesny backend pod cele zawodowe fullstack. Plan prowadzi od wymagań i architektury, przez implementację modułów, po wdrożenie i portfolio-ready podsumowania nauki po każdym etapie.
todos:
  - id: discovery-prd
    content: Spisać PRD, user flows i zakres MVP/Post-MVP dla Skill Trainer
    status: pending
  - id: repo-foundation
    content: Ustawić monorepo Next.js + NestJS + PostgreSQL + Prisma + CI
    status: pending
  - id: auth-users
    content: Zaimplementować moduł auth/users i flow logowania w web
    status: pending
  - id: workouts-sessions
    content: Zbudować moduły workouts i sessions z timerami oraz notatkami
    status: pending
  - id: progress-vision
    content: Dodać progress analytics (wykresy) oraz vision/goals
    status: pending
  - id: quality-deploy
    content: Domknąć testy, observability, deploy i opis portfolio + checkpointy nauki
    status: pending
isProject: false
---

# Plan budowy Skill Trainer (Next.js + NestJS)

## Cel projektu

Stworzyć aplikację do logowania i trackowania nauki (np. gitara), która jednocześnie będzie Twoim projektem portfolio pod rolę fullstack z mocnym `NestJS`.

## Założenia MVP

- Auth + profil użytkownika.
- Tworzenie i edycja workoutów.
- Sesje treningowe z timerami + notatki.
- Podstawowe statystyki i wykresy postępu.
- Moduł wizji/celów.
- Social/competitive: zaprojektowane jako roadmapa po MVP.

## Proponowana architektura (start)

- Backend: `NestJS` jako **Modular Monolith**.
- API: REST (OpenAPI/Swagger).
- DB: PostgreSQL + Prisma.
- Frontend: `Next.js` (App Router) + UI komponentowe + wykresy.
- Repo: monorepo (np. `apps/web`, `apps/api`, `packages/`*) dla spójnego DX.

```mermaid
flowchart LR
  NextWeb[NextWebApp] -->|RESTJSON| NestApi[NestApi]
  NestApi --> AuthModule[AuthModule]
  NestApi --> WorkoutModule[WorkoutModule]
  NestApi --> SessionModule[SessionModule]
  NestApi --> ProgressModule[ProgressModule]
  NestApi --> VisionModule[VisionModule]
  AuthModule --> PostgresDB[(Postgres)]
  WorkoutModule --> PostgresDB
  SessionModule --> PostgresDB
  ProgressModule --> PostgresDB
  VisionModule --> PostgresDB
```



## Etapy realizacji

### Etap 0: Discovery i wymagania (2-3 dni)

- Opisać personę, główne use-case'y i user flows.
- Rozdzielić: MVP vs Post-MVP.
- Ustalić metryki produktu (np. liczba sesji/tydzień, streak, czas ćwiczeń).
- Wyjście: krótki PRD + backlog user stories.

**Checkpoint nauki:**

- Umiesz zamienić pomysł produktowy na zakres techniczny i backlog.

### Etap 1: Foundation i architektura backendu (4-5 dni)

- Postawić monorepo i CI (lint/test/build).
- Utworzyć `NestJS` moduły domenowe (`auth`, `workouts`, `sessions`, `progress`, `vision`).
- Dodać Prisma, migracje i seed.
- Włączyć Swagger i globalną walidację (`class-validator`, `class-transformer`).

**Checkpoint nauki:**

- Rozumiesz modular monolith w `NestJS`, granice modułów, DTO/validation, migration flow.

### Etap 2: Auth + Users (4-5 dni)

- Rejestracja/logowanie, JWT (access/refresh), podstawowe role.
- Endpointy profilu użytkownika.
- Front: logowanie/rejestracja i ochrona tras.

**Checkpoint nauki:**

- Umiesz wdrożyć bezpieczny auth flow end-to-end i ochronę zasobów.

### Etap 3: Workouts i Session Engine (7-10 dni)

- CRUD workoutów: ćwiczenia, serie/bloki, domyślne timery.
- Session run: start/pause/finish, zapisy czasu i notatek.
- Front: kreator workoutu + widok sesji live.

**Checkpoint nauki:**

- Umiesz modelować logikę domenową w backendzie i podłączyć realny UI flow.

### Etap 4: Progress i wykresy (4-5 dni)

- Agregacje backendowe: tygodnie, streak, time-spent, completion rate.
- Front: dashboard i wykresy „gamified” (inspiracja FIFA, poziomy/XP).

**Checkpoint nauki:**

- Umiesz projektować endpointy analityczne i wizualizować dane produktowo.

### Etap 5: Vision/Goals (2-4 dni)

- Cele krótko- i długoterminowe, milestone'y, review notes.
- Powiązanie celów z workoutami i postępem.

**Checkpoint nauki:**

- Umiesz łączyć moduły domenowe i budować feature o wartości produktowej.

### Etap 6: Jakość, deploy, portfolio (4-5 dni)

- Testy: jednostkowe (`NestJS` services), integracyjne (API), e2e happy paths.
- Observability: logging, error handling, health checks.
- Deploy: web + api + db, demo environment.
- Opis projektu do CV/GitHub (problem, architektura, decyzje, wyniki).

**Checkpoint nauki:**

- Umiesz domknąć projekt produkcyjnie i opisać go jako case study rekrutacyjne.

## Roadmapa Post-MVP

- Competitive/social: leaderboardy, wyzwania, grupy.
- Workouty twórców: publiczne szablony, import/duplikacja.
- Recommendation layer: sugestie workoutów pod cel i historię sesji.

## Harmonogram turbo (5-7 tygodni)

- Tydzień 1: Etap 0 + start Etapu 1 (PRD, backlog, monorepo, baza modułów NestJS).
- Tydzień 2: domknięcie Etapu 1 + Etap 2 (auth end-to-end).
- Tydzień 3-4: Etap 3 (core produktu: workouty i sesje live z timerami/notatkami).
- Tydzień 5: Etap 4 + Etap 5 (dashboard + vision/goals).
- Tydzień 6: Etap 6 (testy, deploy, case study rekrutacyjne).
- Tydzień 7 (bufor): poprawki, UX polish, przygotowanie do rozmów technicznych.

## Rytm tygodnia (przy kilku godzinach dziennie)

- Poniedziałek: plan sprintu i task breakdown (max 5-7 zadań na tydzień).
- Wtorek-czwartek: implementacja backend-first (`NestJS`), potem integracja z web.
- Piątek: testy, refaktor, dokumentacja decyzji.
- Sobota: demo dla siebie + wpis checkpointu nauki.
- Niedziela: lekki przegląd i plan kolejnego tygodnia.

## Definicja "job-ready" po MVP

- Masz działające demo online + seed danych.
- Potrafisz obronić decyzje architektoniczne `NestJS` (moduły, DTO, walidacja, auth, migracje).
- Masz minimum 3 testy integracyjne API + 2 e2e kluczowych flow.
- Masz README i `docs/learning/`* opisujące proces i wnioski.

## AI-assisted learning (zachowujesz naukę i odpowiedzialność)

### Podział odpowiedzialności

- AI: boilerplate, scaffolding, test data, refaktoryzacje mechaniczne, checklisty testowe.
- Ty: decyzje architektoniczne, model domeny, schema DB, kontrakty API, priorytety produktu.
- Reguła: przed wdrożeniem kodu AI dopisz 2-4 zdania "dlaczego to rozwiązanie".

### Guardrails pracy z agentami

- Każde większe zadanie zaczynaj od krótkiego ADR w `docs/adr/ADR-*.md` (kontekst, opcje, decyzja, konsekwencje).
- W promptach wymuszaj: "bez zmiany architektury", "najpierw test", "wypisz trade-offy".
- Po każdym merge: 10 minut self-review (co rozumiem, czego nie, co doczytać).
- Jeżeli nie umiesz wyjaśnić fragmentu własnymi słowami, wpisz go do listy "do zrozumienia" i wróć do niego następnego dnia.

### Checkpoint AI po każdym etapie

- Co wygenerowało AI, a co zaprojektowałeś sam.
- Jaką decyzję podjąłeś samodzielnie i jakie były alternatywy.
- 1 rzecz "zautomatyzowana" oraz 1 rzecz "zrozumiana głębiej".

### Polecane zasoby

- NestJS Docs: [https://docs.nestjs.com](https://docs.nestjs.com)
- NestJS Fundamentals: [https://docs.nestjs.com/first-steps](https://docs.nestjs.com/first-steps)
- Prisma Docs: [https://www.prisma.io/docs](https://www.prisma.io/docs)
- System Design Primer: [https://github.com/donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer)
- Refactoring Guru: [https://refactoring.guru](https://refactoring.guru)
- ByteByteGo: [https://bytebytego.com](https://bytebytego.com)
- DeepLearning.AI short courses: [https://www.deeplearning.ai/short-courses/](https://www.deeplearning.ai/short-courses/)

## Struktura techniczna (propozycja)

- `apps/web` – `Next.js` frontend.
- `apps/api` – `NestJS` backend.
- `packages/ui` – współdzielone komponenty UI.
- `packages/types` – współdzielone typy/kontrakty DTO.
- `docs/` – ADR, PRD, notatki architektoniczne i checkpointy nauki.

## Jak podsumowywać każdy etap (szablon)

Po każdym etapie dodaj wpis w `docs/learning/etap-X.md`:

- Co zbudowałem.
- Jakie decyzje techniczne podjąłem i dlaczego.
- 3 rzeczy, których się nauczyłem.
- Co bym zrobił inaczej.
- Co dalej (następny etap).

To da Ci gotowe "story" na rozmowy rekrutacyjne i porządny materiał do CV/GitHub README.