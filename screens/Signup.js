// Signup.js
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { signupEmail } from '../services/auth';
import { doc, setDoc } from "firebase/firestore";
import { db } from "../services/firebase";

export default function Signup({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userType, setUserType] = useState('user'); // default to user
  const [loading, setLoading] = useState(false);

  async function onSignup() {
    if (!email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    try {
      setLoading(true);
      const userCredential = await signupEmail(email, password);
      const user = userCredential.user;

      // 🔥 Save role in Firestore
      await setDoc(doc(db, "users", user.uid), {
        email,
        role: userType, // <-- this must match your state
      });

      // 🔥 Navigate based on selected role
      if (userType === "vendor") {
        navigation.replace("Dashboard"); // make sure your stack has this screen
      } else {
        navigation.replace("Home");
      }

    } catch (e) {
      Alert.alert('Signup failed', e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#f9f9f9', justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: '700', marginBottom: 20 }}>Create Account</Text>

      <View style={{ backgroundColor: '#fff', padding: 20, borderRadius: 16, elevation: 2 }}>

        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={{ borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8, marginBottom: 15 }}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={{ borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8, marginBottom: 15 }}
        />

        <TextInput
          placeholder="Confirm Password"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          style={{ borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8, marginBottom: 20 }}
        />

        {/* Role Toggle */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 20 }}>
          <TouchableOpacity
            onPress={() => setUserType("user")}
            style={{
              flex: 1,
              marginRight: 10,
              padding: 12,
              borderRadius: 10,
              backgroundColor: userType === "user" ? "#007bff" : "#eee",
              alignItems: "center"
            }}
          >
            <Text style={{ color: userType === "user" ? "#fff" : "#000", fontWeight: "600" }}>User</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setUserType("vendor")}
            style={{
              flex: 1,
              marginLeft: 10,
              padding: 12,
              borderRadius: 10,
              backgroundColor: userType === "vendor" ? "#007bff" : "#eee",
              alignItems: "center"
            }}
          >
            <Text style={{ color: userType === "vendor" ? "#fff" : "#000", fontWeight: "600" }}>Vendor</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={onSignup}
          style={{ backgroundColor: '#28a745', padding: 14, borderRadius: 10, alignItems: 'center' }}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: '600' }}>Sign up</Text>}
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.replace('Login')} style={{ marginTop: 15, alignItems: 'center' }}>
        <Text style={{ color: '#007bff', fontWeight: '600' }}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}
