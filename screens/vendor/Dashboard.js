import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db, auth } from '../../services/firebase';

export default function Dashboard({ navigation }) {
  const [serviceCount, setServiceCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);

  useEffect(() => {
    async function fetchStats() {
      const vendorId = auth.currentUser.uid;

      // Services count
      const servicesSnapshot = await getDocs(
        query(collection(db, 'services'), where('vendorId', '==', vendorId))
      );
      setServiceCount(servicesSnapshot.size);

      // Bookings count
      const bookingsSnapshot = await getDocs(
        query(collection(db, 'bookings'), where('vendorId', '==', vendorId))
      );
      setBookingCount(bookingsSnapshot.size);
    }

    fetchStats();
  }, []);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f9f9f9', padding: 20 }}>
      {/* Welcome Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 }}>
        <Text style={{ fontSize: 26, fontWeight: '700' }}>Hey there 👋</Text>
        <Image 
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/147/147144.png' }} 
          style={{ width: 50, height: 50, borderRadius: 25 }} 
        />
      </View>

      {/* Stats Cards */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
        <View style={{ flex: 1, backgroundColor: '#007bff', padding: 20, borderRadius: 16, marginRight: 10, elevation: 3 }}>
          <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>Total Services</Text>
          <Text style={{ color: '#fff', fontSize: 28, fontWeight: '700', marginTop: 5 }}>{serviceCount}</Text>
        </View>
        <View style={{ flex: 1, backgroundColor: '#28a745', padding: 20, borderRadius: 16, marginLeft: 10, elevation: 3 }}>
          <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>Total Bookings</Text>
          <Text style={{ color: '#fff', fontSize: 28, fontWeight: '700', marginTop: 5 }}>{bookingCount}</Text>
        </View>
      </View>

      {/* Quick Action Buttons */}
      <TouchableOpacity
        style={{
          backgroundColor: '#fff',
          padding: 20,
          borderRadius: 16,
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 15,
          elevation: 2,
        }}
        onPress={() => navigation.navigate('Bookings')}
      >
        <Ionicons name="list" size={28} color="#007bff" />
        <Text style={{ fontSize: 18, fontWeight: '600', marginLeft: 15 }}>
          View Bookings
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: '#fff',
          padding: 20,
          borderRadius: 16,
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 15,
          elevation: 2,
        }}
        onPress={() => navigation.navigate('ServiceNew')}
      >
        <Ionicons name="add-circle" size={28} color="#28a745" />
        <Text style={{ fontSize: 18, fontWeight: '600', marginLeft: 15 }}>
          Add New Service
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: '#fff',
          padding: 20,
          borderRadius: 16,
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 15,
          elevation: 2,
        }}
        onPress={() => navigation.navigate('Profile')}
      >
        <Ionicons name="person-circle" size={28} color="#ffa500" />
        <Text style={{ fontSize: 18, fontWeight: '600', marginLeft: 15 }}>
          Profile & Settings
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
