# 📁 Project Structure Guide

## Complete File Organization

```
Infobloom/
│
├── 📄 package.json                    # Dependencies management
├── 📄 package-lock.json              # Dependency lock file
├── 📄 .env                           # Environment variables (FILL WITH FIREBASE KEYS)
├── 📄 .gitignore                     # Git ignore patterns
│
├── 📚 Documentation Files
│   ├── 📄 README.md                  # Original Create React App README
│   ├── 📄 README_INFOBLOOM.md            # Complete Infobloom app guide
│   ├── 📄 FIREBASE_SETUP.md          # Step-by-step Firebase setup
│   ├── 📄 QUICK_START.md             # Quick reference guide
│   ├── 📄 ARCHITECTURE.md            # Advanced features & code examples
│   └── 📄 IMPLEMENTATION_COMPLETE.md # This implementation summary
│
├── 📁 public/                        # Static files
│   ├── 📄 index.html                 # HTML entry point
│   ├── 📄 manifest.json              # PWA manifest
│   └── 📄 robots.txt                 # SEO robots file
│
└── 📁 src/                          # Source code
    │
    ├── 📄 index.js                   # React entry point
    ├── 📄 index.css                  # Global styles
    ├── 📄 App.js                     # Main App component with routing
    ├── 📄 App.css                    # App-level styles
    ├── 📄 firebaseConfig.js          # Firebase configuration
    │
    ├── 📁 pages/                     # Page components
    │   ├── Login.js                  # Login page
    │   ├── Signup.js                 # Registration page
    │   └── Home.js                   # Social media feed page
    │
    ├── 📁 components/                # Reusable components
    │   ├── Navigation.js             # Top navigation bar
    │   ├── Sidebar.js                # Left sidebar (menu, groups)
    │   ├── RightSidebar.js           # Right sidebar (suggestions, online)
    │   └── Feed.js                   # Posts feed component
    │
    ├── 📁 contexts/                  # React Context files
    │   └── AuthContext.js            # Authentication context provider
    │
    ├── 📁 styles/                    # Component-specific styles
    │   ├── Auth.css                  # Login/Signup styles
    │   ├── Navigation.css            # Navigation bar styles
    │   ├── Sidebar.css               # Left sidebar styles
    │   ├── RightSidebar.css          # Right sidebar styles
    │   ├── Feed.css                  # Feed component styles
    │   └── Home.css                  # Home page layout styles
    │
    ├── 📄 reportWebVitals.js         # Performance monitoring
    ├── 📄 setupTests.js              # Jest configuration
    ├── 📄 App.test.js                # App component tests
    └── 📄 logo.svg                   # React logo (can delete)
```

## 📊 Component Hierarchy

```
App (Router)
├── Routes
│   ├── /login → Login
│   │   └── Auth form
│   │
│   ├── /signup → Signup
│   │   └── Registration form
│   │
│   └── /home → ProtectedRoute → Home
│       ├── Navigation
│       │   ├── Brand Logo
│       │   ├── Search bar
│       │   ├── Nav links (Home, Friends, Watch, Games)
│       │   ├── Notification badge
│       │   ├── Message badge
│       │   └── User dropdown menu
│       │
│       ├── Container (Row)
│       │   ├── Col-3 (Desktop only)
│       │   │   └── Sidebar
│       │   │       ├── User card
│       │   │       ├── Menu items
│       │   │       └── Groups list
│       │   │
│       │   ├── Col-6 (Main content)
│       │   │   ├── Create post card
│       │   │   └── Feed
│       │   │       └── Post Cards
│       │   │           ├── Post header (user, time)
│       │   │           ├── Post content (text, image)
│       │   │           ├── Post stats (likes, comments)
│       │   │           └── Post actions (like, comment, share)
│       │   │
│       │   └── Col-3 (Desktop only)
│       │       └── RightSidebar
│       │           ├── Birthdays section
│       │           ├── Online friends
│       │           └── Friend suggestions
```

## 🎯 Files Breakdown by Purpose

### Authentication
- `src/contexts/AuthContext.js` - Manages login/signup/logout
- `src/pages/Login.js` - Login interface
- `src/pages/Signup.js` - Registration interface
- `src/firebaseConfig.js` - Firebase setup

### Main Layout
- `src/pages/Home.js` - Main page layout
- `src/components/Navigation.js` - Top bar
- `src/components/Sidebar.js` - Left menu
- `src/components/RightSidebar.js` - Right sidebar

### Functionality
- `src/components/Feed.js` - Post display and interactions
- `src/App.js` - Routing and route protection

### Styling
- `src/App.css` - Global app styles
- `src/index.css` - Global site styles
- `src/styles/*.css` - Component-specific styles

## 🗂️ What Each File Does

### `src/App.js`
```javascript
- Sets up routing with React Router
- Provides AuthProvider context
- Creates ProtectedRoute component
- Routes: /login, /signup, /home, /
```

### `src/firebaseConfig.js`
```javascript
- Initializes Firebase app
- Exports auth, db (Firestore), storage
- Reads credentials from .env
```

### `src/contexts/AuthContext.js`
```javascript
- Manages user authentication
- Methods: signup, login, logout
- Listens to auth state changes
- Provides useAuth hook
```

### `src/pages/Login.js`
```javascript
- Login form with email/password
- Form validation
- Error handling
- Redirect to home on success
```

### `src/pages/Signup.js`
```javascript
- Registration form
- Password confirmation
- Form validation
- Create user in Firebase
```

