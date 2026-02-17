import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function RiderProfileScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const menuItems = [
    { icon: 'person.circle', title: 'Edit Profile', onPress: () => {} },
    { icon: 'car.fill', title: 'Vehicle Info', onPress: () => {} },
    { icon: 'doc.text', title: 'Documents', onPress: () => {} },
    { icon: 'bell.fill', title: 'Notifications', onPress: () => {} },
    { icon: 'chart.bar.fill', title: 'Performance', onPress: () => {} },
    { icon: 'questionmark.circle', title: 'Help & Support', onPress: () => {} },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView>
        {/* Header */}
        <View className="px-6 py-6 items-center border-b border-gray-100">
          <View className="w-24 h-24 bg-primary rounded-full items-center justify-center mb-4">
            <Text className="text-white text-3xl font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </Text>
          </View>
          <Text className="text-2xl font-bold text-black">{user?.name}</Text>
          <Text className="text-gray-600 mt-1">{user?.email}</Text>
          <View className="flex-row items-center mt-3">
            <IconSymbol name="star.fill" size={16} color="#FCD34D" />
            <Text className="text-gray-700 ml-1 font-semibold">4.8 Rating</Text>
          </View>
        </View>

        {/* Stats */}
        <View className="px-6 py-6 flex-row justify-around border-b border-gray-100">
          <View className="items-center">
            <Text className="text-2xl font-bold text-black">156</Text>
            <Text className="text-gray-600 text-sm mt-1">Deliveries</Text>
          </View>
          <View className="items-center">
            <Text className="text-2xl font-bold text-black">98%</Text>
            <Text className="text-gray-600 text-sm mt-1">Success Rate</Text>
          </View>
          <View className="items-center">
            <Text className="text-2xl font-bold text-black">$1,245</Text>
            <Text className="text-gray-600 text-sm mt-1">Total Earned</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View className="px-6 py-4">
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              className="flex-row items-center py-4 border-b border-gray-100"
              onPress={item.onPress}
            >
              <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
                <IconSymbol name={item.icon as any} size={20} color="#666" />
              </View>
              <Text className="flex-1 ml-4 text-base text-black">{item.title}</Text>
              <IconSymbol name="chevron.right" size={20} color="#999" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <View className="px-6 py-4">
          <TouchableOpacity
            className="bg-red-50 rounded-xl py-4 items-center"
            onPress={handleLogout}
          >
            <Text className="text-primary font-bold text-base">Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
