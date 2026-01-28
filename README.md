# VITSPECT - Hostel Inspection & Issue Management System

## Project Overview
VITSPECT is a comprehensive web-based system designed to streamline hostel inspections and issue reporting. It facilitates seamless communication between Students, Inspectors, and Service Providers, with an Admin dashboard for analytics.

## Features
- **Student Module**: Report issues with images, view complaint history.
- **Inspection Module**: Dynamic checklists for Room, Washroom, Mess, Gym, Lift, Pool.
- **Service Module**: View assigned issues, resolution tracking (time, remarks).
- **Admin Module**: Real-time analytics with Chart.js.
- **Authentication**: Role-based login (Student, Inspector, Service, Admin).

## Prerequisites
- **Web Browser**: Modern browser (Chrome, Edge, Firefox).
- **Internet Connection**: Required for Firebase services.
- **IDEs**: VS Code (optional for editing).

## Setup & Running locally

1. **Firebase Configuration**
   - Go to [Firebase Console](https://console.firebase.google.com/).
   - Create a new project.
   - Enable **Authentication** (Email/Password).
   - Enable **Realtime Database** (Start in Test mode or define rules).
   - Enable **Storage** (Start in Test mode).
   - Go to Project Settings -> General -> Your apps -> Web App.
   - Copy the configuration object.
   - Open `firebase.js` in the project root and replace the placeholder config with yours.

   ```javascript
   const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       // ... other keys
   };
   ```

2. **Open the Project**
   - Simply open `index.html` in your browser.
   - For better experience, use a local server (e.g., Live Server in VS Code or `npx serve .`).

## Deployment Instructions

1. **Firebase Hosting (Recommended)**
   - Install Firebase tools: `npm install -g firebase-tools`
   - Login: `firebase login`
   - Initialize: `firebase init`
     - Select **Hosting**.
     - Public directory: `.` (current directory, or move files to `public` folder if preferred).
     - Configure as single-page app? **No** (we have multiple html files).
   - Deploy: `firebase deploy`

2. **Other Static Hosting**
   - You can upload this folder to GitHub Pages, Netlify, or Vercel.
   - Ensure the directory structure is preserved.

## Folder Structure
```
project/
├── index.html              # Landing Page
├── firebase.js             # Firebase Config
├── assets/
│   ├── styles/             # CSS Files
│   └── images/             # Images (Logo)
├── auth/
│   ├── login.html          # Login Page
│   └── signup.html         # Signup Page
├── student/
│   └── student.html        # Student Dashboard
├── inspection/
│   ├── home.html           # Inspector Dashboard
│   └── forms/              # Inspection Checklists
├── service/
│   └── service-dashboard.html # Service Provider Dashboard
└── admin/
    └── analysis.html       # Admin Analytics
```

## Usage Guide
1. **Signup**:
   - Create accounts for different roles.
   - For Service Provider, select the specific trade (Electrical, Plumbing, etc.).
2. **Student Flow**:
   - Login -> Report Issue -> Upload Image -> Submit.
   - Check "My Complaints" for status updates.
3. **Inspector Flow**:
   - Login -> Select Area (e.g., Room) -> Fill Checklist -> Submit.
4. **Service Provider Flow**:
   - Login -> View Assigned Issues -> Click Resolve -> Enter Time/Remarks -> Submit.
5. **Admin Flow**:
   - Login -> View Charts/Stats.