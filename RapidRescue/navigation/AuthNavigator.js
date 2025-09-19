import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ProfileCreationScreen from '../screens/ProfileCreationScreen';
import UserHomeScreen from '../screens/UserHomeScreen';

const Stack = createNativeStackNavigator();

export default function AuthNavigator({ setUserLoggedIn, userLoggedIn }) {
  const initialRoute = userLoggedIn ? "UserHome" : "Welcome";

  return (
    <Stack.Navigator initialRouteName={initialRoute}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Login">
        {props => <LoginScreen {...props} setUserLoggedIn={setUserLoggedIn} />}
      </Stack.Screen>
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="ProfileCreation" component={ProfileCreationScreen} />
      <Stack.Screen name="UserHome" component={UserHomeScreen} options={{ headerBackVisible: false }} />
    </Stack.Navigator>
  );
}
