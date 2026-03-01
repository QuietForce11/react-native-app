import { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { auth, db } from '../services/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    (async () => {
      const uid = auth.currentUser?.uid;
      if (!uid) return;
      const snap = await getDoc(doc(db, 'users', uid));
      if (snap.exists()) {
        const data = snap.data();
        setProfile(data);
        setDisplayName(data.displayName || '');
        setPhone(data.phone || '');
      }
    })();
  }, []);

  async function onSave() {
    try {
      const uid = auth.currentUser?.uid;
      if (!uid) return;
      await updateDoc(doc(db, 'users', uid), {
        displayName,
        phone,
        updatedAt: new Date(),
      });
      Alert.alert('Profile updated!');
    } catch (e) {
      Alert.alert('Error', e.message);
    }
  }

  if (!profile) return <Text>Loading...</Text>;

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: '700' }}>My Profile</Text>
      <TextInput
        placeholder="Name"
        value={displayName}
        onChangeText={setDisplayName}
        style={{ borderWidth: 1, marginVertical: 8, padding: 8 }}
      />
      <TextInput
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        style={{ borderWidth: 1, marginVertical: 8, padding: 8 }}
      />
      <Button title="Save Changes" onPress={onSave} />
    </View>
  );
}
