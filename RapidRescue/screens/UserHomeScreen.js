import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BASE_URL } from '../url';

export default function UserHomeScreen({ navigation, route }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Get email from login route OR AsyncStorage
  const email = route.params?.user?.email;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const storedEmail = email || (await AsyncStorage.getItem("userEmail"));
        if (!storedEmail) {
          Alert.alert("Error", "No user found, please log in again.");
          navigation.replace("LoginScreen");
          return;
        }

        // Save email locally for persistence
        await AsyncStorage.setItem("userEmail", storedEmail);

        const response = await fetch(`${BASE_URL}/api/profiles/${storedEmail}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Failed to fetch profile");
        }

        setProfile(data);
      } catch (error) {
        console.error("Profile fetch error:", error);
        Alert.alert("Error", "Could not load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("authToken");
    await AsyncStorage.removeItem("userEmail");
    navigation.replace("Login"); // replace ensures back button won't go to Home again
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>No Profile Found</Text>
        <Text>Please complete your profile setup</Text>
        <Button title="Create Profile" onPress={() => navigation.replace("ProfileCreation", { user: { email: storedEmail } })} />
        <Button title="Logout" onPress={handleLogout} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome, {profile.full_name} 👋</Text>
      <Text>Email: {profile.email}</Text>
      <Text>Phone: {profile.phone}</Text>
      <Text>Blood Group: {profile.blood_group}</Text>
      <Text>Emergency Contact: {profile.emergency_contact}</Text>
      <Text>Address: {profile.address}</Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Logout" onPress={handleLogout} color="red" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
});
