import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function RestaurantProfileScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isOpen, setIsOpen] = React.useState(true);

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

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView>
        {/* Header */}
        <View className="px-6 py-6 items-center border-b border-gray-100">
          <View className="w-24 h-24 bg-primary rounded-full items-center justify-center mb-4">
            <IconSymbol name="building.2.fill" size={40} color="white" />
          </View>
          <Text className="text-2xl font-bold text-black">{user?.restaurant?.business_name}</Text>
          <Text className="text-gray-600 mt-1">{user?.email}</Text>
        </View>

        {/* Restaurant Status */}
        <View className="px-6 py-4 border-b border-gray-100">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="font-bold text-black text-base">Restaurant Status</Text>
              <Text className="text-gray-600 text-sm mt-1">
                {isOpen ? 'Currently accepting orders' : 'Currently closed'}
              </Text>
            </View>
            <Switch
              value={isOpen}
              onValueChange={setIsOpen}
              trackColor={{ false: '#E5E5E5', true: '#8B0000' }}
              thumbColor="white"
            />
          </View>
        </View>

        {/* Menu Items */}
        <View className="px-6 py-4">
          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
              <IconSymbol name="building.2" size={20} color="#666" />
            </View>
            <Text className="flex-1 ml-4 text-base text-black">Restaurant Info</Text>
            <IconSymbol name="chevron.right" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
              <IconSymbol name="clock" size={20} color="#666" />
            </View>
            <Text className="flex-1 ml-4 text-base text-black">Operating Hours</Text>
            <IconSymbol name="chevron.right" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
              <IconSymbol name="bell.fill" size={20} color="#666" />
            </View>
            <Text className="flex-1 ml-4 text-base text-black">Notifications</Text>
            <IconSymbol name="chevron.right" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
            <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
              <IconSymbol name="questionmark.circle" size={20} color="#666" />
            </View>
            <Text className="flex-1 ml-4 text-base text-black">Help & Support</Text>
            <IconSymbol name="chevron.right" size={20} color="#999" />
          </TouchableOpacity>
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
