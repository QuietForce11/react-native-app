import { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function Home({ navigation }) {
  const [vendorPosts, setVendorPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { name: 'Plumbing', icon: 'water', color: '#4da6ff' },
    { name: 'Electrical', icon: 'flash', color: '#ff9933' },
    { name: 'Cleaning', icon: 'hammer', color: '#33cc33' },
    { name: 'Painting', icon: 'brush', color: '#cc33ff' },
  ];

  useEffect(() => {
    async function fetchVendorPosts() {
      try {
        const snapshot = await getDocs(collection(db, 'services'));
        const posts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setVendorPosts(posts);
      } catch (e) {
        console.log('Error fetching vendor posts:', e.message);
      } finally {
        setLoading(false);
      }
    }

    fetchVendorPosts();
  }, []);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f9f9f9' }} contentContainerStyle={{ padding: 20 }}>
      
      {/* Header */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 }}>
        <View>
          <Text style={{ fontSize: 22, fontWeight: '700' }}>Hello 👋</Text>
          <Text style={{ color: '#666' }}>Find and book trusted experts</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <Ionicons name="person-circle" size={42} color="#007bff" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={{
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
        elevation: 3,
        marginBottom: 25,
      }}>
        <Ionicons name="search" size={22} color="#666" />
        <TextInput
          placeholder="Search for a service..."
          style={{ marginLeft: 10, flex: 1 }}
          onFocus={() => navigation.navigate('Search')}
        />
      </View>

      {/* Categories */}
      <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 15 }}>Popular Categories</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 25 }}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat.name}
            style={{
              width: '47%',
              backgroundColor: '#fff',
              borderRadius: 16,
              marginBottom: 15,
              alignItems: 'center',
              elevation: 4,
              paddingVertical: 25,
              shadowColor: '#000',
              shadowOpacity: 0.1,
              shadowRadius: 5,
            }}
            onPress={() => navigation.navigate('Search', { category: cat.name })}
          >
            <View style={{
              backgroundColor: cat.color,
              borderRadius: 50,
              padding: 18,
              marginBottom: 10,
              elevation: 5,
            }}>
              <Ionicons name={cat.icon} size={28} color="#fff" />
            </View>
            <Text style={{ fontWeight: '600', fontSize: 16 }}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Vendor Posts */}
      <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 10 }}>Latest Services</Text>
      {loading ? (
        <ActivityIndicator size="large" color="#007bff" style={{ marginVertical: 20 }} />
      ) : (
        vendorPosts.map(post => (
          <TouchableOpacity
            key={post.id}
            style={{
              backgroundColor: '#fff',
              padding: 15,
              borderRadius: 12,
              marginBottom: 15,
              elevation: 3,
            }}
            onPress={() => navigation.navigate('BookingDetails', { id: post.id })}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', marginBottom: 5 }}>{post.title}</Text>
            <Text style={{ color: '#666', marginBottom: 5 }}>{post.description}</Text>
            <Text style={{ fontWeight: '700', color: '#007bff' }}>₦{post.price}</Text>
          </TouchableOpacity>
        ))
      )}

      {/* View My Bookings */}
      <TouchableOpacity
        style={{
          backgroundColor: '#007bff',
          padding: 15,
          borderRadius: 12,
          alignItems: 'center',
          marginTop: 10,
          elevation: 3,
        }}
        onPress={() => navigation.navigate('Booking')}
      >
        <Text style={{ color: '#fff', fontWeight: '600' }}>View My Bookings</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
