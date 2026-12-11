# COURSE SCHEDULE — Node.js Backend Engineering (Mid/Senior)

> Źródła: oryginalny `COURSE_PLAN.md` oraz `modules/01-nodejs-fundamentals-typescript.md`.
>
> **Uwaga o kompletności:** Etap I ma zatwierdzony szczegółowy syllabus: 8 lekcji / 28 godzin. Etapy II–VII mają zatwierdzony zakres tematyczny, ale nie mają jeszcze podziału na lekcje ani zatwierdzonej liczby lekcji. Ten dokument nie dopisuje fikcyjnych lekcji.

## 1. Cel programu

Przygotowanie do pracy jako **Mid/Senior Node.js + NestJS Backend Developer** przez połączenie:
- solidnych podstaw Node.js i TypeScript;
- praktycznego backend developmentu w NestJS;
- projektowania baz danych i architektury;
- niezawodnych procesów asynchronicznych;
- testowania, bezpieczeństwa, wydajności i wdrażania;
- system design oraz przygotowania rekrutacyjnego;
- portfolio opartego na rzeczywistych problemach.

Ukończenie kursu samo w sobie nie gwarantuje poziomu Senior. Gotowość oceniamy na podstawie samodzielnego rozwiązywania problemów, jakości implementacji i umiejętności obrony decyzji architektonicznych.

## 2. Założenia techniczne

| Obszar | Ustalenie |
|---|---|
| Język implementacji | TypeScript |
| Runtime | Node.js |
| Framework backendowy | NestJS |
| Baza relacyjna | PostgreSQL |
| ORM | Prisma |
| Cache / kolejki | Redis + BullMQ, gdy uzasadnia to problem |
| Testy | Jest lub Vitest, Supertest, Testcontainers — dobór do ustalenia |
| Infrastruktura | Docker, Docker Compose, GitHub Actions, VPS |
| AI | Integracje LLM, RAG i agenci jako końcowy obszar specjalizacji |
| Język wyjaśnień | Polski |
| Kod i nazewnictwo techniczne | Angielski |
| Package manager | npm |
| Runtime użytkownika | Node.js 22.21.0 |

Środowisko użytkownika: macOS, Node.js `v22.21.0`, npm `10.9.4`, Git `2.51.1`.

W projekcie zachowuj zgodność z:
- `node >=22.21.0 <23`
- `npm >=10.9.4 <11`

Nie przechodź na pnpm ani Node 26 bez wyraźnej decyzji użytkownika.

## 3. Całkowity nakład pracy

**220–260 godzin** — estymacja całego programu, obejmująca teorię, implementację, zadania, testy, dokumentację i przygotowanie rekrutacyjne.

| Tempo | Orientacyjny czas kalendarzowy |
|---|---:|
| 2 h dziennie, 5 dni w tygodniu | 22–26 tygodni |
| 3 h dziennie, 5 dni w tygodniu | 15–18 tygodni |
| 4 h dziennie, 5 dni w tygodniu | 11–13 tygodni |

To estymacja, nie deadline ani zarejestrowany czas pracy.

## 4. Mapa programu

| Etap | Nazwa | Szacowany czas | Szczegółowość planu |
|---|---|---:|---|
| I | Node.js i TypeScript Fundamentals | 28 h | Szczegółowy: 8 lekcji |
| II | NestJS Backend Development | Do rozpisania | Zakres tematyczny zatwierdzony |
| III | Database Engineering i Software Architecture | Do rozpisania | Zakres tematyczny zatwierdzony |
| IV | Advanced Backend Engineering | Do rozpisania | Zakres tematyczny zatwierdzony |
| V | Production Engineering | Do rozpisania | Zakres tematyczny zatwierdzony |
| VI | AI Engineering | Do rozpisania | Zakres tematyczny zatwierdzony |
| VII | Interview & System Design | Do rozpisania | Zakres tematyczny zatwierdzony |
| | **Całość** | **220–260 h** | **Globalna liczba lekcji nieustalona** |

