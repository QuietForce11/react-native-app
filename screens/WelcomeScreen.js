import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useState } from 'react';

export default function WelcomeScreen({ navigation }) {
  const [role, setRole] = useState(null); // "user" | "vendor"

  function goNext(screen) {
    navigation.navigate(screen, { role });
  }

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Welcome to FixFinder</Text>
      <Text style={styles.subtitle}>Pick your vibe and let's get you in.</Text>

      {/* ROLE SELECTION */}
      <View style={styles.roleContainer}>
        <TouchableOpacity
          style={[
            styles.roleButton,
            role === 'user' && styles.roleActive
          ]}
          onPress={() => setRole('user')}
        >
          <Text style={styles.roleText}>I'm a User</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.roleButton,
            role === 'vendor' && styles.roleActive
          ]}
          onPress={() => setRole('vendor')}
        >
          <Text style={styles.roleText}>I'm a Vendor</Text>
        </TouchableOpacity>
      </View>

      {/* AUTH BUTTONS */}
      <TouchableOpacity
        style={[styles.buttonPrimary, !role && { opacity: 0.4 }]}
        disabled={!role}
        onPress={() => goNext('Login')}
      >
        <Text style={styles.buttonText}>Log In</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.buttonSecondary, !role && { opacity: 0.4 }]}
        disabled={!role}
        onPress={() => goNext('Signup')}
      >
        <Text style={[styles.buttonText, { color: '#007bff' }]}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#f9f9f9' },
  logo: { width: 120, height: 120, marginBottom: 30 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#555', marginBottom: 30, textAlign: 'center' },

  roleContainer: { flexDirection: 'row', marginBottom: 35, gap: 15 },

  roleButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc'
  },

  roleActive: {
    borderColor: '#007bff',
    backgroundColor: '#eaf2ff'
  },

  roleText: { fontSize: 16, fontWeight: '600', color: '#333' },

  buttonPrimary: { backgroundColor: '#007bff', padding: 16, borderRadius: 12, width: '80%', alignItems: 'center', marginBottom: 15 },
  buttonSecondary: { backgroundColor: '#fff', padding: 16, borderRadius: 12, width: '80%', alignItems: 'center', borderWidth: 1, borderColor: '#007bff' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
