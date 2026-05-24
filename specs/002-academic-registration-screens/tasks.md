# Tasks: Academic Registration Screens

**Input**: Design documents from `C:\Users\Mario\app_scholar\specs\002-academic-registration-screens\`

**Prerequisites**: plan.md (required), spec.md (required for user stories), data-model.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, etc.)
- Include exact file paths in descriptions

## Path Conventions

- **API**: `api/src/`
- **Mobile**: `mobile/app/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure.

- [x] T001 Create project structure with `api` and `mobile` directories as per `plan.md`.
- [x] T002 [P] Initialize Node.js/Express project in `api/`.
- [x] T003 [P] Initialize React Native/Expo project in `mobile/`.
- [x] T004 [P] Configure linting and formatting for both projects.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented.

- [x] T005 Setup PostgreSQL database and configure connection in `api/`.
- [x] T006 [P] Setup Prisma schema based on `data-model.md` in `api/prisma/schema.prisma`.
- [x] T007 [P] Implement basic API server setup in `api/src/index.ts`.
- [x] T008 [P] Implement basic navigation structure (e.g., StackNavigator) in `mobile/app/navigation/AppNavigator.tsx`.

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - User Login (Priority: P1) 🎯 MVP

**Goal**: Allow users to log in and be redirected to the dashboard.

**Independent Test**: A user can enter credentials, tap login, and see the dashboard.

### Implementation for User Story 1

- [x] T009 [P] [US1] Create Login screen UI in `mobile/app/screens/LoginScreen.tsx`.
- [x] T010 [US1] Create authentication endpoint (`/login`) in `api/src/routes/auth.ts`.
- [x] T011 [US1] Implement client-side logic in `LoginScreen.tsx` to call the login API and handle success/error responses.
- [x] T012 [US1] Implement redirection to Dashboard on successful login.

---

## Phase 4: User Story 2 - Main Dashboard Navigation (Priority: P1) 🎯 MVP

**Goal**: Provide navigation options on the dashboard.

**Independent Test**: A user can see and tap navigation options on the dashboard to go to the respective screens.

### Implementation for User Story 2

- [x] T013 [P] [US2] Create Dashboard screen UI with navigation options (buttons/cards) in `mobile/app/screens/DashboardScreen.tsx`.
- [x] T014 [US2] Implement navigation logic from `DashboardScreen.tsx` to the registration and visualization screens.

---

## Phase 5: User Story 6 - Grade Visualization (Priority: P1) 🎯 MVP

**Goal**: Display student grades in a structured format.

**Independent Test**: A user can navigate to the grade visualization screen and see a list of grades.

### Implementation for User Story 6

- [ ] T015 [P] [US6] Create Grade Visualization screen UI in `mobile/app/screens/GradeVisualizationScreen.tsx`.
- [ ] T016 [US6] Create API endpoint to fetch grade data in `api/src/routes/grades.ts`.
- [ ] T017 [US6] Implement client-side logic to fetch and display grades on `GradeVisualizationScreen.tsx`.

---

## Phase 6: User Story 3 - Student Registration (Priority: P2)

**Goal**: Allow users to register new students.

**Independent Test**: A user can fill the student registration form and create a new student.

### Implementation for User Story 3

- [x] T018 [P] [US3] Create Student Registration form UI in `mobile/app/screens/StudentRegistrationScreen.tsx`.
- [x] T019 [US3] Create API endpoint to handle student creation in `api/src/routes/students.ts`.
- [x] T020 [US3] Implement client-side logic for form validation and submission.

---

## Phase 7: User Story 4 - Teacher Registration (Priority: P2)

**Goal**: Allow users to register new teachers.

**Independent Test**: A user can fill the teacher registration form and create a new teacher.

### Implementation for User Story 4

- [x] T021 [P] [US4] Create Teacher Registration form UI in `mobile/app/screens/TeacherRegistrationScreen.tsx`.
- [x] T022 [US4] Create API endpoint to handle teacher creation in `api/src/routes/teachers.ts`.
- [x] T023 [US4] Implement client-side logic for form validation and submission.

---

## Phase 8: User Story 5 - Subject Registration (Priority: P2)

**Goal**: Allow users to register new subjects.

**Independent Test**: A user can fill the subject registration form and create a new subject.

### Implementation for User Story 5

- [x] T024 [P] [US5] Create Subject Registration form UI in `mobile/app/screens/SubjectRegistrationScreen.tsx`.
- [x] T025 [US5] Create API endpoint to handle subject creation in `api/src/routes/subjects.ts`.
- [x] T026 [US5] Implement client-side logic for form validation and submission.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements and documentation.

- [ ] T027 [P] Update `README.md` files for both `api` and `mobile` with setup and run instructions.
- [ ] T028 Code cleanup and refactoring.
- [ ] T029 Final manual testing of all user stories.
- [ ] T030 Run `quickstart.md` validation.

---

## Dependencies & Execution Order

- **Phases 1 & 2** must be completed before any user story implementation.
- **MVP (P1 Stories)**: Phases 3, 4, and 5 can be developed. US1 is a prerequisite for US2 and US6.
- **P2 Stories**: Phases 6, 7, and 8 can be developed after the foundational work. They can be done in parallel.
- **Phase 9** is the final step.
