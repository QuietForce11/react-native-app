import { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Search({ navigation }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  function onSearch(text) {
    setQuery(text);
    if (text.length > 1) {
      const all = [
        { id: '1', name: 'Plumbing Services', category: 'Home Repair' },
        { id: '2', name: 'Electrical Fix', category: 'Maintenance' },
        { id: '3', name: 'Carpentry Work', category: 'Home Improvement' },
      ];
      setResults(all.filter(i => i.name.toLowerCase().includes(text.toLowerCase())));
    } else setResults([]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#f9f9f9', padding: 20 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#fff',
          borderRadius: 12,
          paddingHorizontal: 12,
          elevation: 2,
        }}
      >
        <Ionicons name="search" size={22} color="#777" />
        <TextInput
          placeholder="Search for services..."
          value={query}
          onChangeText={onSearch}
          style={{ flex: 1, marginLeft: 10, fontSize: 16 }}
        />
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('BookingDetails', { id: item.id })}
            style={{
              backgroundColor: '#fff',
              marginTop: 15,
              padding: 15,
              borderRadius: 12,
              elevation: 2,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.name}</Text>
            <Text style={{ color: '#777', marginTop: 4 }}>{item.category}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          query.length > 1 ? (
            <Text style={{ textAlign: 'center', marginTop: 20, color: '#999' }}>
              No services found
            </Text>
          ) : null
        }
      />
    </View>
  );
}
