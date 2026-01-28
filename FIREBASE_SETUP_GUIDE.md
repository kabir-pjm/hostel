# 🔥 Firebase Setup Guide (Step-by-Step)

Since you are starting from scratch, follow these exact steps to get your **API Keys** and set up the backend.

---

## 🟢 Step 1: Create a Firebase Project
1. Open [Firebase Console](https://console.firebase.google.com/).
2. Log in with your **Google Account**.
3. Click **"Create a project"** (or "Add project").
4. Enter a name (e.g., **VITSPECT**).
5. Disable "Google Analytics" (not needed for now) and click **Create Project**.
6. Wait for it to finish and click **Continue**.

---

## 🟢 Step 2: Enable Authentication (For Login/Signup)
1. On the left sidebar, go to **Build** -> **Authentication**.
2. Click **Get Started**.
3. Under "Sign-in method", click **Email/Password**.
4. Turn on the **Enable** switch.
5. Click **Save**.

---

## 🟢 Step 3: Enable Realtime Database (For Data)
1. On the left sidebar, go to **Build** -> **Realtime Database**.
2. Click **Create Database**.
3. Select a location (e.g., United States) and click **Next**.
4. Choose **"Start in Test Mode"**.
   - *Note: This allows anyone to read/write for 30 days. It's easiest for development.*
5. Click **Enable**.

---

## 🟢 Step 4: Enable Storage (For Image Uploads)
1. On the left sidebar, go to **Build** -> **Storage**.
2. Click **Get Started**.
3. Choose **"Start in Test Mode"** and click **Next**.
4. Click **Done**.

---

## 🟢 Step 5: Get Your API Keys
1. Click the **Gear Icon ⚙️** (next to "Project Overview" at the top left) -> Select **Project Settings**.
2. Scroll down to the **"Your apps"** section.
3. Click the **Web icon (`</>`)**.
4. Enter a nickname (e.g., "VITSPECT Web") and click **Register app**.
5. You will see a code block with `const firebaseConfig = { ... }`.
6. **COPY** specifically the part inside the curly braces `{ ... }`. It looks like this:

```javascript
// COPY THESE VALUES from your console
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "vitspect-....firebaseapp.com",
  databaseURL: "https://vitspect-....firebaseio.com",
  projectId: "vitspect-...",
  storageBucket: "vitspect-....appspot.com",
  messagingSenderId: "12345...",
  appId: "1:12345..."
};
```

---

## 🟢 Step 6: Connect to Your Code
1. Open the file `firebase.js` in your project folder.
2. Find the placeholder `firebaseConfig` section.
3. **Paste** your copied keys there, replacing the placeholder values.
4. **Save** the file.

✅ **Done! Now refreshing your `index.html` page should work perfectly.**
