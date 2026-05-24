# Data Model: Academic Registration Screens

**Purpose**: To define the data structures required for the registration and visualization screens.
**Created**: 2026-05-23
**Feature**: [spec.md](spec.md)

## Entities

### User
*   **Description**: Represents a user logging into the system.
*   **Fields**:
    *   `login`: String (or `email`)
    *   `password`: String

### Student
*   **Description**: Represents a student to be registered.
*   **Fields**:
    *   `id`: UUID (Primary Key)
    *   `name`: String
    *   `matricula`: String (Registration ID)
    *   `curso`: String
    *   `email`: String
    *   `telefone`: String
    *   `cep`: String
    *   `logradouro`: String
    *   `numero`: Number
    *   `Bairro`: String
    *   `cidade`: String
    *   `estado`: String

### Teacher
*   **Description**: Represents a teacher to be registered.
*   **Fields**:
    *   `id`: UUID (Primary Key)
    *   `name`: String
    *   `titulacao`: String (Title)
    *   `area_atuacao`: String (Area of Expertise)
    *   `tempo_docencia`: String (Teaching Time)
    *   `email`: String

### Subject
*   **Description**: Represents a subject to be registered.
*   **Fields**:
    *   `id`: UUID (Primary Key)
    *   `nome_disciplina`: String (Subject Name)
    *   `carga_horaria`: String (Workload)
    *   `professor_responsavel`: String (Responsible Teacher)
    *   `curso`: String
    *   `semestre`: String

### Boletim (Report Card)
*   **Description**: A view model for displaying grade information.
*   **Fields**:
    *   `disciplina`: String
    *   `nota1`: Float
    *   `nota2`: Float
    *   `media`: Float
    *   `situacao`: String
