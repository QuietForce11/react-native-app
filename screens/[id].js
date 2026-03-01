import { View, Text, TouchableOpacity } from 'react-native';

export default function BookingId({ route, navigation }) {
  const { id } = route.params;
  const booking = {
    id,
    service: 'Plumbing Repair',
    customer: 'Alice',
    date: 'Nov 6, 2025',
    time: '10:00 AM',
    price: '$120',
    status: 'Pending',
    address: '45 Market Street, Lagos',
    notes: 'Fix leaking kitchen sink',
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f9f9f9', padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 20 }}>
        Booking ID: {booking.id}
      </Text>

      <View
        style={{
          backgroundColor: '#fff',
          borderRadius: 14,
          padding: 16,
          elevation: 2,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: '600' }}>{booking.service}</Text>
        <Text style={{ color: '#777', marginTop: 4 }}>Customer: {booking.customer}</Text>
        <Text style={{ marginTop: 10 }}>Date: {booking.date}</Text>
        <Text>Time: {booking.time}</Text>
        <Text>Address: {booking.address}</Text>
        <Text>Price: {booking.price}</Text>
        <Text>Status: {booking.status}</Text>
        <Text style={{ marginTop: 10, color: '#555' }}>Notes: {booking.notes}</Text>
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
