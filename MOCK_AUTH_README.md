# Mock Authentication Guide

The application is currently configured with **mock authentication** for development purposes. This means you can log in with **any email and password** - no Firebase setup required!

## How to Use

### Option 1: Email/Password Login

1. Enter **any email address** (e.g., `test@example.com`)
2. Enter **any password** (minimum 6 characters, e.g., `password123`)
3. Click **Sign In**

The app will accept any credentials and create a mock user session.

### Option 2: Sign Up

1. Click **Sign up** at the bottom
2. Enter any name (e.g., `John Doe`)
3. Enter any email (e.g., `john@example.com`)
4. Enter any password (minimum 6 characters)
5. Click **Create Account**

### Option 3: Google Sign-In (Mock)

1. Click **Continue with Google**
2. The app will create a mock Google user automatically

## Features

- ✅ Light theme auth page with Bot logo
- ✅ Accepts any credentials (no validation)
- ✅ User session persists across page refreshes
- ✅ Logout functionality works correctly
- ✅ User info displayed in sidebar
- ✅ No Firebase configuration needed

## Switching to Real Authentication

When you're ready to implement real authentication:

1. The Firebase integration code is already in place
2. Follow the instructions in `AUTH_SETUP.md`
3. Replace the mock `useAuth` hook with the Firebase version
4. Configure your Firebase project

## Current Mock Behavior

- **Login**: Any email/password combination works
- **Signup**: Creates a user with the provided name and email
- **Google**: Creates a mock Google user
- **Session**: Stored in browser's local storage
- **Logout**: Clears the session properly

## Testing

Try these test credentials (or use your own):
- Email: `admin@test.com` | Password: `admin123`
- Email: `user@demo.com` | Password: `demo1234`
- Or literally anything with 6+ character password!
