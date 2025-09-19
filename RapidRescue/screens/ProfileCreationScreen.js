import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Text, Alert, ScrollView } from "react-native";
import { BASE_URL } from "../url";

export default function ProfileCreationScreen({ navigation, route }) {
  const { user } = route.params || {}; // user info from Register/Login
  const [fullName, setFullName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [loading, setLoading] = useState(false);

  const handleProfileSubmit = async () => {
    if (!fullName || !bloodGroup || !phone) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/api/createProfile`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user?.email, // link to logged-in user
          full_name: fullName,
          blood_group: bloodGroup,
          phone,
          address,
          emergency_contact: emergencyContact,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Profile creation failed");
      }

      Alert.alert("Success", "Profile saved successfully!");
      navigation.replace("UserHome", { user: { email: user?.email, fullName } });
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Complete Your Profile</Text>
      <TextInput placeholder="Full Name" value={fullName} onChangeText={setFullName} style={styles.input} />
      <TextInput placeholder="Blood Group" value={bloodGroup} onChangeText={setBloodGroup} style={styles.input} />
      <TextInput placeholder="Phone Number" value={phone} onChangeText={setPhone} style={styles.input} keyboardType="phone-pad" />
      <TextInput placeholder="Address" value={address} onChangeText={setAddress} style={styles.input} multiline />
      <TextInput placeholder="Emergency Contact" value={emergencyContact} onChangeText={setEmergencyContact} style={styles.input} keyboardType="phone-pad" />

      <Button title={loading ? "Saving..." : "Save Profile"} onPress={handleProfileSubmit} disabled={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 22, textAlign: "center", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", marginBottom: 12, padding: 10, borderRadius: 5 },
});
