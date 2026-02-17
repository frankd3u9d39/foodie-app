import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function CustomerProfileScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();

  // Helper function to get full image URL
  const getImageUrl = (imagePath: string | undefined) => {
    if (!imagePath) return null;
    
    // If it's already a full URL (http:// or https://), return as is
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }
    
    // If it's a local file URI (file://, content://), return as is
    if (imagePath.startsWith('file://') || imagePath.startsWith('content://')) {
      return imagePath;
    }
    
    // Otherwise, construct full URL from backend
    const baseUrl = 'http://10.224.157.1:8000';
    // Remove leading slash if present
    const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
    return `${baseUrl}${cleanPath}`;
  };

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
    { icon: 'person.circle', title: 'Edit Profile', onPress: () => router.push('/edit-profile') },
    // { icon: 'location.fill', title: 'Addresses', onPress: () => {} },
    { icon: 'creditcard.fill', title: 'Payment Methods', onPress: () => router.push('/payment-methods') },
    { icon: 'bell.fill', title: 'Notifications', onPress: () => {} },
    { icon: 'star.fill', title: 'My Reviews', onPress: () => {} },
    { icon: 'questionmark.circle', title: 'Help & Support', onPress: () => {} },
    { icon: 'doc.text', title: 'Terms & Conditions', onPress: () => {} },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View className="px-5 pt-4 pb-6">
          <Text className="text-2xl font-bold text-gray-900 mb-6">Profile</Text>
          
          {/* Profile Card */}
          <View className="rounded-3xl p-6 mb-6" >
            <View className="flex-row items-center">
              <View className="w-20 h-20 bg-white rounded-full items-center justify-center shadow-lg overflow-hidden border-2 border-gray-100">
                {getImageUrl(user?.profile_image) ? (
                  <Image 
                    source={{ uri: getImageUrl(user?.profile_image) || undefined }} 
                    className="w-full h-full"
                    resizeMode="cover"
                    onError={(error) => {
                      console.log('Image load error:', error.nativeEvent.error);
                      console.log('Attempted URL:', getImageUrl(user?.profile_image));
                    }}
                  />
                ) : (
                  <Text className="text-primary text-3xl font-bold">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </Text>
                )}
              </View>
              <View className="flex-1 ml-4">
                <Text className=" text-xl font-bold mb-1">{user?.name || 'Guest'}</Text>
                <Text className=" text-sm mb-1" style={{ opacity: 0.9 }}>{user?.email || 'No email'}</Text>
                <Text className=" text-sm" style={{ opacity: 0.8 }}>{user?.phone || 'No phone'}</Text>
              </View>
            </View>
          </View>

          {/* Stats Cards */}
          <View className="flex-row mb-6" style={{ gap: 12 }}>
            <View className="flex-1 bg-gray-50 rounded-2xl p-4 items-center border border-gray-100">
              <Text className="text-primary font-bold text-2xl mb-1">12</Text>
              <Text className="text-gray-600 text-xs font-medium">Orders</Text>
            </View>
            <View className="flex-1 bg-gray-50 rounded-2xl p-4 items-center border border-gray-100">
              <Text className="text-primary font-bold text-2xl mb-1">8</Text>
              <Text className="text-gray-600 text-xs font-medium">Reviews</Text>
            </View>
            <View className="flex-1 bg-gray-50 rounded-2xl p-4 items-center border border-gray-100">
              <Text className="text-primary font-bold text-2xl mb-1">3</Text>
              <Text className="text-gray-600 text-xs font-medium">Favorites</Text>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View className="px-5">
          <Text className="text-lg font-bold text-gray-900 mb-4">Account Settings</Text>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              className="flex-row items-center py-4 bg-white rounded-2xl px-4 mb-3 border border-gray-100"
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View className="w-11 h-11 bg-primary/10 rounded-xl items-center justify-center">
                <IconSymbol name={item.icon as any} size={22} color="#8B0000" />
              </View>
              <Text className="flex-1 ml-4 text-base text-gray-900 font-medium">{item.title}</Text>
              <IconSymbol name="chevron.right" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <View className="px-5 py-6">
          <TouchableOpacity
            className="bg-primary rounded-2xl py-4 items-center"
            onPress={handleLogout}
            activeOpacity={0.8}
          >
            <Text className="text-white font-bold text-base">Logout</Text>
          </TouchableOpacity>
        </View>

        <View className="items-center pb-6">
          <Text className="text-gray-400 text-xs">Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
