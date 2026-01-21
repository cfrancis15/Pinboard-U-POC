import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useSignUp } from '@clerk/clerk-expo';
import { useNavigation } from '@react-navigation/native';

/**
 * SignUpScreen Component
 * 
 * This screen handles user registration using Clerk's useSignUp hook.
 * 
 * Flow:
 * 1. User enters email and password
 * 2. Calls signUp.create() to initiate sign-up
 * 3. Sends email verification code
 * 4. User enters verification code
 * 5. After verification, sets the session as active
 * 6. Navigation automatically redirects to DealsScreen
 * 
 * Note: Clerk Expo SDK doesn't provide prebuilt UI components for native apps,
 * so we build a custom sign-up form using the useSignUp hook.
 */
export default function SignUpScreen() {
  const { signUp, setActive, isLoaded } = useSignUp();
  const navigation = useNavigation();
  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  /**
   * Handle sign-up form submission
   * Creates account and sends verification email
   */
  const handleSignUp = async () => {
    if (!isLoaded) return;

    // Basic validation
    if (!emailAddress || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setLoading(true);

    try {
      // Start sign-up process using the email and password provided
      await signUp.create({
        emailAddress,
        password,
      });

      // Send user an email with verification code
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });

      // Set 'pendingVerification' to true to display verification form
      setPendingVerification(true);
    } catch (err) {
      // Handle sign-up errors
      console.error('Sign-up error:', err);
      Alert.alert(
        'Sign Up Failed',
        err.errors?.[0]?.message || 'An error occurred during sign up. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle verification code submission
   * Verifies email and completes sign-up
   */
  const handleVerify = async () => {
    if (!isLoaded) return;

    // Basic validation
    if (!code) {
      Alert.alert('Error', 'Please enter the verification code');
      return;
    }

    setLoading(true);

    try {
      // Use the code the user provided to attempt verification
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      // If verification was completed, set the session to active
      if (signUpAttempt.status === 'complete') {
        await setActive({ session: signUpAttempt.createdSessionId });
        // Navigation to DealsScreen will happen automatically via useAuth hook in HomeScreen
        navigation.navigate('Deals');
      } else {
        // If the status is not complete, user may need to complete further steps
        Alert.alert(
          'Verification Incomplete',
          'Please complete all required steps.'
        );
        console.log('Sign-up status:', signUpAttempt.status);
      }
    } catch (err) {
      // Handle verification errors
      console.error('Verification error:', err);
      Alert.alert(
        'Verification Failed',
        err.errors?.[0]?.message || 'Invalid verification code. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Show verification form if email verification is pending
  if (pendingVerification) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Verify Your Email</Text>
        <Text style={styles.subtitle}>
          We sent a verification code to {emailAddress}
        </Text>
        
        <TextInput
          style={styles.input}
          autoCapitalize="none"
          keyboardType="number-pad"
          placeholder="Enter verification code"
          value={code}
          onChangeText={setCode}
          editable={!loading}
        />
        
        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleVerify}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Verifying...' : 'Verify Email'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setPendingVerification(false)}
          disabled={loading}
        >
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Show sign-up form
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>
      
      <TextInput
        style={styles.input}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        placeholder="Email"
        value={emailAddress}
        onChangeText={setEmailAddress}
        editable={!loading}
      />
      
      <TextInput
        style={styles.input}
        secureTextEntry
        autoComplete="password"
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        editable={!loading}
      />
      
      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSignUp}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Creating account...' : 'Sign Up'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => navigation.navigate('SignIn')}
        disabled={loading}
      >
        <Text style={styles.linkText}>
          Already have an account? Sign in
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
        disabled={loading}
      >
        <Text style={styles.backButtonText}>Back</Text>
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
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    maxWidth: 400,
    height: 50,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  linkButton: {
    marginTop: 15,
  },
  linkText: {
    color: '#007AFF',
    fontSize: 16,
  },
  backButton: {
    marginTop: 20,
  },
  backButtonText: {
    color: '#007AFF',
    fontSize: 16,
  },
});
