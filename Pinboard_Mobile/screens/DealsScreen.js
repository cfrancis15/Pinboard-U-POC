import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAuth, useClerk } from '@clerk/clerk-expo';
import { useNavigation } from '@react-navigation/native';

/**
 * DealsScreen Component
 * 
 * This screen is shown after successful authentication.
 * It displays a simple centered text message and a sign out button.
 * 
 * Authentication check:
 * - Uses useAuth hook to verify user is signed in
 * - If not signed in, redirects back to Home screen
 * 
 * Sign out functionality:
 * - Uses useClerk hook to access signOut() function
 * - After signing out, navigates back to Home screen
 */
export default function DealsScreen() {
  const { isSignedIn } = useAuth();
  const { signOut } = useClerk();
  const navigation = useNavigation();

  // Redirect to home if user is not signed in
  React.useEffect(() => {
    if (!isSignedIn) {
      navigation.navigate('Home');
    }
  }, [isSignedIn, navigation]);

  /**
   * Handle sign out button press
   * Signs out the user and navigates to Home screen
   */
  const handleSignOut = async () => {
    try {
      await signOut();
      // Navigate to Home screen after successful sign out
      navigation.navigate('Home');
    } catch (err) {
      // Handle sign-out errors
      console.error('Sign-out error:', err);
      Alert.alert(
        'Sign Out Failed',
        'An error occurred during sign out. Please try again.'
      );
    }
  };

  // Don't render if not signed in (will redirect)
  if (!isSignedIn) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Deals go here</Text>
      
      <TouchableOpacity
        style={styles.signOutButton}
        onPress={handleSignOut}
      >
        <Text style={styles.signOutButtonText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  text: {
    fontSize: 24,
    color: '#333',
    textAlign: 'center',
    marginBottom: 40,
  },
  signOutButton: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  signOutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