Nie wyliczaj procentu całego kursu na podstawie liczby lekcji, ponieważ nie ma pełnego globalnego lesson breakdown. Czas planowany i rzeczywisty zapisuj oddzielnie.

---

# ETAP I — Node.js i TypeScript Fundamentals

**28 godzin**

**Moduł 01:** Node.js Fundamentals & Advanced TypeScript

## Cel modułu

Po module użytkownik powinien:
- wyjaśnić, jak Node.js wykonuje JavaScript i obsługuje I/O;
- rozumieć Event Loop, kolejki zadań i zachowanie operacji asynchronicznych;
- rozpoznać kod blokujący Event Loop i wiedzieć, jak go naprawić;
- wybrać właściwe narzędzie do pracy z plikami i strumieniami;
- rozumieć podstawy pamięci, garbage collection i typowe źródła memory leaks;
- używać TypeScript bezpiecznie na granicach systemu;
- projektować typy dla błędów, konfiguracji i danych zewnętrznych;
- napisać, przetestować i udokumentować małe narzędzie backendowe w czystym Node.js.

To nie jest kurs JavaScript od zera. Zakładamy doświadczenie z TypeScript i skupiamy się na mechanizmach ważnych dla backendu.

## Podział czasu

| Blok | Temat | Czas |
|---|---|---:|
| A | Node.js runtime i architektura | 2 h |
| B | Event Loop i asynchroniczność | 5 h |
| C | I/O, pliki, Streams i Buffers | 4 h |
| D | Procesy, wątki i CPU-bound work | 3 h |
| E | Pamięć, błędy i diagnostyka | 2 h |
| F | TypeScript dla backendu | 6 h |
| G | Mini-projekt i sprawdzian | 6 h |
| | **Łącznie** | **28 h** |

Czas orientacyjny. Jeżeli eksperyment lub zadanie ujawni lukę, zatrzymujemy się i ją uzupełniamy.

## Szczegółowy syllabus — 8 lekcji

### Lekcja 1 — Node.js Runtime: co naprawdę uruchamia aplikację
**Estymacja: 2 h**

Teoria:
- Czym Node.js jest, a czym nie jest.
- V8, libuv i warstwa Node.js APIs.
- JavaScript runtime vs środowisko wykonawcze.
- Rola C++ bindings.
- Dlaczego Node.js dobrze radzi sobie z I/O-bound workloads.
- Co oznacza single-threaded JavaScript i czego to stwierdzenie nie oznacza.
- Główne różnice między przeglądarką a Node.js.

Praktyka:
- Uruchomienie skryptu i inspekcja `process`, `process.versions`, `process.env`.
- Sprawdzenie wersji V8 i libuv.
- Eksperyment pokazujący, że operacje I/O nie muszą blokować dalszego wykonywania JavaScript.

Kryteria:
- Umiejętność opisania roli V8 i libuv.
- Wyjaśnienie, dlaczego „Node.js jest single-threaded” jest uproszczeniem.

Interview:
- What is Node.js?
- Is Node.js single-threaded?
- What are V8 and libuv responsible for?
- Why is Node.js suitable for I/O-heavy applications?

### Lekcja 2 — Event Loop: kolejność wykonywania kodu
**Estymacja: 3 h**

Teoria:
- Call Stack.
- Event Loop.
- Timers, Pending Callbacks, Poll, Check i Close Callbacks.
- Microtask queues.
- `process.nextTick()`, Promise callbacks, `queueMicrotask()`.
- `setTimeout()` vs `setImmediate()`.
- Zależność kolejności od kontekstu wykonania i wersji Node.js.
- Starvation i nadmierne używanie microtasks / `process.nextTick()`.

Praktyka:
- Przewidywanie kolejności logów.
- Uruchamianie eksperymentów i porównywanie wyników z przewidywaniami.
- Zachowanie `setImmediate()` i `setTimeout()` wewnątrz callbacku I/O.
- Przykłady starvation.

Kryteria:
- Wyjaśnianie kolejności typowych callbacków.
- Rozumienie, że Event Loop nie jest jedną prostą kolejką FIFO.

