import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BASE_URL } from './url';
import AuthNavigator from './navigation/AuthNavigator';

export default function App() {
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        const email = await AsyncStorage.getItem('userEmail');

        if (token && email) {
          // Check if user has completed profile
          try {
            const response = await fetch(`${BASE_URL}/api/profiles/${email}`);
            if (response.ok) {
              // Profile exists, user is fully logged in
              setUserLoggedIn(true);
            } else {
              // Profile doesn't exist, clear stored data and redirect to login
              await AsyncStorage.removeItem('authToken');
              await AsyncStorage.removeItem('userEmail');
              setUserLoggedIn(false);
            }
          } catch (error) {
            // Error fetching profile, clear stored data
            console.log('Error checking profile:', error);
            await AsyncStorage.removeItem('authToken');
            await AsyncStorage.removeItem('userEmail');
            setUserLoggedIn(false);
          }
        }
      } catch (error) {
        console.log('Error checking login status:', error);
        // Clear any corrupted data
        await AsyncStorage.removeItem('authToken');
        await AsyncStorage.removeItem('userEmail');
        setUserLoggedIn(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkLoginStatus();
  }, []);

  if (isLoading) {
    return null; // Or a loading screen
  }

  return (
    <NavigationContainer>
      <AuthNavigator setUserLoggedIn={setUserLoggedIn} userLoggedIn={userLoggedIn} />
    </NavigationContainer>
  );
}
