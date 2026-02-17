import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function AdminUsersScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'customer' | 'restaurant' | 'rider'>('all');

  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'customer', status: 'active' },
    { id: 2, name: 'Pizza Palace', email: 'pizza@example.com', role: 'restaurant', status: 'active' },
    { id: 3, name: 'Mike Rider', email: 'mike@example.com', role: 'rider', status: 'active' },
  ];

  const getRoleBadgeColor = (role: string) => {
    const colors: any = {
      customer: 'bg-blue-100 text-blue-800',
      restaurant: 'bg-purple-100 text-purple-800',
      rider: 'bg-green-100 text-green-800',
      admin: 'bg-red-100 text-red-800',
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 py-4">
        <Text className="text-2xl font-bold text-black mb-4">Users</Text>

        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-3 mb-4">
          <IconSymbol name="magnifyingglass" size={20} color="#666" />
          <TextInput
            className="flex-1 ml-3 text-base"
            placeholder="Search users..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Filter Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
          {['all', 'customer', 'restaurant', 'rider'].map((f) => (
            <TouchableOpacity
              key={f}
              className={`px-4 py-2 rounded-full mr-2 ${
                filter === f ? 'bg-primary' : 'bg-gray-100'
              }`}
              onPress={() => setFilter(f as any)}
            >
              <Text className={`font-semibold capitalize ${
                filter === f ? 'text-white' : 'text-gray-700'
              }`}>
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView className="flex-1 px-6">
        {users.map((user) => (
          <TouchableOpacity
            key={user.id}
            className="bg-white rounded-2xl p-4 mb-4 border border-gray-100 shadow-sm"
          >
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-primary rounded-full items-center justify-center mr-3">
                <Text className="text-white font-bold text-lg">
                  {user.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View className="flex-1">
                <Text className="font-bold text-black text-base">{user.name}</Text>
                <Text className="text-gray-600 text-sm mt-1">{user.email}</Text>
              </View>
              <View className={`px-3 py-1 rounded-full ${getRoleBadgeColor(user.role)}`}>
                <Text className="text-xs font-semibold capitalize">{user.role}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
