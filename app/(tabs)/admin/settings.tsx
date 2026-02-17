import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function AdminSettingsScreen() {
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

  const settingsSections = [
    {
      title: 'General',
      items: [
        { icon: 'gearshape', title: 'App Settings', onPress: () => {} },
        { icon: 'bell.fill', title: 'Notifications', onPress: () => {} },
        { icon: 'globe', title: 'Language', onPress: () => {} },
      ],
    },
    {
      title: 'Business',
      items: [
        { icon: 'percent', title: 'Commission Rates', onPress: () => {} },
        { icon: 'tag.fill', title: 'Promo Codes', onPress: () => {} },
        { icon: 'dollarsign.circle', title: 'Payment Settings', onPress: () => {} },
      ],
    },
    {
      title: 'System',
      items: [
        { icon: 'doc.text', title: 'Terms & Conditions', onPress: () => {} },
        { icon: 'shield.fill', title: 'Privacy Policy', onPress: () => {} },
        { icon: 'info.circle', title: 'About', onPress: () => {} },
      ],
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView>
        {/* Header */}
        <View className="px-6 py-6 items-center border-b border-gray-100">
          <View className="w-24 h-24 bg-primary rounded-full items-center justify-center mb-4">
            <IconSymbol name="person.fill" size={40} color="white" />
          </View>
          <Text className="text-2xl font-bold text-black">{user?.name}</Text>
          <Text className="text-gray-600 mt-1">{user?.email}</Text>
          <View className="bg-red-100 px-3 py-1 rounded-full mt-2">
            <Text className="text-red-800 text-xs font-semibold">ADMIN</Text>
          </View>
        </View>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} className="px-6 py-4">
            <Text className="text-sm font-bold text-gray-500 uppercase mb-3">{section.title}</Text>
            {section.items.map((item, itemIndex) => (
              <TouchableOpacity
                key={itemIndex}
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
        ))}

        {/* Logout Button */}
        <View className="px-6 py-4">
          <TouchableOpacity
            className="bg-red-50 rounded-xl py-4 items-center"
            onPress={handleLogout}
          >
            <Text className="text-primary font-bold text-base">Logout</Text>
          </TouchableOpacity>
        </View>

        <View className="items-center py-4">
          <Text className="text-gray-400 text-sm">Foodie Admin v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
