# Brief dla agenta: modele OpenAPI — klasy zamiast `type` + opisy endpointów

## Cel

Przepisać **wszystkie DTO/response modele używane w kontrakcie HTTP** z `export type` / czystych interfejsów na **`class` + `@ApiProperty`** (NestJS Swagger), tak aby **Schemas w Swagger UI** były kompletne i spójne z rzeczywistymi odpowiedziami. Uzupełnić **dekoratory na kontrolerach** (`@ApiOkResponse`, `@ApiCreatedResponse`, `@ApiBody`, `@ApiQuery` gdzie trzeba) bez dublowania osobnych „schema classes” obok DTO.

## Kontekst repo

- Backend: `skill-backend/` (Nest 11, Prisma).
- Swagger już skonfigurowany w `src/main.ts` (`/api`), bearer **`JWT`**.
- Plugin kompilatora w `skill-backend/nest-cli.json`: `@nestjs/swagger` z `classValidatorShim`, `introspectComments`, suffixy `*.dto.ts` / `*.entity.ts`.

## Wzorzec referencyjny (nie psuj — naśladuj)

1. **Lista workoutów (summary)** — `src/modules/workout/dto/workout-response.dto.ts`:  
   `WorkoutStepSummaryDto` i `WorkoutSummaryDto` jako **klasy** z `@ApiProperty`; typy pochodne (`WorkoutStepResponseDto`, `WorkoutResponseDto`) mogą na razie zostać jako `export type` oparte o klasy, **dopóki** nie zrobisz pełnych klas detail.
2. **Cienka warstwa opisów endpointu** — `src/modules/workout/workout.openapi.ts`:  
   `OpenApiWorkoutPublicList()` = `applyDecorators(ApiOperation, ApiQuery, ApiOkResponse({ type: WorkoutSummaryDto, isArray: true }))`, kontroler ma jedną linię `@OpenApiWorkoutPublicList()`.

**Zasada:** schemat response = **ta sama klasa** co w typach zwrotek serwisu (`Promise<...>`). Nie twórz duplikatów `FooSchema` obok `FooDto`.

## Zakres plików do domknięcia

### Wysoki priorytet (response w API)

| Obszar | Plik(i) | Stan |
|--------|---------|------|
| Ćwiczenia | `src/modules/exercises/dto/exercise-response.dto.ts` | `ResourceResponseDto`, `ExerciseResponseDto` = `type` → **klasy** + `@ApiProperty`; tablica `resources` jako `type: [ResourceResponseDto]` po przepisaniu Resource na klasę. |
| Sesje | `src/modules/sessions/dto/session-response.dto.ts` | `SessionStatusDto` / `TaskStatusDto`: **`enum` TS** albo stała + `@ApiProperty({ enum: ... })` na polach; `TaskResponseDto`, `SessionResponseDto` → **klasy** z zagnieżdżonym `exercise` (typ klasy z modułu exercises). Uwaga na **importy cykliczne** — jeśli problem, wydziel wspólne klasy lub użyj `() => ExerciseResponseDto` w `@ApiProperty`. |
| Workout — detail | `src/modules/workout/dto/workout-response.dto.ts` | `WorkoutStepResponseDto` / `WorkoutResponseDto`: rozważ **klasy** z `exercise: ExerciseResponseDto` (już klasa) — jeden spójny model pod Swagger. |
| Auth | `src/modules/auth/auth.types.ts` (albo nowe `*.dto.ts`) | `AuthRegisterResult`, `AuthLoginResult` — **klasy** z `@ApiProperty` i użyte w `AuthController` w `@ApiOkResponse` / `@ApiCreatedResponse`. |

### Kontrolery — dokumentacja operacji

Dla **każdego** endpointu zwracającego JSON:

- Dodać **`*.openapi.ts`** per moduł (jak workout) **albo** grupować małe `applyDecorators` w jednym pliku modułu.
- Minimum: `@ApiOperation({ summary })`, odpowiedzi: `@ApiOkResponse({ type: X })` / tablica / `ApiCreatedResponse`.
- **Query**: `@ApiQuery` (np. `includeExercises` na pozostałych route workout).
- **Body**: tam gdzie Swagger nie pokazuje pól — `@ApiBody({ type: CreateXDto })` lub oprzyj się na pluginie + klasach DTO (wejścia już są klasami w większości).

Moduły z kontrolerami: `auth`, `users`, `exercises`, `workout`, `sessions`, `app` (opcjonalnie).

### Specjalne przypadki

1. **`WorkoutService` zwraca `WorkoutSummaryDto[] | WorkoutResponseDto[]`** — OpenAPI **nie** opisuje jednym schematem dwóch kształtów zależnych od query bez `oneOf`. **Wariant A:** dwa osobne wpisy w spec (np. doprecyzować w `description` + schemat dla domyślnego jak teraz). **Wariant B:** `oneOf` / dwa schematy — bardziej dokładne, więcej pracy.
2. ** pola `Json` w Prismie** (`descriptionRichText`): w `@ApiProperty` użyj sensownego opisu, np. `type: 'object', additionalProperties: true` lub `nullable: true`.
3. **Daty**: `Date` w API — `@ApiProperty({ type: String, format: 'date-time' })` spójnie jak w workout summary.
4. **`session.select` / `SelectForDto`** — nie rozszerzaj na siłę o zagnieżdżone relacje; DTO Swagger to warstwa HTTP, Prisma select zostaje jak jest.

## Akceptacja (Definition of Done)

- [ ] Brak „gołych” `export type { ... }` z **obiektowym** kształtem response przeznaczonym do dokumentacji HTTP (enum / unie pomocnicze OK).
- [ ] Wszystkie główne **GET/POST/PATCH** zwracające dane mają **`ApiOkResponse` / `ApiCreatedResponse`** z `type` wskazującym na **klasę** z `@ApiProperty`.
- [ ] Swagger UI → **Schemas** zawiera kluczowe modele (`Exercise`, `Session`, `Task`, …) z polami, nie pustymi `{}`.
- [ ] `npm run build` i `npm test` w `skill-backend/` przechodzą.
- [ ] Kontrolery **bez** wielolinijkowych bloków `@ApiOperation` + `@ApiQuery` + `@ApiOkResponse` — przeniesione do `*.openapi.ts` z funkcjami `OpenApi*`.

## Kolejność sugerowana

1. `exercises` response DTO (Resource → Exercise) — od tego zależy `Task` w sessions i workout detail.  
2. `sessions` response DTO + `sessions.openapi.ts` + dekoratory w `sessions.controller.ts`.  
3. Dokończyć workout detail klasy + pozostałe route workout OpenAPI.  
4. `auth` + `users`.  
5. (Opcjonalnie) `app.controller` — minimalny opis.

## Czego nie robić

- Nie wprowadzaj drugiego zestawu klas „tylko pod Swagger” obok istniejących DTO z tymi samymi polami.
- Nie zmieniaj logiki biznesowej ani zapytań Prisma poza tym, co wynika z typów TS (zwroty serwisów powinny pozostać kompilowalne — plain objects z Prisma są strukturalnie zgodne z klasami DTO przy typowaniu zwrotek).

## Ścieżki bezwzględne (root repo)

Projekt git/workspace: `/Users/olo/Documents/repos/skil-trainer` — backend w podkatalogu **`skill-backend/`**.
