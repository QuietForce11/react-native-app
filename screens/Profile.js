import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';

export default function Profile({ navigation }) {
  const user = auth.currentUser;

  async function handleLogout() {
    await signOut(auth);
    navigation.replace('Login');
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#f9f9f9', padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 20 }}>Profile</Text>

      <View
        style={{
          backgroundColor: '#fff',
          padding: 20,
          borderRadius: 16,
          alignItems: 'center',
          elevation: 2,
        }}
      >
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
          style={{ width: 90, height: 90, borderRadius: 45, marginBottom: 10 }}
        />
        <Text style={{ fontSize: 18, fontWeight: '600' }}>
          {user?.email || 'Guest User'}
        </Text>
        <Text style={{ color: '#777', marginTop: 4 }}>Member since 2025</Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate('Home')}
        style={{
          marginTop: 25,
          backgroundColor: '#007bff',
          padding: 14,
          borderRadius: 10,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '600' }}>Go Back Home</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleLogout}
        style={{
          marginTop: 15,
          backgroundColor: '#e63946',
          padding: 14,
          borderRadius: 10,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '600' }}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}
