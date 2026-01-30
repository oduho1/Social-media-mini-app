import { router } from 'expo-router';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

export default function Index() {
  useFocusEffect(
    useCallback(() => {
      // Redirect to login on app start
      router.replace('/login');
    }, [])
  );

  return null;
}
