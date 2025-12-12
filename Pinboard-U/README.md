# Pinboard-U

A minimal Expo app with Expo Router, NativeWind/TailwindCSS, Firebase, and dark mode enabled.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure Firebase:
   - Create a `.env` file in the root directory
   - Add your Firebase configuration:
   ```
   EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```
   - Get these values from your [Firebase Console](https://console.firebase.google.com/)

3. Start the development server:
```bash
npm start
```

4. Run on your device/simulator:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your phone

5. Check Firebase connection:
   - Open the console/logs to see Firebase connection status
   - You should see logs indicating Firebase App, Auth, and Firestore are initialized

## Features

- Expo SDK 54
- Expo Router with file-based routing
- NativeWind/TailwindCSS configured
- Firebase (App, Auth with AsyncStorage persistence, Firestore)
- Dark mode enabled
- Single screen: "Hello Pinboard-U" text

## Project Structure

```
Pinboard-U/
├── app/
│   ├── _layout.js    # Root layout with Expo Router Stack
│   └── index.js      # Home screen
├── config/
│   └── firebase.js   # Firebase initialization and configuration
├── app.json          # Expo configuration
├── babel.config.js   # Babel config with NativeWind plugin
├── tailwind.config.js # TailwindCSS configuration
├── global.css        # TailwindCSS directives
└── package.json      # Dependencies

```

## Firebase Connection

Firebase is automatically initialized when the app starts. Check the console logs for:
- ✅ Firebase App initialized
- ✅ Firebase Auth initialized with AsyncStorage persistence
- ✅ Firestore initialized
- 🔥 Firebase Connection Status with details

If you see errors, verify your `.env` file has all required Firebase configuration variables.

