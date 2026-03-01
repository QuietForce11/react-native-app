import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { db } from '../../services/firebase';
import { doc, updateDoc } from 'firebase/firestore';

export default function ServiceEdit({ route, navigation }) {
  const service = route.params; // { id, name, price }
  const [name, setName] = useState(service.name);
  const [price, setPrice] = useState(service.price);

  async function handleSave() {
    if (!name || !price) return Alert.alert('Error', 'Please fill all fields');

    try {
      await updateDoc(doc(db, 'services', service.id), {
        name,
        price,
      });
      Alert.alert('Success', 'Service updated');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f9f9f9', padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 20 }}>Edit Service</Text>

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
          onPress={handleSave}
          style={{
            backgroundColor: '#007bff',
            padding: 14,
            borderRadius: 10,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#fff', fontWeight: '600' }}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
