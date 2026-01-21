# React Native App with Clerk Authentication

A simple React Native app built with Expo that demonstrates Clerk authentication and React Navigation.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up your Clerk publishable key in a `.env` file:
```
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
```

3. Start the app:
```bash
expo start
```

## Project Structure

- `App.js` - Main app component with Clerk provider and navigation setup
- `screens/HomeScreen.js` - Home screen with login button
- `screens/SignInScreen.js` - Sign-in screen with email/password form
- `screens/DealsScreen.js` - Protected screen shown after authentication

## Features

- Clerk authentication integration
- React Navigation for screen transitions
- Minimal, centered styling
- Automatic navigation after successful login
