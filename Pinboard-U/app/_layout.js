import { Stack } from 'expo-router';
import { useEffect } from 'react';
import '../config/firebase'; // Initialize Firebase

export default function RootLayout() {


  return (
    <Stack screenOptions={{ headerShown: false }} />
  );
}

