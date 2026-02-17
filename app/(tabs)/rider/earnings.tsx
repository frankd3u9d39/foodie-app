import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '@/services/api';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAuth } from '@/context/AuthContext';

export default function RiderEarningsScreen() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Only fetch if user is a rider
    if (user?.role === 'rider') {
      fetchAnalytics();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/rider/analytics');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchAnalytics();
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#8B0000" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View className="px-6 py-4">
          <Text className="text-2xl font-bold text-black mb-6">Earnings</Text>

          {/* Total Earnings Card */}
          <View className="bg-gradient-to-r from-primary to-red-600 rounded-3xl p-6 mb-6">
            <Text className="text-white text-sm mb-2">Total Earnings</Text>
            <Text className="text-white text-4xl font-bold mb-4">
              ${analytics?.total_earnings || '0.00'}
            </Text>
            <View className="flex-row justify-between">
              <View>
                <Text className="text-white/80 text-xs">This Week</Text>
                <Text className="text-white font-bold text-lg">${analytics?.week_earnings || '0'}</Text>
              </View>
              <View>
                <Text className="text-white/80 text-xs">This Month</Text>
                <Text className="text-white font-bold text-lg">${analytics?.month_earnings || '0'}</Text>
              </View>
            </View>
          </View>

          {/* Stats Grid */}
          <View className="flex-row flex-wrap -mx-2 mb-6">
            <View className="w-1/2 px-2 mb-4">
              <View className="bg-blue-50 rounded-2xl p-4">
                <IconSymbol name="shippingbox.fill" size={24} color="#3B82F6" />
                <Text className="text-2xl font-bold text-black mt-3">
                  {analytics?.total_deliveries || '0'}
                </Text>
                <Text className="text-gray-600 text-sm mt-1">Total Deliveries</Text>
              </View>
            </View>
            <View className="w-1/2 px-2 mb-4">
              <View className="bg-green-50 rounded-2xl p-4">
                <IconSymbol name="dollarsign.circle.fill" size={24} color="#10B981" />
                <Text className="text-2xl font-bold text-black mt-3">
                  ${analytics?.avg_per_delivery || '0'}
                </Text>
                <Text className="text-gray-600 text-sm mt-1">Avg per Delivery</Text>
              </View>
            </View>
          </View>

          {/* Recent Earnings */}
          <View>
            <Text className="text-lg font-bold text-black mb-4">Recent Earnings</Text>
            {[1, 2, 3, 4, 5].map((item) => (
              <View key={item} className="bg-gray-50 rounded-xl p-4 mb-3 flex-row justify-between items-center">
                <View className="flex-1">
                  <Text className="font-bold text-black">Order #12345</Text>
                  <Text className="text-gray-600 text-sm mt-1">Dec 15, 2025 • 2:30 PM</Text>
                </View>
                <Text className="text-green-600 font-bold text-lg">+$8.50</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
