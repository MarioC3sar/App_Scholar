# Academic Registration API

This is the backend API for the Academic Registration application. It's built with Node.js, Express, and Prisma.

## Prerequisites

- Node.js (v18 or later)
- npm
- Docker and Docker Compose
- A running PostgreSQL instance

## Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd app_scholar/api
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the `api` directory and add the database connection string:
    ```env
    DATABASE_URL="postgresql://postgres:admin@localhost:5432/academic_db?schema=public"
    ```
    *Adjust the connection string if your PostgreSQL configuration is different.*

4.  **Run database migrations:**
    This will create the database schema based on the Prisma model.
    ```bash
    npx prisma migrate dev --name init
    ```

## Running the API

To start the development server, run:

```bash
npm run dev
```

The API will be available at `http://localhost:3000`.

## Endpoints

- `POST /auth/login`: User authentication.
- `POST /students`: Register a new student.
- `POST /teachers`: Register a new teacher.
- `POST /subjects`: Register a new subject.
- `GET /grades/student/:studentId`: Get grades for a specific student.
- `GET /health`: Health check endpoint.
