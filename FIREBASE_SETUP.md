# Firebase Database Rules Setup - FIX PERMISSION DENIED ERROR

## ⚠️ CURRENT ERROR
**"Permission denied - check Firebase database rules"**

This happens because Firebase Realtime Database security rules are blocking writes.

## ✅ QUICK FIX (Do This Now!)

### Step 1: Open Firebase Console
**Direct Link:** https://console.firebase.google.com/project/vitspect/database/vitspect-default-rtdb/rules

OR manually:
1. Go to https://console.firebase.google.com/
2. Select project: **vitspect**
3. Click **Realtime Database** in left menu
4. Click **Rules** tab

### Step 2: Replace ALL the rules with this:

```json
{
  "rules": {
    "complaints": {
      ".read": true,
      ".write": true
    },
    "serviceRequests": {
      ".read": true,
      ".write": true
    }
  }
}
```

### Step 3: Publish
1. Click the **Publish** button (top right)
2. Wait for "Rules published successfully" message

### Step 4: Test
1. Refresh your browser (Ctrl+F5 or Cmd+Shift+R)
2. Try submitting a complaint again
3. It should work now! ✅

---

## 📝 What These Rules Do

- **`.read: true`** - Allows anyone to read data
- **`.write: true`** - Allows anyone to write data

⚠️ **Security Note**: These rules allow public access. Fine for development/testing, but for production you should implement authentication.

## 🔒 Production-Ready Rules (Optional)

For better security later, you can use these rules with validation:

```json
{
  "rules": {
    "complaints": {
      ".read": true,
      ".write": true,
      "$complaintId": {
        ".validate": "newData.hasChildren(['type', 'location', 'description', 'status', 'timestamp'])",
        "type": {
          ".validate": "newData.isString() && newData.val().matches(/^(electrical|plumbing|carpentry|maintenance|equipment|mechanical)$/)"
        },
        "status": {
          ".validate": "newData.isString() && newData.val().matches(/^(pending|resolved)$/)"
        }
      }
    },
    "serviceRequests": {
      ".read": true,
      ".write": true
    }
  }
}
```

## 🐛 Still Having Issues?

1. Check browser console (F12) for specific error messages
2. Verify you're logged into Firebase Console with the correct account
3. Make sure you clicked "Publish" after updating rules
4. Wait 10-30 seconds after publishing for rules to propagate
5. Hard refresh browser (Ctrl+F5)
