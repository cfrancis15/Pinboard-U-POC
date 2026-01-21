import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '@clerk/clerk-expo';
import { useNavigation } from '@react-navigation/native';

/**
 * DealsScreen Component
 * 
 * This screen is shown after successful authentication.
 * It displays a simple centered text message.
 * 
 * Authentication check:
 * - Uses useAuth hook to verify user is signed in
 * - If not signed in, redirects back to Home screen
 */
export default function DealsScreen() {
  const { isSignedIn } = useAuth();
  const navigation = useNavigation();

  // Redirect to home if user is not signed in
  React.useEffect(() => {
    if (!isSignedIn) {
      navigation.navigate('Home');
    }
  }, [isSignedIn, navigation]);

  // Don't render if not signed in (will redirect)
  if (!isSignedIn) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Deals go here</Text>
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
  },
});