Interview:
- Explain the Node.js Event Loop.
- What is the difference between microtasks and macrotasks?
- How do `setImmediate()` and `setTimeout()` differ?
- What can cause Event Loop starvation?

### Lekcja 3 — Asynchronous JavaScript i obsługa błędów
**Estymacja: 2 h**

Teoria:
- Callback-based APIs.
- Promises i stany Promise.
- `async` / `await`.
- Promise chaining.
- `Promise.all`, `Promise.allSettled`, `Promise.race`, `Promise.any`.
- Sequential vs concurrent execution.
- Unhandled rejections.
- Propagacja błędów i granice obsługi błędów.
- Dlaczego `await` w pętli może być problemem, ale nie zawsze jest błędem.

Praktyka:
- Pobieranie kilku zasobów sekwencyjnie i równolegle.
- Obsługa częściowych błędów.
- Implementacja limitowanej współbieżności bez zewnętrznej biblioteki.
- Wykrycie i naprawa błędu fire-and-forget.

Kryteria:
- Dobór właściwego mechanizmu Promise.
- Rozumienie różnicy między równoległością a współbieżnością.
- Projektowanie propagacji błędów w asynchronicznym przepływie.

Interview:
- What is the difference between `Promise.all()` and `Promise.allSettled()`?
- How do you handle errors in async code?
- What is the difference between concurrency and parallelism?
- What is an unhandled promise rejection?

### Lekcja 4 — I/O, Filesystem, Buffers i Streams
**Estymacja: 4 h**

Teoria:
- Synchronous vs asynchronous filesystem APIs.
- `Buffer` i reprezentacja danych binarnych.
- Readable, Writable, Duplex i Transform streams.
- Piping i `pipeline()`.
- Backpressure: przyczyna, objawy i obsługa.
- Encoding i praca z dużymi plikami.
- Dlaczego `readFile()` może być nieodpowiedni dla dużych danych.
- Bezpieczna obsługa ścieżek i plików.

Praktyka:
- Odczyt małego pliku metodą prostą.
- Przetwarzanie dużego pliku strumieniowo.
- Transform stream normalizujący dane CSV/tekstowe.
- Obsługa błędów streamu z użyciem `pipeline()`.
- Pomiar zużycia pamięci dla podejścia buforującego i strumieniowego.

Kryteria:
- Wyjaśnianie backpressure.
- Dobór Buffer vs Stream.
- Przetwarzanie dużego pliku bez ładowania całości do pamięci.

Interview:
- What are Node.js streams?
- What is backpressure?
- What is the difference between a Buffer and a Stream?
- Why can `readFile()` be problematic for large files?

**Uzgodnione rozszerzenie praktyczne w obrębie Lekcji 4 — Node.js Path Module:**
- `path.resolve()`, `path.join()`, `path.relative()`;
- `path.dirname()`, `path.basename()`, `path.extname()`;
- `path.parse()`, `path.format()`;
- `path.sep`, `path.delimiter`;
- POSIX vs Windows paths;
- `process.cwd()` vs `import.meta.url` i `fileURLToPath()`;
- Path Traversal;
- symlinks;
- TOCTOU;
- różnica między lexical path normalization a rzeczywistą ścieżką po rozwiązaniu symlinków.

To rozszerzenie nie zmienia oryginalnej liczby lekcji.

#### Bieżący postęp — Lekcja 4

**Status: IN PROGRESS.** Zakres lekcji pozostaje bez zmian; poniższe punkty zapisują stan omówienia i weryfikacji projektu, a nie zaliczenie lekcji.

Omówione zagadnienia:
- [x] Asynchroniczne i synchroniczne API filesystemu.
- [x] Buffer, strumienie Readable/Writable/Duplex/Transform, `pipeline()` i propagacja błędów.
- [x] Backpressure, encoding, granice chunków i przetwarzanie dużych plików.
- [x] Path Module, `process.cwd()` vs `import.meta.url`, Path Traversal, symlinks i TOCTOU.

