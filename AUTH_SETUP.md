# Authentication Setup Guide

This guide will walk you through setting up Firebase Authentication for the AgentHub application with Email/Password and Google SSO.

## Prerequisites

- A Google account
- Node.js and npm installed

## Step 1: Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com)
2. Click "Add project" or "Create a project"
3. Enter a project name (e.g., "AgentHub")
4. (Optional) Enable Google Analytics
5. Click "Create project"

## Step 2: Register Your Web App

1. In your Firebase project dashboard, click the **Web icon** (`</>`) to add a web app
2. Register your app with a nickname (e.g., "AgentHub Web")
3. Click "Register app"
4. Copy the Firebase configuration object - you'll need these values

## Step 3: Enable Authentication Methods

### Enable Email/Password Authentication

1. In the Firebase Console, navigate to **Authentication** → **Sign-in method**
2. Click on **Email/Password**
3. Toggle **Enable**
4. Click **Save**

### Enable Google Sign-In

1. In the same **Sign-in method** tab
2. Click on **Google**
3. Toggle **Enable**
4. Select a support email from the dropdown
5. Click **Save**

## Step 4: Configure Environment Variables

1. Copy the `.env.example` file to create a new `.env` file:
   ```bash
   cp .env.example .env
   ```

2. Open the `.env` file and fill in your Firebase configuration values:
   ```env
   VITE_FIREBASE_API_KEY=your-api-key-here
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
   VITE_FIREBASE_APP_ID=your-app-id
   ```

   You can find these values in:
   - Firebase Console → Project Settings → General → Your apps → SDK setup and configuration

## Step 5: Configure Authorized Domains

1. In Firebase Console, go to **Authentication** → **Settings** → **Authorized domains**
2. Add your development and production domains:
   - `localhost` (should be added by default)
   - Your production domain (e.g., `yourdomain.com`)

## Step 6: Run the Application

1. Install dependencies (if you haven't already):
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the local development URL (typically `http://localhost:5173`)

## Features

### Email/Password Authentication
- Users can create an account with email and password
- Password must be at least 6 characters
- Display name is collected during signup

### Google SSO
- One-click sign-in with Google account
- No password required
- User profile information (name, email, photo) is automatically imported

### User Profile
- User information is displayed in the sidebar (when expanded)
- Profile picture from Google (or default avatar for email users)
- Display name and email shown

### Logout
- Logout button in the sidebar footer
- Clears user session and returns to login page

## Troubleshooting

### "Auth domain is not authorized"
- Make sure your domain is added to Authorized domains in Firebase Console
- For localhost, ensure `localhost` is in the authorized domains list

### "Operation not allowed"
- Verify that Email/Password and Google sign-in methods are enabled in Firebase Console

### Environment variables not working
- Ensure your `.env` file is in the frontend directory
- Restart the development server after changing `.env` values
- Check that all variable names start with `VITE_`

### Google Sign-In popup blocked
- Check your browser's popup blocker settings
- Ensure the Firebase auth domain is not blocked

## Security Notes

1. **Never commit your `.env` file** - it's already in `.gitignore`
2. Keep your Firebase API keys secure
3. Set up Firebase security rules for production
4. Consider adding email verification for production use
5. Implement proper authorization rules in your backend

## Next Steps

- Set up email verification (optional)
- Configure password reset functionality
- Add user profile management
- Implement role-based access control
- Set up Firebase security rules
- Configure production environment variables

## Additional Resources

- [Firebase Authentication Docs](https://firebase.google.com/docs/auth)
- [Firebase Web Setup](https://firebase.google.com/docs/web/setup)
- [Google Sign-In for Web](https://firebase.google.com/docs/auth/web/google-signin)
