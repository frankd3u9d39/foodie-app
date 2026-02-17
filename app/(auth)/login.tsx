import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { StatusBar } from 'expo-status-bar';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      console.log('Attempting login with:', { email });
      const user = await login({ email, password });
      console.log('Login successful, user:', user);
      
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
      console.error('Login error:', error);
      console.error('Error response:', error.response?.data);
      
      let errorMessage = 'Invalid credentials';
      
      if (error.code === 'ECONNABORTED' || error.message === 'Network Error') {
        errorMessage = 'Connection timeout. Please check if the backend server is running.';
      } else if (error.response?.status === 403) {
        errorMessage = error.response.data.message || 'Account not active or pending approval';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.errors) {
        const errors = error.response.data.errors;
        errorMessage = Object.values(errors).flat().join('\n');
      } else if (!error.response) {
        errorMessage = 'Cannot connect to server. Please check if backend is running at http://10.224.157.1:8000';
      }
      
      Alert.alert('Login Failed', errorMessage);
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
          <View className="flex-1 px-6 pt-16 pb-8">
            {/* Logo/Title */}
            <View className="items-center mb-12">
              <Image 
                source={require('@/assets/images/Logo.png')} 
                style={{ width: 120, height: 120, marginBottom: 16 }}
                resizeMode="contain"
              />
              <Text className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</Text>
              <Text className="text-gray-500 text-base">Sign in to continue</Text>
            </View>

            {/* Form */}
            <View className="space-y-5">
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
                <Text className="text-sm font-semibold text-gray-700 mb-2">Password</Text>
                <View className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4">
                  <TextInput
                    className="text-base text-gray-900"
                    placeholder="Enter your password"
                    placeholderTextColor="#9CA3AF"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    editable={!loading}
                  />
                </View>
              </View>

              <TouchableOpacity
                className={`bg-primary rounded-2xl py-4 items-center mt-6 shadow-sm ${loading ? 'opacity-70' : ''}`}
                onPress={handleLogin}
                disabled={loading}
                activeOpacity={0.8}
              >
                {loading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="text-white font-bold text-base">Sign In</Text>
                )}
              </TouchableOpacity>

              <View className="flex-row justify-center items-center mt-8">
                <Text className="text-gray-600 text-sm">Don't have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                  <Text className="text-primary font-bold text-sm">Sign Up</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
