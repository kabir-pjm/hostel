# How to Run the MERN Hostel Website

This guide provides step-by-step instructions to set up and run the "MERN Hostel" project on a local machine.

## Prerequisites

Before starting, ensure you have the following software installed:

1.  **Node.js**: [Download and install](https://nodejs.org/) (Version 16 or higher recommended).
2.  **MongoDB**: [Download and install MongoDB Community Server](https://www.mongodb.com/try/download/community).
    *   Ensure MongoDB is running locally (default port: `27017`).

## 1. Clone the Repository

Open a terminal (Command Prompt, PowerShell, or Git Bash) and run:

```bash
git clone https://github.com/kabir-pjm/mern-hostel-aaru.git
cd mern-hostel-aaru
```

*Note: If you already have the source code, just navigate to the root directory `mern-hostel-aaru` (or `vitspect-mern` if that's the inner folder structure).*

## 2. Backend Setup

The backend handles the database and API logic.

1.  Navigate to the backend directory:
    ```bash
    cd vitspect-mern/backend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Create a new file named `.env` in the `backend` folder and add the following content:
    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/vitspect
    JWT_SECRET=mysecretkey123
    ```
    *   You can change `mysecretkey123` to any secure string.
    *   If your MongoDB runs on a different URI, update `MONGO_URI`.

4.  Start the backend server:
    ```bash
    npm run dev
    ```
    You should see a message like: `Server running on port 5000` and `MongoDB Connected`.

## 3. Frontend Setup

The frontend is the user interface of the website.

1.  Open a **new** terminal window (keep the backend running in the first one).

2.  Navigate to the frontend directory:
    ```bash
    cd mern-hostel-aaru/vitspect-mern/frontend
    ```
    *(Adjust the path if you are already inside the root folder)*

3.  Install dependencies:
    ```bash
    npm install
    ```

4.  Start the frontend application:
    ```bash
    npm run dev
    ```

5.  Open your browser and visit the URL shown in the terminal (usually `http://localhost:5173`).

## Summary of Commands

**Terminal 1 (Backend):**
```bash
cd vitspect-mern/backend
npm install
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd vitspect-mern/frontend
npm install
npm run dev
```
