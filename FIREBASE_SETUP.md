# Firebase Setup Guide for Infobloom App

## Step-by-Step Firebase Configuration

### 1. Create Firebase Project

1. Visit [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: "Infobloom"
4. Choose to enable Google Analytics (optional)
5. Click "Create project"
6. Wait for project to be created

### 2. Get Firebase Configuration

1. In Firebase Console, click the gear icon → Project Settings
2. Scroll down to "Your apps" section
3. Click on Web app (if not created, click "+ Add app" and select Web)
4. Copy your configuration

Your config should look like:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "Infobloom-xxxxx.firebaseapp.com",
  projectId: "Infobloom-xxxxx",
  storageBucket: "Infobloom-xxxxx.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefghijklmnop"
};
```

### 3. Add these values to `.env` file

```
REACT_APP_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
REACT_APP_FIREBASE_AUTH_DOMAIN=Infobloom-xxxxx.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=Infobloom-xxxxx
REACT_APP_FIREBASE_STORAGE_BUCKET=Infobloom-xxxxx.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789012
REACT_APP_FIREBASE_APP_ID=1:123456789012:web:abcdefghijklmnop
```

### 4. Enable Authentication

1. In Firebase Console → Authentication
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Click on "Email/Password"
5. Enable it and click "Save"

### 5. Create Test User (Demo Account)

1. Go to Authentication → Users
2. Click "Add user"
3. Email: `demo@test.com`
4. Password: `test123`
5. Click "Add user"

### 6. Set Up Firestore Database

1. Go to Firestore Database
2. Click "Create database"
3. Select "Start in test mode"
4. Choose region (nearest to you)
5. Click "Create"

### 7. Create Collections

The collections will be auto-created when you add data. Here's the structure:

#### Collection: `users`
```javascript
{
  uid: "user_id",
  displayName: "User Name",
  email: "user@email.com",
  photoURL: "https://...",
  bio: "User bio",
  followers: 120,
  following: 80,
  createdAt: timestamp
}
```

#### Collection: `posts`
```javascript
{
  id: "post_id",
  uid: "user_id",
  author: "John Doe",
  content: "Post content",
  image: "https://...",
  likes: 142,
  comments: 18,
  timestamp: timestamp,
  likedBy: ["uid1", "uid2", ...]
}
```

#### Collection: `comments`
```javascript
{
  postId: "post_id",
  uid: "user_id",
  author: "John Doe",
  content: "Comment text",
  timestamp: timestamp
}
```

### 8. Set Up Cloud Storage

1. Go to Storage
2. Click "Get started"
3. Choose test rule (for development)
4. Select a location
5. Click "Done"

This allows you to upload profile pictures and post images.

### 9. Update Firestore Security Rules

Go to Firestore → Rules and update to:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read for authenticated users
    match /{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
                     request.auth.uid == resource.data.uid;
    }
    
    // Allow users to create their own documents
    match /users/{uid} {
      allow read: if request.auth != null;
      allow create: if request.auth.uid == uid;
      allow update: if request.auth.uid == uid;
    }
    
    // Allow posts to be created by logged-in users
    match /posts/{postId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth.uid == resource.data.uid;
    }
  }
}
```

### 10. Update Storage Security Rules

Go to Storage → Rules and update to:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null &&
                      request.resource.size < 5 * 1024 * 1024; // 5MB max
    }
  }
}
```

## Verify Your Setup

1. After all configuration, restart your React app:
   ```bash
   npm start
   ```

2. Go to http://localhost:3000

3. Try signing up with:
   - Email: `test@example.com`
   - Password: `password123`

4. Or login with demo account:
   - Email: `demo@test.com`
   - Password: `test123`

5. Check Firebase Console to see new users being created

## Troubleshooting

### "Firebase app not initialized"
- Check your `.env` file has correct values
- Restart the React development server
- Clear browser cache

### "Authentication disabled"
- Go to Firebase Console → Authentication
- Enable Email/Password provider

### "Permission denied" errors
- Update your Firestore Security Rules (see Step 9)
- Make sure you're logged in

### Images not uploading
- Check Storage Rules are correct (see Step 10)
- Ensure image is under 5MB

## Testing

### Test Login Flow
1. Create a new account with an email
2. Check Firebase Console → Authentication to see new user
3. Login with that account
4. You should see the home page

### Test Post Creation
1. Create placeholder posts in your code
2. Verify they appear on the feed
3. Like/comment functionality should work

### Test Image Upload
1. Try uploading profile picture
2. Check Firebase Console → Storage
3. Verify images appear

## Next Steps

1. ✅ Setup complete! Your app is ready
2. Test all features
3. Create more test users
4. Build additional features
5. Deploy to Firebase Hosting

## Deployment to Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase hosting
firebase init hosting

# Build your app
npm run build

# Deploy
firebase deploy
```

## Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Firebase Integration](https://firebase.google.com/docs/web/learn-more)
- [Firestore Best Practices](https://firebase.google.com/docs/firestore/best-practices)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)

---

**Setup Help**: If you encounter issues, check the official [Firebase Support](https://firebase.google.com/support) or the [React Firebase Community](https://github.com/firebase/firebase-js-sdk).