Stan projektu zweryfikowany 2026-12-03:
- CLI używa asynchronicznych `resolveInputFilePath()` i `resolveOutputFilePath()` przed uruchomieniem pipeline. Obie ścieżki są interpretowane względem `<cwd>/data`; katalogi nadrzędne dla nowego raportu muszą już istnieć.
- Przepływ danych to `createReadStream()` → `csv-parse` → `createRecordNormalizer()` → `Writable` reporter, uruchomiony przez `pipeline()`.
- Reporter zlicza `totalRecords`, `validRecords`, `invalidRecords`, `activeRecords`, `inactiveRecords` oraz wystąpienia poszczególnych `invalidReasons`. Błędne rekordy danych są liczone; błędy składni CSV i I/O przerywają pipeline.
- Raport JSON jest zapisywany dopiero po poprawnym zakończeniu pipeline. Błędy odczytu, parsera i zapisu trafiają do obsługi CLI, która wypisuje komunikat i ustawia `process.exitCode = 1`.
- Resolved paths i `realpath()` chronią przed traversal oraz symlinkami wychodzącymi poza `data/`. Kontrole nie eliminują TOCTOU między sprawdzeniem a późniejszym otwarciem pliku.
- Pomiar pamięci jest próbkowany co 10 ms; krótkie piki mogą zostać pominięte.

Wyniki poleceń uruchomionych w tym przeglądzie (Node.js `v22.21.0`, npm `10.9.4`):
- `npm test` — PASS, 11/11 testów.
- `npm run typecheck` — PASS.
- `npm run build` — PASS.

Otwarte punkty przed ukończeniem lekcji: katalog `data/` ani próbny plik wejściowy nie są obecne w repozytorium, więc rzeczywiste uruchomienie end-to-end oraz przetwarzanie dużego pliku i porównanie pamięci nie zostały potwierdzone. Nie zweryfikowano też benchmarku ani awarii zapisu raportu w działającym CLI. Brak `COURSE_PROGRESS.md`; ten harmonogram pozostaje jedynym rejestrem postępu.

### Lekcja 5 — Processes, Worker Threads i CPU-bound work
**Estymacja: 3 h**

Teoria:
- `process` i cykl życia procesu.
- Environment variables i exit codes.
- Signals: SIGINT, SIGTERM.
- Child Processes: `spawn`, `exec`, `execFile`, `fork`.
- Worker Threads.
- Kiedy używać worker thread, a kiedy osobnego procesu.
- CPU-bound vs I/O-bound workloads.
- Koszt komunikacji i przekazywania danych.
- Graceful shutdown — wprowadzenie.

Praktyka:
- Uruchomienie procesu potomnego.
- Przeniesienie kosztownego obliczenia do Worker Thread.
- Porównanie responsywności Event Loop przed i po przeniesieniu obliczenia.
- Obsługa sygnału zakończenia procesu.

Kryteria:
- Dobór Worker Thread lub Child Process do problemu.
- Rozumienie, dlaczego samo `async` nie przenosi CPU-heavy work poza główny wątek.

Interview:
- When should you use Worker Threads?
- What is the difference between a Worker Thread and a Child Process?
- How would you handle CPU-intensive work in Node.js?
- What is graceful shutdown?

### Lekcja 6 — Memory Management i diagnostyka
**Estymacja: 2 h**

Teoria:
- Stack i Heap — model pojęciowy.
- Garbage Collection w V8 — high-level overview.
- Reachability.
- Typowe źródła memory leaks: globalne referencje, listenery, cache bez limitów, timery.
- `process.memoryUsage()`.
- Heap snapshots i podstawy profilowania.
- Event Loop lag — pojęcie i znaczenie.

Praktyka:
- Celowe utworzenie prostego memory leak.
- Obserwacja zużycia pamięci.
- Usunięcie przyczyny wycieku.
- Omówienie metryk do monitorowania w produkcji.

Kryteria:
- Wskazywanie typowych źródeł memory leaks.
- Umiejętność rozpoczęcia diagnozowania wzrostu pamięci.

