import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Booking({ navigation }) {
  const bookings = [
    { id: 1, title: 'Plumbing Repair', date: 'Nov 6, 2025', status: 'Completed' },
    { id: 2, title: 'Electrical Wiring', date: 'Nov 10, 2025', status: 'Pending' },
    { id: 3, title: 'Home Cleaning', date: 'Nov 12, 2025', status: 'In Progress' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f9f9f9' }} contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 20 }}>My Bookings</Text>

      {bookings.map((b) => (
        <TouchableOpacity
          key={b.id}
          style={{
            backgroundColor: '#fff',
            padding: 15,
            borderRadius: 12,
            marginBottom: 15,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            elevation: 2,
          }}
          onPress={() => navigation.navigate('BookingDetails', { id: b.id })}
        >
          <View>
            <Text style={{ fontWeight: '600', fontSize: 16 }}>{b.title}</Text>
            <Text style={{ color: '#777', marginTop: 4 }}>{b.date}</Text>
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
