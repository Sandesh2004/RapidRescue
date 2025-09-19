import React, { useState } from 'react';
import { View, Text, Button, TextInput, TouchableOpacity, StyleSheet,ImageBackground, Alert, ActivityIndicator, Image, SafeAreaView, StatusBar, KeyboardAvoidingView, Platform, ScrollView, Modal } from 'react-native';
import { BASE_URL } from '../url';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function LoginScreen({ navigation, setUserLoggedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');


  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }

    setLoading(true);
    setErrorMessage('');
    try {
      const response = await fetch(`${BASE_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Login failed");
      }

      // ✅ Login successful
      await AsyncStorage.setItem('authToken', data.idToken);
      await AsyncStorage.setItem("userEmail", email);
      setUserLoggedIn(true);

      // ✅ Check if profile exists
      if (data.user?.profileCreated) {
        navigation.replace("UserHome", { user: data.user });
      } else {
        navigation.replace("ProfileCreation", { user: { email: data.user.email } });
      }

    } catch (error) {
      setErrorMessage(error.response?.data?.error || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
      <Button title={loading ? "Logging in..." : "Login"} onPress={handleLogin} disabled={loading} />
      <Text style={styles.registerText} onPress={() => navigation.navigate('Register')}>
        New user? Register here
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', marginBottom: 10, padding: 10, borderRadius: 5 },
  registerText: { color: 'blue', textAlign: 'center', marginTop: 10 },
  errorText: { color: 'red', textAlign: 'center', marginBottom: 10 },
});
