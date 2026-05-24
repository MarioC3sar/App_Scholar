# Data Model: Academic Management App

**Purpose**: To define the data structures for the application.
**Created**: 2026-05-23
**Feature**: [spec.md](spec.md)

## Entities

### User
*   **Description**: Represents a person interacting with the system.
*   **Fields**:
    *   `id`: UUID (Primary Key)
    *   `name`: String
    *   `email`: String (Unique)
    *   `password`: String (Hashed)
    *   `role`: Enum (`STUDENT`, `TEACHER`, `ADMIN`)
*   **Relationships**:
    *   A `STUDENT` can have many `Grades`.
    *   A `TEACHER` can be associated with many `Courses`.

### Course
*   **Description**: Represents a subject offered by the institution.
*   **Fields**:
    *   `id`: UUID (Primary Key)
    *   `name`: String
    *   `description`: Text
*   **Relationships**:
    *   A `Course` can have many `Students` (through `Enrollment`).
    *   A `Course` can have one `Teacher`.

### Grade
*   **Description**: Represents a student's academic performance in a course.
*   **Fields**:
    *   `id`: UUID (Primary Key)
    *   `student_id`: UUID (Foreign Key to `User`)
    *   `course_id`: UUID (Foreign Key to `Course`)
    *   `grade`: Float
*   **Relationships**:
    *   Belongs to one `Student` (`User`).
    *   Belongs to one `Course`.

### Enrollment
*   **Description**: A join table to represent the many-to-many relationship between `Users` (students) and `Courses`.
*   **Fields**:
    *   `id`: UUID (Primary Key)
    *   `student_id`: UUID (Foreign Key to `User`)
    *   `course_id`: UUID (Foreign Key to `Course`)
*   **Relationships**:
    *   Connects a `Student` to a `Course`.
