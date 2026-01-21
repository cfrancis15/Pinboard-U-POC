import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '@clerk/clerk-expo';
import { useNavigation } from '@react-navigation/native';

/**
 * HomeScreen Component
 * 
 * This screen displays a centered "Login" button.
 * When clicked, it navigates to the SignInScreen.
 * 
 * After successful authentication:
 * - useAuth hook detects the user is signed in
 * - Navigation automatically redirects to DealsScreen
 */
export default function HomeScreen() {
  const { isSignedIn } = useAuth();
  const navigation = useNavigation();

  // Check if user is signed in and navigate to Deals screen
  React.useEffect(() => {
    if (isSignedIn) {
      navigation.navigate('Deals');
    }
  }, [isSignedIn, navigation]);

  /**
   * Handle login button press
   * Navigates to the SignInScreen where user can authenticate
   */
  const handleLogin = () => {
    navigation.navigate('SignIn');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 8,
    minWidth: 120,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
