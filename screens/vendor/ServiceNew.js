import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { db, auth } from '../../services/firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function ServiceNew({ navigation }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  async function handleAddService() {
    if (!name || !price) return Alert.alert('Error', 'Please fill all fields');

    try {
      await addDoc(collection(db, 'services'), {
        name,
        price,
        vendorId: auth.currentUser.uid,
        createdAt: new Date(),
      });
      Alert.alert('Success', 'Service added');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f9f9f9', padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 20 }}>Add New Service</Text>

      <View style={{ backgroundColor: '#fff', padding: 20, borderRadius: 16, elevation: 2 }}>
        <Text style={{ marginBottom: 8, fontWeight: '600' }}>Service Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Service Name"
          style={{
            borderWidth: 1,
            borderColor: '#ddd',
            padding: 10,
            borderRadius: 8,
            marginBottom: 15,
          }}
        />

        <Text style={{ marginBottom: 8, fontWeight: '600' }}>Price ($)</Text>
        <TextInput
          value={price}
          onChangeText={setPrice}
          placeholder="Price"
          keyboardType="numeric"
          style={{
            borderWidth: 1,
            borderColor: '#ddd',
            padding: 10,
            borderRadius: 8,
            marginBottom: 20,
          }}
        />

        <TouchableOpacity
          onPress={handleAddService}
          style={{
            backgroundColor: '#28a745',
            padding: 14,
            borderRadius: 10,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#fff', fontWeight: '600' }}>Add Service</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
