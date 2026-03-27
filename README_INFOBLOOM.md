# Infobloom - Social Media Web Application

A beautiful, responsive social media application built with React, Bootstrap, and Firebase. Features include user authentication, a Facebook-like home feed, user profiles, and real-time messaging.

## Features

✨ **Modern UI/UX**
- Clean, intuitive interface inspired by Facebook
- Fully responsive design (mobile, tablet, desktop)
- Beautiful gradient backgrounds and animations
- Smooth transitions and interactive elements

🔐 **Authentication**
- Firebase email/password authentication
- User signup and login
- Secure session management
- Password reset functionality

📱 **Social Features**
- Create and share posts with images
- Like and comment on posts
- View user profiles
- Friend suggestions
- Online status indicators
- User messaging system

🎨 **Design**
- Bootstrap 5 integration
- Custom CSS styling
- Color scheme: Purple gradient (#667eea to #764ba2)
- Responsive grid layout
- Advanced UI components

## Tech Stack

- **Frontend**: React 18
- **UI Framework**: Bootstrap 5 & React-Bootstrap
- **Backend**: Firebase (Authentication, Firestore, Storage)
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3 with custom designs

## Prerequisites

Before you begin, ensure you have:
- Node.js (v14 or higher)
- npm or yarn
- A Firebase project (free tier is fine)

## Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd Infobloom
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore database
5. Set up Storage for images
6. Get your Firebase configuration

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add your Firebase credentials:

```env
REACT_APP_FIREBASE_API_KEY=your_api_key_here
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
REACT_APP_FIREBASE_PROJECT_ID=your_project_id_here
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
REACT_APP_FIREBASE_APP_ID=your_app_id_here
```

### 5. Run the Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

##  Project Structure

```
src/
├── pages/
│   ├── Login.js
│   ├── Signup.js
│   └── Home.js
├── components/
│   ├── Navigation.js
│   ├── Sidebar.js
│   ├── RightSidebar.js
│   └── Feed.js
├── contexts/
│   └── AuthContext.js
├── styles/
│   ├── Auth.css
│   ├── Navigation.css
│   ├── Sidebar.css
│   ├── RightSidebar.css
│   ├── Feed.css
│   └── Home.css
├── firebaseConfig.js
├── App.js
└── index.js
```

## Available Scripts

### `npm start`
Runs the app in development mode
Open [http://localhost:3000](http://localhost:3000) to view it in browser

### `npm test`
Launches the test runner

### `npm build`
Builds the app for production

### `npm eject`
**Note: this is a one-way operation!**

## Usage

### Sign Up
1. Click on "Create New Account"
2. Enter your name, email, and password
3. Click "Sign Up"

### Log In
1. Enter your email and password
2. Click "Log In"
3. Demo credentials: `demo@test.com` / `test123` (set these up in Firebase)

### Home Page
- View posts from other users
- Create new posts
- Like, comment, and share posts
- Check friend suggestions
- See online friends
- Access user profile

## Customization

### Change Colors
Edit the color values in CSS files:
- Primary Color: `#1877f2` (Facebook Blue)
- Gradient: `#667eea` to `#764ba2` (Purple)
- Background: `#f0f2f5` (Light Gray)

### Add More Features
1. **Real-time Messaging**: Add Firestore listeners
2. **Image Upload**: Use Firebase Storage
3. **Notifications**: Implement Firebase Cloud Messaging
4. **Dark Mode**: Add CSS variables and theme switcher
5. **Search**: Integrate Firestore search

## Firebase Setup Guide

### Enable Email/Password Authentication
1. Go to Firebase Console → Authentication
2. Click "Sign-in method"
3. Enable "Email/Password"

### Create Firestore Database
1. Go to Firestore Database
2. Create database in test mode
3. Create collections:
   - `users` - Store user profiles
   - `posts` - Store user posts
   - `comments` - Store comments
   - `messages` - Store messages

### Set Up Storage
1. Go to Storage
2. Create bucket
3. Update security rules

```javascript
// Example security rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Performance Tips

- Lazy load components using React.lazy()
- Optimize images before upload
- Use Firestore indexes for large queries
- Implement pagination for feeds
- Cache user data in localStorage

## Security Best Practices

- Never commit `.env` file
- Use Firebase security rules
- Validate data on both client and server
- Use HTTPS only
- Implement rate limiting
- Keep dependencies updated

## Troubleshooting

### Firebase not connecting
- Check your `.env` file configuration
- Verify Firebase project is active
- Check Network tab in DevTools

### Authentication failing
- Ensure Email/Password is enabled in Firebase
- Check user exists in Firebase Console
- Clear browser cache and cookies

### Styling not applied
- Clear cache: `npm start`
- Check CSS file imports
- Ensure Bootstrap CSS is loaded

## Future Enhancements

- [ ] Real-time notifications
- [ ] Video calling/chat
- [ ] Post editing and deletion
- [ ] User blocking/reporting
- [ ] Analytics dashboard
- [ ] AI-powered recommendations
- [ ] Dark mode support
- [ ] Progressive Web App (PWA)
- [ ] Mobile app (React Native)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details

## Support

For support, email support@Infobloom.com or create an issue in the repository.

## Acknowledgments

- Firebase for backend services
- Bootstrap for UI components
- React community for amazing tools
- Icons and images from various free sources

---

**Made with ❤️ by Your Development Team**
