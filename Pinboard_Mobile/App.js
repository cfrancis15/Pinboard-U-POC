import { registerRootComponent } from 'expo';
import React from 'react';
import { ClerkProvider } from '@clerk/clerk-expo';
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

// Import screens
import HomeScreen from './screens/HomeScreen';
import SignInScreen from './screens/SignInScreen';
import SignUpScreen from './screens/SignUpScreen';
import DealsScreen from './screens/DealsScreen';

// Create the navigation stack
const Stack = createNativeStackNavigator();

/**
 * Main App Component
 * 
 * This component sets up:
 * 1. ClerkProvider - Wraps the app to provide authentication context
 *    - Uses tokenCache for secure token storage
 *    - Requires EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY environment variable
 * 
 * 2. NavigationContainer - Wraps the navigation stack
 * 
 * 3. Stack Navigator - Handles screen transitions
 *    - HomeScreen: Initial screen with login button
 *    - SignInScreen: Sign-in screen with email/password form
 *    - DealsScreen: Protected screen shown after authentication
 */
function App() {
  // Get Clerk publishable key from environment variables
  // Make sure to set this in your .env file or expo config
  const clerkPublishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

  if (!clerkPublishableKey) {
    console.error('EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY is not set!');
  }

  return (
    <ClerkProvider
      tokenCache={tokenCache}
      publishableKey={clerkPublishableKey}
    >
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false, // Hide header for minimal styling
          }}
        >
          {/* Home screen - shows login button */}
          <Stack.Screen name="Home" component={HomeScreen} />
          
          {/* Sign-in screen - handles authentication */}
          <Stack.Screen name="SignIn" component={SignInScreen} />
          
          {/* Sign-up screen - handles user registration */}
          <Stack.Screen name="SignUp" component={SignUpScreen} />
          
          {/* Deals screen - shown after successful login */}
          <Stack.Screen name="Deals" component={DealsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </ClerkProvider>
  );
}

// Register the main component with Expo
// This is required for Expo to properly load the app
registerRootComponent(App);