Interview:
- How does garbage collection work in V8 at a high level?
- What can cause a memory leak in Node.js?
- How would you investigate increasing memory usage?

### Lekcja 7 — TypeScript dla backend developera
**Estymacja: 4 h**

Zakres:
- `strict` i najważniejsze opcje `tsconfig`.
- `unknown` vs `any` vs `never`.
- Type narrowing i discriminated unions.
- Type guards i assertion functions.
- Generics i ograniczenia generyków.
- Utility Types.
- Mapped i conditional types — zastosowania, nie sztuczki typowe.
- Typowanie błędów i wyników operacji.
- `as const`, `satisfies`.
- Typy dla konfiguracji i danych z zewnętrznych API.
- Dlaczego typy TypeScript nie walidują danych runtime.

Praktyka:
- Typowany wynik operacji z wariantami success/failure.
- Parser danych z `unknown`.
- Generyczna funkcja paginacji.
- Typowanie konfiguracji bez nadużywania assertions.
- Refaktoryzacja kodu zawierającego `any`.

Kryteria:
- Modelowanie wariantów danych przez discriminated unions.
- Brak zaufania do danych zewnętrznych wyłącznie na podstawie interface.
- Bezpieczne użycie `unknown` i type narrowing.

Interview:
- What is the difference between `unknown`, `any`, and `never`?
- What are discriminated unions?
- What is the difference between `type` and `interface`?
- Why does TypeScript not validate API responses at runtime?

### Lekcja 8 — TypeScript: typowanie granic systemu i projektowanie API
**Estymacja: 2 h**

Zakres:
- Compile-time types vs runtime validation.
- Zod jako przykład walidacji runtime.
- Typy wejściowe, domenowe i wyjściowe.
- DTO i mapowanie danych.
- Exhaustive checking.
- Typowanie wyjątków i błędów.
- Moduły, `import type`, granice zależności.
- Decorators — wprowadzenie i ograniczenia; szczegóły użycia w NestJS później.

Praktyka:
- Walidacja payloadu zewnętrznego API.
- Mapowanie niezweryfikowanych danych na typ domenowy.
- Exhaustive switch z `never`.
- Projektowanie typowanego kontraktu funkcji.

Kryteria:
- Wyznaczanie granicy zaufania dla danych.
- Rozdzielanie walidacji runtime od statycznego typowania.

Interview:
- How do you validate external data in a TypeScript application?
- What is exhaustive type checking?
- What is the difference between compile-time and runtime validation?

## Mini-projekt Modułu 01 — Log & CSV Processor CLI

### Problem
Zbuduj narzędzie CLI, które przetwarza duży plik logów lub CSV, waliduje rekordy, wylicza statystyki i zapisuje raport bez ładowania całego pliku do pamięci.

### Minimalna wersja
- Przyjmuje ścieżkę wejściową i wyjściową.
- Odczytuje plik.
- Parsuje rekordy.
- Waliduje wymagane pola.
- Zlicza rekordy poprawne i błędne.
- Generuje raport JSON.
- Zwraca poprawny exit code.

### Stopniowa rozbudowa
1. Wersja synchroniczna dla małego pliku.
2. Wersja asynchroniczna.
3. Stream-based processing.
4. Transform stream.
5. Backpressure i obsługa błędów.
6. Walidacja danych przez TypeScript + runtime schema.
7. Testy jednostkowe i integracyjne.
8. Pomiar pamięci i czasu przetwarzania.
9. Dokumentacja CLI i przykłady uruchomienia.

### Kryteria ukończenia
- Narzędzie działa na małym i dużym pliku.
- Nie ładuje całego dużego pliku do pamięci.
- Nieprawidłowe rekordy są raportowane, a nie powodują niekontrolowanego crasha.
- Błędy I/O mają czytelne komunikaty i właściwy exit code.
- Kluczowa logika ma testy.
- README zawiera instrukcję uruchomienia i przykłady.

## Końcowy sprawdzian Modułu 01

**Część A — Teoria:** Node.js runtime i Event Loop; microtasks i kolejność wykonywania; Streams i backpressure; Worker Threads i Child Processes; memory leaks; TypeScript runtime boundaries.

