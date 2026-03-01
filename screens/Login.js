import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { loginEmail } from '../services/auth';
import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/firebase";

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function onLogin() {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    try {
      setLoading(true);

      // STEP 1: Login Firebase Auth
      const userCredential = await loginEmail(email, password);
      const user = userCredential.user;

      // STEP 2: Get Firestore user data
      const docRef = doc(db, "users", user.uid);
      const snap = await getDoc(docRef);

      if (!snap.exists()) {
        Alert.alert("Error", "User data not found in Firestore");
        return;
      }

      const userData = snap.data();
      const type = userData.role; // user | vendor

      // STEP 3: Route based on role
      if (type === "vendor") {
        navigation.replace("Dashboard");
      } else {
        navigation.replace("Home");
      }

    } catch (e) {
      Alert.alert('Login failed', e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#f9f9f9', justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: '700', marginBottom: 20 }}>Welcome Back</Text>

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
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{ borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8, marginBottom: 20 }}
        />

        <TouchableOpacity
          onPress={onLogin}
          style={{
            backgroundColor: '#007bff',
            padding: 14,
            borderRadius: 10,
            alignItems: 'center',
          }}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: '600' }}>Log in</Text>}
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Signup')} style={{ marginTop: 15, alignItems: 'center' }}>
        <Text style={{ color: '#007bff', fontWeight: '600' }}>Create Account</Text>
      </TouchableOpacity>
    </View>
  );
}
