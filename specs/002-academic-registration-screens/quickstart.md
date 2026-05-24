# Quickstart: Academic Registration Screens

**Purpose**: To provide a guide for setting up and running the project.
**Created**: 2026-05-23

## Prerequisites
*   Node.js (latest LTS)
*   Yarn or npm
*   PostgreSQL
*   Expo Go app on your mobile device

## Setup

### API (Backend)
1.  Navigate to the `api` directory: `cd api`
2.  Install dependencies: `npm install`
3.  Set up your `.env` file with the PostgreSQL connection string: `DATABASE_URL="postgresql://user:password@localhost:5432/yourdb"`
4.  Run database migrations: `npx prisma migrate dev`
5.  Start the development server: `npm run dev`

### Mobile (Frontend)
1.  Navigate to the `mobile` directory: `cd mobile`
2.  Install dependencies: `npm install`
3.  Start the Expo development server: `npm start`
4.  Scan the QR code with the Expo Go app on your phone to launch the app.

## Running the App
*   The API server will be available at `http://localhost:3000`.
*   The mobile app will run in the Expo Go client, connected to the development server.