**Część B — Praktyka:** naprawa kodu blokującego Event Loop; przetwarzanie dużego pliku streamami; bezpieczna walidacja danych `unknown`; limitowana współbieżność; diagnoza prostego memory leak.

**Część C — Interview:** minimum 15 pytań technicznych po angielsku. Odpowiedzi oceniane pod kątem poprawności, precyzji, przykładów i rozumienia trade-offów.

Warunek zaliczenia:
- poprawne wykonanie mini-projektu;
- samodzielne rozwiązanie zadań praktycznych;
- brak krytycznych luk w Event Loop, async, Streams i TypeScript runtime validation;
- umiejętność wyjaśnienia najważniejszych mechanizmów własnymi słowami.

---

# ETAP II — NestJS Backend Development

**Szczegółowy podział na lekcje i czas: do opracowania przed rozpoczęciem etapu.**

Zakres z oryginalnego planu:
- Modules, Controllers, Providers.
- Dependency Injection i IoC.
- Provider scopes.
- Middleware, Pipes, Guards, Interceptors, Exception Filters.
- DTO, walidacja, custom decorators, lifecycle hooks.
- REST API design, pagination, filtering, sorting, versioning.
- Swagger / OpenAPI, configuration, error handling.

**Rezultat:** samodzielna implementacja dobrze ustrukturyzowanego REST API.

# ETAP III — Database Engineering i Software Architecture

**Szczegółowy podział na lekcje i czas: do opracowania przed rozpoczęciem etapu.**

Zakres:
- PostgreSQL, modelowanie relacji, normalizacja.
- Indeksy, query plans, `EXPLAIN ANALYZE`.
- ACID, transakcje, isolation levels, locking, deadlocks.
- Connection pooling, migrations.
- Prisma i ograniczenia ORM.
- SOLID, Layered/Clean/Hexagonal Architecture.
- DDD, Modular Monolith, CQRS, Domain Events, wzorce projektowe.

**Rezultat:** projektowanie spójnego modelu danych i architektury odpowiadającej złożoności problemu.

# ETAP IV — Advanced Backend Engineering

**Szczegółowy podział na lekcje i czas: do opracowania przed rozpoczęciem etapu.**

Zakres:
- Authentication, Authorization, JWT, refresh token rotation, OAuth2/OIDC.
- OWASP API Security, CORS, CSRF, XSS, SQL injection, rate limiting.
- Redis, caching strategies, cache invalidation, TTL, Pub/Sub.
- BullMQ, Job Queues, Workers, Cron Jobs.
- Retry, exponential backoff, dead-letter handling, idempotency, distributed locks.
- Integracje API, webhooks, WebSockets, SSE.
- Timeouts, circuit breaker, fallback strategies.
- Wprowadzenie do brokerów wiadomości i porównanie Redis, RabbitMQ i Kafka.

**Rezultat:** projektowanie odpornych procesów asynchronicznych i bezpiecznych integracji.

# ETAP V — Production Engineering

**Szczegółowy podział na lekcje i czas: do opracowania przed rozpoczęciem etapu.**

Zakres:
- Unit, integration, E2E i contract testing.
- Mocking, Testcontainers, testowanie jobów.
- Profiling, Event Loop Lag, memory profiling.
- Load testing, backpressure, skalowanie.
- Structured logging, metrics, distributed tracing.
- OpenTelemetry, Sentry, Prometheus, Grafana.
- Health checks, liveness/readiness, alerting, SLO/SLA.
- Docker, Linux basics, Nginx, HTTPS, VPS.
- CI/CD, GitHub Actions, backups, graceful shutdown, deployment.

**Rezultat:** wdrażanie, diagnozowanie i utrzymywanie aplikacji w środowisku produkcyjnym.

# ETAP VI — AI Engineering

**Szczegółowy podział na lekcje i czas: do opracowania przed rozpoczęciem etapu.**