### `src/pages/Home.js`
```javascript
- Main social feed layout
- Combines all components
- Sample posts data
- Like functionality
```

### `src/components/Navigation.js`
```javascript
- Top sticky navigation bar
- Search bar
- Notification/message badges
- User dropdown menu
```

### `src/components/Sidebar.js`
```javascript
- Left sidebar menu
- User profile card
- Menu items (Profile, Friends, etc)
- Groups list
```

### `src/components/RightSidebar.js`
```javascript
- Right sidebar
- Birthday reminders
- Online friends list
- Friend suggestions with Add button
```

### `src/components/Feed.js`
```javascript
- Displays array of posts
- Post card with all details
- Like/comment/share buttons
- Image support
```

## 🎨 CSS Files Organization

| CSS File | Component | Styling |
|----------|-----------|---------|
| Auth.css | Login/Signup pages | Gradient background, form cards |
| Navigation.css | Top bar | Sticky positioning, search, badges |
| Sidebar.css | Left menu | Card layout, hover effects |
| RightSidebar.css | Right suggestions | Online badges, suggestion cards |
| Feed.css | Posts | Post card styling, interactions |
| Home.css | Main layout | Grid layout, responsive |
| App.css | Global | Button colors, alerts, utilities |
| index.css | HTML body | Font, scrollbar, base styles |

## 📦 Node Modules Dependencies

```json
{
  "react": "19.2.4",              // UI library
  "react-dom": "19.2.4",          // React for web
  "react-router-dom": "7.13.2",   // Routing
  "firebase": "12.11.0",          // Backend
  "bootstrap": "5.3.8",           // CSS framework
  "react-bootstrap": "2.10.10",   // Bootstrap components
  "axios": "1.13.6",              // HTTP client
  "react-scripts": "5.0.1"        // Build tools
}
```

## 🚀 Build Output

When you run `npm run build`, it creates:

```
build/
├── index.html          # Compiled HTML
├── static/
│   ├── css/            # Minified CSS files
│   ├── js/             # Minified JS files
│   └── media/          # Images and assets
├── manifest.json       # PWA config
└── robots.txt          # SEO
```

## 📱 Responsive Breakpoints

Files handle these widths:
- **Mobile**: < 576px (Sidebar hidden, 1 column)
- **Tablet**: 576px - 992px (1 sidebar visible, 2 columns)
- **Desktop**: > 992px (All sidebars visible, 3 columns)

## 🔐 Security Files

- `.env` - **PRIVATE** - Never commit this!
- `.gitignore` - Prevents accidental commits
- Firebase rules - Set in Firebase console

## 📝 Documentation Files

| File | Purpose |
|------|---------|
| README_INFOBLOOM.md | Complete project guide |
| FIREBASE_SETUP.md | Detailed Firebase instructions |
| QUICK_START.md | 5-minute quick reference |
| ARCHITECTURE.md | Advanced features & examples |
| IMPLEMENTATION_COMPLETE.md | This file |

## 🔄 Data Flow

```
User Action
    ↓
Component (e.g., Login.js)
    ↓
AuthContext.login()
    ↓
Firebase Authentication
    ↓
onAuthStateChanged() in AuthContext
    ↓
currentUser state updated
    ↓
ProtectedRoute checks access
    ↓
Navigation to /home
    ↓
Home component renders with user data
```

## 🎯 Key Folders at a Glance

| Folder | Contains | Purpose |
|--------|----------|---------|
| `public/` | HTML, manifest | Static files served as-is |
| `src/` | All code | All React components & logic |
| `src/pages/` | Page components | Full-page components |
| `src/components/` | UI components | Reusable components |
| `src/contexts/` | Context providers | State management |
| `src/styles/` | CSS files | Component styling |

## 🔍 How to Navigate the Code

1. **Want to change styling?** → Check `src/styles/`
2. **Want to add new feature?** → Create in `src/components/`
3. **Want to change layout?** → Edit `src/pages/Home.js`
4. **Want to modify auth?** → Update `src/contexts/AuthContext.js`
5. **Want to add routing?** → Update `src/App.js`

## 📊 Import Relationships

```
App.js
├── imports AuthContext.js
├── imports Login.js
├── imports Signup.js
└── imports Home.js
    ├── imports Navigation.js
    ├── imports Sidebar.js
    ├── imports Feed.js
    └── imports RightSidebar.js

Home.js & components
├── import from react-bootstrap
├── import CSS from styles/
└── use AuthContext via useAuth()
```

## 🛠️ Development Workflow

```
1. Edit src/ files
2. Dev server watches for changes
3. Browser auto-refreshes
4. Check console for errors
5. Test in browser
6. Repeat
```

## 📦 To Add a New Feature

1. Create a new file in appropriate folder
2. Export the component/function
3. Import in parent component
4. Add corresponding CSS
5. Update routing if needed
6. Test!

## ✨ File Naming Conventions

- **Pages**: PascalCase.js (e.g., `Home.js`)
- **Components**: PascalCase.js (e.g., `Navigation.js`)
- **Utilities**: camelCase.js (e.g., `helpers.js`)
- **CSS**: kebab-case.css (e.g., `auth.css`)
- **Contexts**: PascalCase.js (e.g., `AuthContext.js`)

---

## 🚀 Ready to Explore?

1. Start with `src/App.js` to understand routing
2. Check `src/pages/Home.js` for layout
3. Review `src/components/` for individual parts
4. Look at `src/styles/` for design system
5. Refer to `src/contexts/AuthContext.js` for auth logic

**Happy coding! 🎉**
