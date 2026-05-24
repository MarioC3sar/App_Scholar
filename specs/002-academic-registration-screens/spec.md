# Feature Specification: Academic Registration Screens

**Feature Branch**: `002-academic-registration-screens`

**Created**: 2026-05-23

**Status**: Draft

**Input**: User description: "Campos obrigatórios: • login ou email • senha Elementos obrigatórios: • botão de login • mensagem de erro caso campos estejam vazios o usuário deve ser redirecionado para a tela principal. 2. Tela Inicial (Dashboard) Esta tela deve apresentar opções de navegação para: • cadastro de alunos • cadastro de professores • cadastro de disciplinas • consulta de boletim Pode ser implementada utilizando: • botões • cards • menu inferior ou lateral 3. Tela de Cadastro de Alunos Campos mínimos: • Nome • Matrícula • Curso • Email • Telefone • CEP • Endereço • Cidade • Estado 4. Tela de Cadastro de Professores Campos obrigatórios: • Nome • Titulação • Área de atuação • Tempo de docência • Email 5. Tela de Cadastro de Disciplinas Campos obrigatórios: • Nome da disciplina • Carga horária • Professor responsável • Curso • Semestre 6. Tela de Visualização de Boletim Deverá apresentar informações organizadas como: • disciplina • nota 1 • nota 2 • média • situação"

## Manual Testing *(mandatory)*

### User Story 1 - User Login (Priority: P1)
**Given** a user is on the login screen, **When** they enter their valid credentials (login/email and password) and tap the login button, **Then** they are redirected to the main dashboard.

**Acceptance Scenarios**:
1.  **Given** a user provides a valid login/email and password, **When** they tap the "Login" button, **Then** the system authenticates the user and displays the main dashboard.
2.  **Given** a user leaves the login/email or password field empty, **When** they tap the "Login" button, **Then** an error message is displayed.
3.  **Given** a user provides invalid credentials, **When** they tap the "Login" button, **Then** an error message is displayed.

### User Story 2 - Main Dashboard Navigation (Priority: P1)
**Given** an authenticated user is on the main dashboard, **When** they view the screen, **Then** they see navigation options for student registration, teacher registration, subject registration, and grade inquiry.

**Acceptance Scenarios**:
1.  **Given** a user is on the dashboard, **When** they tap the "Cadastro de Alunos" option, **Then** they are navigated to the Student Registration screen.
2.  **Given** a user is on the dashboard, **When** they tap the "Cadastro de Professores" option, **Then** they are navigated to the Teacher Registration screen.
3.  **Given** a user is on the dashboard, **When** they tap the "Cadastro de Disciplinas" option, **Then** they are navigated to the Subject Registration screen.
4.  **Given** a user is on the dashboard, **When** they tap the "Consulta de Boletim" option, **Then** they are navigated to the Grade Visualization screen.

### User Story 3 - Student Registration (Priority: P2)
**Given** an authenticated user is on the Student Registration screen, **When** they fill out the form with valid information and submit, **Then** a new student is created in the system.

**Acceptance Scenarios**:
1.  **Given** a user fills all required fields for a new student, **When** they submit the form, **Then** the student is saved and a success message is shown.
2.  **Given** a user attempts to submit the form with missing required fields, **Then** validation messages are shown for the empty fields.

### User Story 4 - Teacher Registration (Priority: P2)
**Given** an authenticated user is on the Teacher Registration screen, **When** they fill out the form with valid information and submit, **Then** a new teacher is created in the system.

**Acceptance Scenarios**:
1.  **Given** a user fills all required fields for a new teacher, **When** they submit the form, **Then** the teacher is saved and a success message is shown.
2.  **Given** a user attempts to submit the form with missing required fields, **Then** validation messages are shown for the empty fields.

### User Story 5 - Subject Registration (Priority: P2)
**Given** an authenticated user is on the Subject Registration screen, **When** they fill out the form with valid information and submit, **Then** a new subject is created in the system.

**Acceptance Scenarios**:
1.  **Given** a user fills all required fields for a new subject, **When** they submit the form, **Then** the subject is saved and a success message is shown.
2.  **Given** a user attempts to submit the form with missing required fields, **Then** validation messages are shown for the empty fields.

### User Story 6 - Grade Visualization (Priority: P1)
**Given** an authenticated user is on the Grade Visualization screen, **When** they view the screen, **Then** they see a structured view of grades including subject, grades, average, and status.

**Acceptance Scenarios**:
1.  **Given** a user navigates to the grade visualization screen, **Then** a list of subjects with their corresponding grades (note 1, note 2), average, and situation (e.g., "Approved", "Failed") is displayed.

## Requirements *(mandatory)*

### Functional Requirements
- **FR-001**: The system MUST provide a login screen with fields for login/email and password.
- **FR-002**: The system MUST validate that login fields are not empty.
- **FR-003**: The system MUST redirect the user to the main dashboard upon successful login.
- **FR-004**: The dashboard MUST provide navigation to student, teacher, and subject registration, and grade inquiry.
- **FR-005**: The system MUST provide a form for student registration with fields for Name, Registration ID, Course, Email, Phone, CEP, Address, City, and State.
- **FR-006**: The system MUST provide a form for teacher registration with fields for Name, Title, Area of Expertise, Teaching Time, and Email.
- **FR-007**: The system MUST provide a form for subject registration with fields for Subject Name, Workload, Responsible Teacher, Course, and Semester.
- **FR-008**: The system MUST display a grade report with columns for Subject, Grade 1, Grade 2, Average, and Situation.

### Key Entities
- **Student**: Name, Registration ID, Course, Email, Phone, CEP, Address, City, State.
- **Teacher**: Name, Title, Area of Expertise, Teaching Time, Email.
- **Subject**: Subject Name, Workload, Responsible Teacher, Course, Semester.
- **Boletim (Report Card)**: A view combining Subject and Grades (Grade 1, Grade 2, Average, Situation).

## Success Criteria *(mandatory)*

### Measurable Outcomes
- **SC-001**: Users can complete any registration form (Student, Teacher, Subject) in under 90 seconds.
- **SC-002**: The grade visualization screen loads and displays data within 2 seconds.
- **SC-003**: 100% of mandatory fields across all forms have client-side validation.
- **SC-004**: User task completion rate for all registration flows is at or above 95%.

## Assumptions
- The user is already authenticated when accessing the registration and visualization screens, except for the login screen itself.
- The backend services to support these operations are or will be available.
- The navigation mechanism (buttons, cards, or menu) for the dashboard will be decided during the design phase.
