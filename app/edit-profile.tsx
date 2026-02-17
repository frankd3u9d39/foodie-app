import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator, Image, ActionSheetIOS, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';
import api from '@/services/api';
import * as ImagePicker from 'expo-image-picker';

export default function EditProfileScreen() {
  const { user, updateUser } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  // Helper function to get full image URL
  const getImageUrl = (imagePath: string | undefined | null) => {
    if (!imagePath) return null;
    
    // If it's already a full URL or local URI, return as is
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://') || 
        imagePath.startsWith('file://') || imagePath.startsWith('content://')) {
      return imagePath;
    }
    
    // Otherwise, construct full URL from backend
    const baseUrl = 'http://10.224.157.1:8000';
    const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
    return `${baseUrl}${cleanPath}`;
  };
  
  const [profileImage, setProfileImage] = useState<string | null>(user?.profile_image || null);
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });

  const pickImage = async (source: 'camera' | 'library') => {
    try {
      let result;
      
      if (source === 'camera') {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission.granted) {
          Alert.alert('Permission Required', 'Camera permission is required to take photos');
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      } else {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
          Alert.alert('Permission Required', 'Photo library permission is required');
          return;
        }
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      }

      if (!result.canceled && result.assets[0]) {
        setProfileImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const handleChangePhoto = () => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['Cancel', 'Take Photo', 'Choose from Library'],
          cancelButtonIndex: 0,
        },
        (buttonIndex) => {
          if (buttonIndex === 1) {
            pickImage('camera');
          } else if (buttonIndex === 2) {
            pickImage('library');
          }
        }
      );
    } else {
      Alert.alert(
        'Change Photo',
        'Choose an option',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Take Photo', onPress: () => pickImage('camera') },
          { text: 'Choose from Library', onPress: () => pickImage('library') },
        ]
      );
    }
  };

  const handleUpdate = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Name is required');
      return;
    }

    if (!formData.email.trim()) {
      Alert.alert('Error', 'Email is required');
      return;
    }

    if (!formData.phone.trim()) {
      Alert.alert('Error', 'Phone is required');
      return;
    }

    setLoading(true);
    try {
      const { updateProfile } = await import('@/services/api');
      
      const response = await updateProfile({
        ...formData,
        profile_image: profileImage || undefined,
      });
      
      // Update user context with the response from backend
      if (updateUser && response.data.user) {
        await updateUser(response.data.user);
      }
      
      Alert.alert('Success', 'Profile updated successfully', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (error: any) {
      console.error('Error updating profile:', error);
      const errorMessage = error.response?.data?.message || 'Failed to update profile';
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-5 pt-4 pb-6">
          <View className="flex-row items-center mb-6">
            <TouchableOpacity
              onPress={() => router.back()}
              className="w-11 h-11 bg-gray-100 rounded-xl items-center justify-center mr-4"
              activeOpacity={0.7}
            >
              <IconSymbol name="chevron.right" size={24} color="#374151" style={{ transform: [{ rotate: '180deg' }] }} />
            </TouchableOpacity>
            <Text className="text-2xl font-bold text-gray-900">Edit Profile</Text>
          </View>

          {/* Avatar Section */}
          <View className="items-center mb-8">
            <View className="w-28 h-28 bg-primary rounded-full items-center justify-center mb-4 overflow-hidden border-4 border-gray-100">
              {profileImage ? (
                <Image 
                  source={{ uri: getImageUrl(profileImage) || undefined }} 
                  className="w-full h-full"
                  resizeMode="cover"
                  onError={(error) => {
                    console.log('Image load error:', error.nativeEvent.error);
                    console.log('Attempted URL:', getImageUrl(profileImage));
                  }}
                />
              ) : (
                <Text className="text-white text-4xl font-bold">
                  {formData.name?.charAt(0).toUpperCase() || 'U'}
                </Text>
              )}
            </View>
            <TouchableOpacity activeOpacity={0.7} onPress={handleChangePhoto}>
              <Text className="text-primary font-semibold text-sm">Change Photo</Text>
            </TouchableOpacity>
          </View>

          {/* Form Fields */}
          <View className="space-y-4">
            {/* Name Field */}
            <View>
              <Text className="text-gray-700 font-semibold mb-2 ml-1">Full Name</Text>
              <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-4 border border-gray-200">
                <IconSymbol name="person.fill" size={20} color="#9CA3AF" />
                <TextInput
                  className="flex-1 ml-3 text-base text-gray-900"
                  placeholder="Enter your name"
                  placeholderTextColor="#9CA3AF"
                  value={formData.name}
                  onChangeText={(text) => setFormData({ ...formData, name: text })}
                />
              </View>
            </View>

            {/* Email Field */}
            <View>
              <Text className="text-gray-700 font-semibold mb-2 ml-1">Email Address</Text>
              <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-4 border border-gray-200">
                <Text className="text-xl">📧</Text>
                <TextInput
                  className="flex-1 ml-3 text-base text-gray-900"
                  placeholder="Enter your email"
                  placeholderTextColor="#9CA3AF"
                  value={formData.email}
                  onChangeText={(text) => setFormData({ ...formData, email: text })}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Phone Field */}
            <View>
              <Text className="text-gray-700 font-semibold mb-2 ml-1">Phone Number</Text>
              <View className="flex-row items-center bg-gray-50 rounded-2xl px-4 py-4 border border-gray-200">
                <Text className="text-xl">📱</Text>
                <TextInput
                  className="flex-1 ml-3 text-base text-gray-900"
                  placeholder="Enter your phone"
                  placeholderTextColor="#9CA3AF"
                  value={formData.phone}
                  onChangeText={(text) => setFormData({ ...formData, phone: text })}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            {/* Address Field */}
            <View>
              <Text className="text-gray-700 font-semibold mb-2 ml-1">Address</Text>
              <View className="flex-row items-start bg-gray-50 rounded-2xl px-4 py-4 border border-gray-200">
                <IconSymbol name="location.fill" size={20} color="#9CA3AF" style={{ marginTop: 2 }} />
                <TextInput
                  className="flex-1 ml-3 text-base text-gray-900"
                  placeholder="Enter your address"
                  placeholderTextColor="#9CA3AF"
                  value={formData.address}
                  onChangeText={(text) => setFormData({ ...formData, address: text })}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                />
              </View>
            </View>
          </View>

          {/* Update Button */}
          <TouchableOpacity
            className={`rounded-2xl py-4 items-center mt-8 ${loading ? 'bg-primary/50' : 'bg-primary'}`}
            onPress={handleUpdate}
            activeOpacity={0.8}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text className="text-white font-bold text-base">Update Profile</Text>
            )}
          </TouchableOpacity>

          {/* Change Password Link */}
          <TouchableOpacity
            className="items-center mt-6"
            activeOpacity={0.7}
          >
            <Text className="text-primary font-semibold text-sm">Change Password</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
