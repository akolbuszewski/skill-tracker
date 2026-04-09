# Skill Trainer - Product Requirements Document (MVP)

## 1) Product Overview

Skill Trainer is a web application for people who learn a skill with their own materials (YouTube, books, notes, teacher instructions) and need a modern structure to stay consistent.

The app does not provide learning content. It helps users plan workouts, run focused sessions, and track progress through stats and gamified feedback.

## 2) Problem Statement

Many learners already have access to enough resources, but their learning process is fragmented and hard to sustain.

Current issues:
- Materials and plans are scattered across many places.
- Sessions are often unstructured, which wastes time and focus.
- Progress is hard to measure, so motivation drops over time.

Skill Trainer solves this by keeping planning, execution, and progress tracking in one place.

## 3) Primary Persona

- **Type:** Self-learner (primary), e.g. guitar learner.
- **Profile:** 18-35, learning after work/school.
- **Routine:** 30-60 minutes per day, several sessions per week.
- **Context:** Uses existing resources and wants structure + consistency.
- **Main goal:** Build a sustainable learning habit and see measurable improvement.

## 4) Top 3 User Problems To Solve

1. **Learning organization**  
   User needs one place for workout plan, resource links, and session notes, so preparation does not consume learning energy.

2. **Progress visibility**  
   User needs simple statistics to understand where effort is spent and how to adjust future plans.

3. **Consistency and engagement**  
   User needs motivation mechanisms (streaks, progress feedback, light gamification) to keep training regularly.

## 5) Core Use Cases (MVP)

### UC1: Plan a workout
- User creates or edits a workout.
- User adds exercise blocks and optional default timers.
- User attaches links/notes for each block.
- Workout is saved and available for future sessions.

### UC2: Run a training session
- User starts a session from selected workout.
- User can pause/resume session timers.
- User adds notes during or after session.
- User finishes session and the app stores duration + notes + completion.

### UC3: Review progress and adjust plan
- User opens progress dashboard.
- User sees weekly stats (sessions, time spent, streak, completion rate).
- User identifies weak consistency/categories.
- User updates next workouts based on observed progress.

## 6) Skill Map Model (MVP/Post-MVP)

The product introduces a structured skill map so progress is not only global but also category-based.

### MVP model
- One main skill per learning track (e.g. Guitar).
- Subskills under each main skill (e.g. Technique, Style, Theory, Ear Training).
- Workouts and sessions can be tagged with one or more subskills.
- Dashboard shows progress split by subskill (time spent, sessions, completion trend).

### Post-MVP model
- Deeper skill tree levels (subskill -> micro-skill).
- Perks/leveling layer (unlock-style progression, badges, milestones).
- Adaptive workout suggestions based on subskill gaps.

## 7) Workout Types Model (MVP/Post-MVP)

The product distinguishes between repeatable practice and finite learning outcomes.

### MVP model
- `routine` workout type (repeatable, no hard completion point), e.g. warm-up, technique drills.
- `project` workout type (finite outcome), e.g. learn one song, complete a transcription.
- Every workout has exactly one type: `routine` or `project`.
- Sessions inherit workout type and can also be tagged by subskills.

### Rules and progress logic in MVP
- `routine` contributes mainly to consistency metrics (streak, sessions/week, time/week).
- `project` contributes to completion metrics (progress percentage, completion date, milestone status).
- Dashboard separates routine consistency from project delivery so users can balance both.

### Post-MVP model
- Project templates with predefined milestones.
- Advanced progress scoring that combines routine consistency and project outcomes.

## 8) MVP Scope vs Post-MVP

### In MVP
- Authentication and user profile.
- Workout creation and editing.
- Session runner with timers and notes.
- Progress dashboard with core statistics and charts.
- Skill map with subskills and category-based progress view.
- Workout type system (`routine` and `project`) with separate progress logic.
- Vision/goals module (basic goals and milestones).

### Post-MVP
- Social and competitive features (leaderboards, sharing stats).
- Coach/teacher collaboration (sharing workouts, reviewing trainee progress).
- Public workout templates and recommendation layer.
- Perks and advanced skill-tree gamification.

## 9) Product Success Metrics (MVP)

- **Sessions per week (active users).**
- **Total training time per week.**
- **Current streak (days with completed session).**
- **Workout completion rate** (started vs finished sessions).
- **Subskill balance index** (distribution of time across subskills).
- **Project completion rate and average completion time.**

## 10) Non-Goals (MVP)

- Building a content marketplace/library.
- Replacing learning platforms (courses, lessons).
- Advanced social network features.
- Deep RPG-like progression mechanics in v1.
- Full project management suite beyond lightweight training projects.

## 11) Assumptions and Constraints

- Users already own or can find external learning resources.
- Main value is structure, measurement, and consistency support.
- Initial version targets single-user experience first; collaboration comes later.

