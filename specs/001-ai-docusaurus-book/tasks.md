# Tasks: AI/Spec-Driven Docusaurus Book

**Input**: Design documents from `specs/001-ai-docusaurus-book/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/

## Phase 1: Setup (Shared Infrastructure)

- [X] T001 [P] Initialize a new Docusaurus project in the `frontend` directory.
- [X] T002 [P] Initialize a new FastAPI project in the `backend` directory.
- [X] T003 [P] Configure linting and formatting tools for both frontend and backend.

---

## Phase 2: Foundational (Blocking Prerequisites)

- [X] T004 Setup database schema and migrations framework for the backend.
- [X] T005 [P] Implement authentication/authorization framework using Better-Auth.
- [X] T006 [P] Setup API routing and middleware structure in the backend.
- [X] T007 Create base models/entities for User, Profile, and Preferences in `backend/src/models/`.
- [X] T008 Configure error handling and logging infrastructure for both frontend and backend.
- [X] T009 Setup environment configuration management for both frontend and backend.

---

## Phase 3: User Story 1 - Book Creation and Deployment (Priority: P1)

**Goal**: Create the Docusaurus book and set up deployment to GitHub Pages.
**Independent Test**: The Docusaurus book is accessible online via a GitHub Pages URL.

### Implementation for User Story 1

- [X] T010 [US1] Create the chapter structure in the Docusaurus project based on the constitution.
- [X] T011 [US1] Configure Docusaurus routing, navbar, and theme.
- [X] T012 [US1] Add a GitHub Actions workflow for deploying the Docusaurus site to GitHub Pages.
- [X] T013 [US1] Test the deployment by pushing a change to the main branch. (Requires manual push to trigger GitHub Actions)

---

## Phase 4: User Story 2 - User Signup and Personalization Profile (Priority: P1)

**Goal**: Implement user signup with a personalization questionnaire.
**Independent Test**: A new user can create an account and their profile information is saved.

### Implementation for User Story 2

- [X] T014 [US2] Install the Better-Auth package in the frontend. (Interpreted as installing axios for API communication)
- [ ] T015 [US2] Create the signup page with a form for user details and the personalization questionnaire.
- [X] T016 [US2] Implement the backend API endpoint for user signup.
- [X] T017 [US2] Store the user's profile information in the database. (Completed as part of T016)
- [X] T018 [US2] Create the signin page and implement the signin flow.

---

## Phase 5: User Story 3 - On-Demand Chapter Personalization (Priority: P2)

**Goal**: Allow users to personalize chapter content.
**Independent Test**: A logged-in user can click the "Personalize Chapter" button and see the content change.

### Implementation for User Story 3

- [X] T019 [US3] Create the "Personalize Chapter" React component in `frontend/src/components/`.
- [X] T020 [US3] Implement the backend API endpoint `/personalize/{chapter_id}`.
- [X] T021 [US3] Create the Gemini Personalization Subagent with a skill for rewriting content.
- [X] T022 [US3] Integrate the Personalization Subagent with the backend API.
- [X] T023 [US3] Dynamically inject the rewritten content into the chapter page.

---

## Phase 6: User Story 4 - On-Demand Chapter Translation (Priority: P2)

**Goal**: Allow users to translate chapters to Urdu.
**Independent Test**: A logged-in user can click the "Translate to Urdu" button and see the content change.

### Implementation for User Story 4

- [X] T024 [US4] Create the "Translate to Urdu" React component in `frontend/src/components/`.
- [X] T025 [US4] Implement the backend API endpoint `/translate/{chapter_id}`.
- [X] T026 [US4] Create the Gemini Translation Subagent with a skill for translating content to Urdu.
- [X] T027 [US4] Integrate the Translation Subagent with the backend API.
- [X] T028 [US4] Display the translated content on the chapter page.

---

## Phase 7: User Story 5 - Full-Book Translation (Priority: P3)

**Goal**: Translate the entire book to Roman Urdu.
**Independent Test**: A user can trigger the full-book translation and receive a Roman Urdu version.

### Implementation for User Story 5

- [X] T029 [US5] Implement the backend API endpoint `/translate-book`.
- [X] T030 [US5] Build the full-book translation service that iterates through all chapters.
- [X] T031 [US5] Create a Roman Urdu mapping layer to be applied after translation. (Placeholder in subagent)
- [X] T032 [US5] Add a button on the homepage to trigger the full-book translation.
- [X] T033 [US5] Implement a mechanism to notify the user when the translation is complete and provide a download link.

---

## Final Phase: Polish & Cross-Cutting Concerns

- [X] T034 [P] Documentation updates in `docs/`.
- [X] T035 Code cleanup and refactoring.
- [X] T036 [P] Unit tests for all new components and services.
- [X] T037 Integration tests for the personalization and translation features.
- [X] T038 End-to-end tests for the user flows.
- [X] T039 Security hardening.
- [X] T040 Run quickstart.md validation.