Zakres:
- LLM APIs, Claude API, prompt engineering.
- Structured Outputs i walidacja Zod.
- Function/tool calling.
- Embeddings, chunking, overlap, vector search.
- RAG, reranking, AI agents.
- Evaluation, guardrails, observability.
- Token usage, cost management, timeout/retry/fallback.

**Rezultat:** integracja funkcji AI z niezawodnym backendem.

# ETAP VII — Interview & System Design

**Szczegółowy podział na lekcje i czas: do opracowania przed rozpoczęciem etapu.**

Zakres:
- Node.js, TypeScript, NestJS, PostgreSQL, Redis.
- Live coding i debugging.
- API design i system design.
- Concurrency, security, performance.
- Code review i refactoring.
- Scenariusze produkcyjne.
- Uzasadnianie trade-offów i decyzji architektonicznych.

**Rezultat:** umiejętność samodzielnego rozwiązywania zadań i obrony projektu na rozmowie technicznej.

## 5. Projekty portfolio

| # | Projekt | Status w pierwotnym planie |
|---:|---|---|
| 1 | Booking & Reservation System | Planowanie |
| 2 | Inventory & Order Management | Zaplanowany |
| 3 | Uptime Monitoring Service | Zaplanowany |
| 4 | Document Processing Platform | Zaplanowany |
| 5 | AI Knowledge Assistant | Zaplanowany |

Szczegóły, granice odpowiedzialności i decyzje architektoniczne przechowuj w `PROJECTS_CONTEXT.md` oraz dokumentach w `projects/`.

## 6. Metoda prowadzenia każdej lekcji

1. Problem i kontekst biznesowy.
2. Teoria i mechanizm działania.
3. Diagram przepływu lub architektury, jeśli pomaga.
4. Minimalna implementacja.
5. Eksperymenty i obserwacja zachowania.
6. Stopniowa rozbudowa.
7. Testy i przypadki brzegowe.
8. Code review.
9. Pytania rekrutacyjne.
10. Podsumowanie i aktualizacja dokumentacji.

Nie dodawaj abstrakcji ani technologii tylko dlatego, że są popularne. Każdy wybór musi mieć uzasadnienie.

## 7. Kryteria opanowania tematu

| Poziom | Znaczenie |
|---|---|
| L1 — Knowledge | Potrafisz wyjaśnić mechanizm |
| L2 — Implementation | Potrafisz samodzielnie go zaimplementować |
| L3 — Engineering | Potrafisz obsłużyć awarie, edge cases i ograniczenia produkcyjne |
| L4 — Architecture | Potrafisz uzasadnić wybór, porównać alternatywy i ocenić konsekwencje |

Dla kluczowych zagadnień Mid/Senior wymagamy co najmniej L3, a dla wybranych tematów architektonicznych L4.

## 8. Zasady portfolio

Każdy projekt powinien docelowo zawierać:
- opis problemu i użytkowników;
- wymagania funkcjonalne i niefunkcjonalne;
- README z instrukcją uruchomienia;
- diagram architektury;
- ERD lub model danych;
- dokumentację API;
- testy;
- Docker Compose i `.env.example`;
- CI pipeline;
- ADR dla ważnych decyzji;
- opis ograniczeń i możliwych dalszych usprawnień.

## 9. Czego świadomie nie robimy na początku

Nie wprowadzamy od razu Kubernetes, mikroserwisów, Kafki ani skomplikowanej architektury rozproszonej. Najpierw budujemy poprawny modularny backend i rozumiemy problemy, które później mogą uzasadnić te rozwiązania.

## 10. Aktualizowanie harmonogramu

- Etapy II–VII rozpisz na lekcje przed rozpoczęciem danego etapu.
- Zachowaj zakres i kolejność z oryginalnego `COURSE_PLAN.md`.
- Nowy podział przedstaw użytkownikowi do akceptacji.
- Dopiero po akceptacji ustal globalną liczbę lekcji i raportuj `Lesson x/N`.
- Czas planowany i rzeczywisty zapisuj oddzielnie.
- Nie rozpoczynaj następnej lekcji bez wyraźnego polecenia użytkownika.
