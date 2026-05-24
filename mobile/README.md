# Academic Registration Mobile App

This is the frontend mobile application for the Academic Registration system. It's built with React Native and Expo.

## Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo CLI
- A running instance of the [Academic Registration API](<../api/README.md>)

## Setup

1.  **Navigate to the mobile directory:**
    ```bash
    cd app_scholar/mobile
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```
    or
    ```bash
    yarn install
    ```

## Running the App

1.  **Ensure the API is running.** The mobile app connects to `http://localhost:3000` by default. If your machine's IP is different, you might need to adjust the `API_URL` constant in the screen files (e.g., `LoginScreen.tsx`). For Android emulators, the local machine is typically accessible at `http://10.0.2.2:3000`.

2.  **Start the Expo development server:**
    ```bash
    npm start
    ```
    or
    ```bash
    expo start
    ```

3.  **Run on a device or emulator:**
    - Scan the QR code with the Expo Go app on your physical device.
    - Or, press `a` to run on an Android emulator, or `i` to run on an iOS simulator.

## Features

- User Login
- Dashboard with navigation to registration screens.
- Student Registration
- Teacher Registration
- Subject Registration
- Grade Visualization for Students
