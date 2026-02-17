import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { StatusBar } from 'expo-status-bar';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleRegister = async () => {
    if (!name || !email || !phone || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      console.log('Attempting registration with:', { name, email, phone, role: 'customer' });
      
      const user = await register({
        name,
        email,
        phone,
        password,
        password_confirmation: confirmPassword,
        role: 'customer', // Default role, admin will assign actual role
      });
      
      console.log('Registration successful, user:', user);
      
      // Route based on user role from database
      let roleRoute: any;
      switch (user.role) {
        case 'customer':
          roleRoute = '/(tabs)/customer/home';
          break;
        case 'restaurant':
          roleRoute = '/(tabs)/restaurant/dashboard';
          break;
        case 'rider':
          roleRoute = '/(tabs)/rider/home';
          break;
        case 'admin':
          roleRoute = '/(tabs)/admin/dashboard';
          break;
        default:
          roleRoute = '/(tabs)/customer/home';
      }
      router.replace(roleRoute);
    } catch (error: any) {
      console.error('Registration error:', error);
      console.error('Error response:', error.response?.data);
      
      // Handle validation errors
      if (error.response?.data?.errors) {
        const errors = error.response.data.errors;
        const errorMessages = Object.values(errors).flat().join('\n');
        Alert.alert('Registration Failed', errorMessages);
      } else if (error.response?.data?.message) {
        Alert.alert('Registration Failed', error.response.data.message);
      } else if (error.message) {
        Alert.alert('Registration Failed', error.message);
      } else {
        Alert.alert('Registration Failed', 'Unable to connect to server. Please check if the backend is running.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar style="dark" />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View className="px-6 pt-12 pb-8">
            <TouchableOpacity onPress={() => router.back()} className="mb-6">
              <Text className="text-gray-600 text-2xl">←</Text>
            </TouchableOpacity>

            {/* Logo */}
            <View className="items-center mb-8">
              <Image 
                source={require('@/assets/images/Logo.png')} 
                style={{ width: 100, height: 100, marginBottom: 16 }}
                resizeMode="contain"
              />
              <Text className="text-3xl font-bold text-gray-900 mb-2">Create Account</Text>
              <Text className="text-gray-500 text-base">Sign up to get started</Text>
            </View>

            <View className="space-y-4">
              <View>
                <Text className="text-sm font-semibold text-gray-700 mb-2">Full Name</Text>
                <View className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4">
                  <TextInput
                    className="text-base text-gray-900"
                    placeholder="Enter your name"
                    placeholderTextColor="#9CA3AF"
                    value={name}
                    onChangeText={setName}
                    editable={!loading}
                  />
                </View>
              </View>

              <View>
                <Text className="text-sm font-semibold text-gray-700 mb-2">Email Address</Text>
                <View className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4">
                  <TextInput
                    className="text-base text-gray-900"
                    placeholder="Enter your email"
                    placeholderTextColor="#9CA3AF"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    editable={!loading}
                  />
                </View>
              </View>

              <View>
                <Text className="text-sm font-semibold text-gray-700 mb-2">Phone Number</Text>
                <View className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4">
                  <TextInput
                    className="text-base text-gray-900"
                    placeholder="Enter your phone"
                    placeholderTextColor="#9CA3AF"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    editable={!loading}
                  />
                </View>
              </View>

              <View>
                <Text className="text-sm font-semibold text-gray-700 mb-2">Password</Text>
                <View className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4">
                  <TextInput
                    className="text-base text-gray-900"
                    placeholder="Enter password"
                    placeholderTextColor="#9CA3AF"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    editable={!loading}
                  />
                </View>
              </View>

              <View>
                <Text className="text-sm font-semibold text-gray-700 mb-2">Confirm Password</Text>
                <View className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4">
                  <TextInput
                    className="text-base text-gray-900"
                    placeholder="Confirm password"
                    placeholderTextColor="#9CA3AF"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                    editable={!loading}
                  />
                </View>
              </View>

              <TouchableOpacity
                className={`bg-primary rounded-2xl py-4 items-center mt-6 shadow-sm ${loading ? 'opacity-70' : ''}`}
                onPress={handleRegister}
                disabled={loading}
                activeOpacity={0.8}
              >
                {loading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="text-white font-bold text-base">Create Account</Text>
                )}
              </TouchableOpacity>

              <View className="flex-row justify-center items-center mt-6">
                <Text className="text-gray-600 text-sm">Already have an account? </Text>
                <TouchableOpacity onPress={() => router.back()}>
                  <Text className="text-primary font-bold text-sm">Sign In</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
