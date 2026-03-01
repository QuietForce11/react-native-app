import { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { db, auth } from '../../services/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

export default function VendorBookings({ navigation }) {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    async function fetchBookings() {
      const q = query(collection(db, 'bookings'), where('vendorId', '==', auth.currentUser.uid));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBookings(data);
    }

    fetchBookings();
  }, []);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f9f9f9', padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 20 }}>Vendor Bookings</Text>

      {bookings.map((b) => (
        <TouchableOpacity
          key={b.id}
          style={{
            backgroundColor: '#fff',
            padding: 16,
            borderRadius: 14,
            marginBottom: 15,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            elevation: 2,
          }}
          onPress={() => navigation.navigate('ServiceEdit', { id: b.serviceId })}
        >
          <View>
            <Text style={{ fontWeight: '600', fontSize: 16 }}>{b.serviceName}</Text>
            <Text style={{ color: '#777', marginTop: 4 }}>Customer: {b.customerName}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text
              style={{
                fontWeight: '700',
                color:
                  b.status === 'Completed'
                    ? 'green'
                    : b.status === 'Pending'
                    ? 'orange'
                    : '#007bff',
              }}
            >
              {b.status}
            </Text>
            <Ionicons name="chevron-forward" size={20} color="#aaa" />
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
