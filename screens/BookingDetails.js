import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function BookingDetails({ route, navigation }) {
  const booking = {
    id: route?.params?.id || 1,
    title: 'Plumbing Repair',
    vendor: 'John’s Plumbing Co.',
    date: 'Nov 6, 2025',
    time: '10:00 AM',
    price: '$120',
    status: 'Completed',
    address: '45 Market Street, Lagos',
    notes: 'Fix leaking kitchen sink',
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f9f9f9', padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 20 }}>Booking Details</Text>

      <View style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16, elevation: 2 }}>
        <Text style={{ fontSize: 18, fontWeight: '600' }}>{booking.title}</Text>
        <Text style={{ color: '#666', marginTop: 6 }}>{booking.vendor}</Text>

        <View style={{ marginTop: 12 }}>
          <Text>Date: {booking.date}</Text>
          <Text>Time: {booking.time}</Text>
          <Text>Address: {booking.address}</Text>
          <Text>Price: {booking.price}</Text>
          <Text>Status: {booking.status}</Text>
        </View>

        <Text style={{ marginTop: 12, color: '#555' }}>Notes: {booking.notes}</Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          marginTop: 25,
          backgroundColor: '#007bff',
          padding: 14,
          borderRadius: 10,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '600' }}>Back to Bookings</Text>
      </TouchableOpacity>
    </View>
  );
}
