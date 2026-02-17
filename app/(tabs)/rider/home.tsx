import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function RiderHomeScreen() {
  const { user } = useAuth();
  const [isOnline, setIsOnline] = useState(false);

  const stats = [
    { icon: 'shippingbox.fill', label: 'Deliveries Today', value: '12', color: 'bg-blue-50' },
    { icon: 'dollarsign.circle.fill', label: 'Earnings Today', value: '$85', color: 'bg-green-50' },
    { icon: 'star.fill', label: 'Rating', value: '4.8', color: 'bg-yellow-50' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView>
        {/* Header */}
        <View className="px-6 py-4">
          <Text className="text-gray-600 text-sm">Welcome back,</Text>
          <Text className="text-2xl font-bold text-black">{user?.name}</Text>
        </View>

        {/* Online Status */}
        <View className="mx-6 mb-6 bg-gray-50 rounded-2xl p-6">
          <View className="flex-row justify-between items-center">
            <View className="flex-1">
              <Text className="font-bold text-black text-lg mb-2">
                {isOnline ? 'You are Online' : 'You are Offline'}
              </Text>
              <Text className="text-gray-600 text-sm">
                {isOnline ? 'Ready to accept deliveries' : 'Toggle to start accepting deliveries'}
              </Text>
            </View>
            <Switch
              value={isOnline}
              onValueChange={setIsOnline}
              trackColor={{ false: '#E5E5E5', true: '#8B0000' }}
              thumbColor="white"
              style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
            />
          </View>
        </View>

        {/* Stats */}
        <View className="px-6 mb-6">
          <Text className="text-lg font-bold text-black mb-4">Today's Stats</Text>
          {stats.map((stat, index) => (
            <View key={index} className={`${stat.color} rounded-2xl p-4 mb-3 flex-row items-center`}>
              <View className="w-12 h-12 bg-white rounded-full items-center justify-center mr-4">
                <IconSymbol name={stat.icon as any} size={24} color="#8B0000" />
              </View>
              <View className="flex-1">
                <Text className="text-2xl font-bold text-black">{stat.value}</Text>
                <Text className="text-gray-600 text-sm mt-1">{stat.label}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View className="px-6">
          <Text className="text-lg font-bold text-black mb-4">Quick Actions</Text>
          <View className="flex-row flex-wrap -mx-2">
            <TouchableOpacity className="w-1/2 px-2 mb-4">
              <View className="bg-primary rounded-2xl p-4 items-center">
                <IconSymbol name="map.fill" size={32} color="white" />
                <Text className="text-white font-semibold mt-2">View Map</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity className="w-1/2 px-2 mb-4">
              <View className="bg-black rounded-2xl p-4 items-center">
                <IconSymbol name="clock.fill" size={32} color="white" />
                <Text className="text-white font-semibold mt-2">History</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
