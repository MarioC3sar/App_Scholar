# Tasks: Academic Management App

**Input**: Design documents from `C:\Users\Mario\app_scholar\specs\001-academic-management-app\`

**Prerequisites**: plan.md (required), spec.md (required for user stories), data-model.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **API**: `api/src/`
- **Mobile**: `mobile/app/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create monorepo structure with `api` and `mobile` directories
- [ ] T002 [P] Initialize Node.js/TypeScript project in `api/`
- [ ] T003 [P] Initialize React Native/Expo project in `mobile/`
- [ ] T004 [P] Configure ESLint and Prettier for both `api` and `mobile` projects

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T005 Setup PostgreSQL database and configure connection in `api/`
- [ ] T006 Setup Prisma ORM in `api/` and create schema from `data-model.md` in `api/prisma/schema.prisma`
- [ ] T007 [P] Implement JWT-based authentication middleware in `api/src/middleware/auth.ts`
- [ ] T008 [P] Setup basic API routing structure with Express in `api/src/app.ts`
- [ ] T009 [P] Configure environment variable handling (e.g., dotenv) in `api/`
- [ ] T010 [P] Setup basic navigation structure (stack navigator) in `mobile/app/navigation/AppNavigator.tsx`

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - User Authentication (Priority: P1) 🎯 MVP

**Goal**: Allow users to log in to the application.

**Independent Test**: A user can enter credentials on the login screen and access the main dashboard upon successful authentication.

### Implementation for User Story 1

- [ ] T011 [US1] Create User model in `api/prisma/schema.prisma` (if not already done in T006)
- [ ] T012 [US1] Create authentication endpoint (`/login`) in `api/src/routes/auth.ts`
- [ ] T013 [P] [US1] Create Login screen UI in `mobile/app/screens/LoginScreen.tsx`
- [ ] T014 [US1] Implement login logic in `mobile/app/screens/LoginScreen.tsx` to call the authentication API
- [ ] T015 [US1] Implement session management (store JWT) on the mobile client

**Checkpoint**: User Story 1 should be fully functional and testable independently.

---

## Phase 4: User Story 3 - Grade Inquiry (Priority: P1) 🎯 MVP

**Goal**: Allow students to view their grades.

**Independent Test**: An authenticated student can navigate to the "Boletim" screen and see their grades.

### Implementation for User Story 3

- [ ] T016 [US3] Create Grade and Course models in `api/prisma/schema.prisma` (if not already done in T006)
- [ ] T017 [US3] Create endpoint to fetch grades for a student in `api/src/routes/grades.ts`
- [ ] T018 [P] [US3] Create "Boletim" (Report Card) screen UI in `mobile/app/screens/BoletimScreen.tsx`
- [ ] T019 [US3] Implement logic to fetch and display grades in `mobile/app/screens/BoletimScreen.tsx`

**Checkpoint**: User Story 3 should be fully functional and testable independently.

---

## Phase 5: User Story 2 - Academic Information Registration (Priority: P2)

**Goal**: Allow admins to register academic information.

**Independent Test**: An authenticated admin can use the registration form to add new courses and grades.

### Implementation for User Story 2

- [ ] T020 [US2] Create endpoints for creating courses and grades in `api/src/routes/admin.ts` (protected for admin role)
- [ ] T021 [P] [US2] Create academic information registration form UI in `mobile/app/screens/Admin/RegistrationScreen.tsx`
- [ ] T022 [US2] Implement form submission logic to call the creation endpoints in `mobile/app/screens/Admin/RegistrationScreen.tsx`

**Checkpoint**: User Story 2 should be fully functional and testable independently.

---

## Phase 6: User Story 4 - Teacher Views Students (Priority: P2)

**Goal**: Allow teachers to see students enrolled in their courses.

**Independent Test**: An authenticated teacher can select a course and view a list of enrolled students.

### Implementation for User Story 4

- [ ] T023 [US4] Create Enrollment model in `api/prisma/schema.prisma` (if not already done in T006)
- [ ] T024 [US4] Create endpoint to fetch students for a course in `api/src/routes/teacher.ts` (protected for teacher role)
- [ ] T025 [P] [US4] Create Course list screen for teachers in `mobile/app/screens/Teacher/CoursesScreen.tsx`
- [ ] T026 [P] [US4] Create Student list screen UI in `mobile/app/screens/Teacher/StudentsScreen.tsx`
- [ ] T027 [US4] Implement logic to fetch and display students for a selected course.

**Checkpoint**: User Story 4 should be fully functional and testable independently.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T028 [P] Documentation updates in `docs/`
- [ ] T029 Code cleanup and refactoring across `api/` and `mobile/`
- [ ] T030 [P] Implement consistent visual feedback (loading indicators, toasts) across all screens.
- [ ] T031 [P] Review and enhance form validation and error handling.
- [ ] T032 Run `quickstart.md` validation to ensure setup instructions are correct.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup completion. Blocks all user stories.
- **User Stories (Phases 3-6)**: Depend on Foundational phase completion.
- **Polish (Phase 7)**: Depends on all desired user stories being complete.

### User Story Dependencies

- **US1 (P1)** & **US3 (P1)** can start in parallel after the Foundational phase.
- **US2 (P2)** & **US4 (P2)** can start after the Foundational phase.

### Within Each User Story

- API endpoints should be created before the mobile UI that consumes them.
- Models (Prisma schema) must exist before services/routes that use them.

### Parallel Opportunities

- [P] tasks can be executed in parallel.
- API and Mobile development for a given user story can happen in parallel if contracts are defined.
- Different user stories can be worked on by different developers after the Foundational phase is complete.

---

## Implementation Strategy

### MVP First (P1 User Stories)

1.  Complete Phase 1: Setup
2.  Complete Phase 2: Foundational
3.  Complete Phase 3: User Story 1 (Authentication)
4.  Complete Phase 4: User Story 3 (Grade Inquiry)
5.  **STOP and VALIDATE**: Test the complete MVP flow for students.

### Incremental Delivery

1.  Deliver MVP (P1 stories).
2.  Add User Story 2 (Admin Registration) -> Test -> Deploy/Demo.
3.  Add User Story 4 (Teacher Views) -> Test -> Deploy/Demo.
4.  Complete Polish phase.
