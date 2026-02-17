import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function AdminDashboardScreen() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchAnalytics();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/admin/analytics/dashboard');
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

  const stats = [
    { icon: 'person.3.fill', label: 'Total Users', value: analytics?.total_users || '0', color: 'bg-blue-50', iconColor: '#3B82F6' },
    { icon: 'building.2.fill', label: 'Restaurants', value: analytics?.total_restaurants || '0', color: 'bg-purple-50', iconColor: '#A855F7' },
    { icon: 'bag.fill', label: 'Total Orders', value: analytics?.total_orders || '0', color: 'bg-green-50', iconColor: '#10B981' },
    { icon: 'dollarsign.circle.fill', label: 'Revenue', value: `$${analytics?.total_revenue || '0'}`, color: 'bg-yellow-50', iconColor: '#F59E0B' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Header */}
        <View className="px-6 py-4">
          <Text className="text-gray-600 text-sm">Admin Dashboard</Text>
          <Text className="text-2xl font-bold text-black">Welcome, {user?.name}</Text>
        </View>

        {/* Stats Grid */}
        <View className="px-6 py-4">
          <Text className="text-lg font-bold text-black mb-4">Overview</Text>
          <View className="flex-row flex-wrap -mx-2">
            {stats.map((stat, index) => (
              <View key={index} className="w-1/2 px-2 mb-4">
                <View className={`${stat.color} rounded-2xl p-4`}>
                  <View className="w-12 h-12 bg-white rounded-full items-center justify-center mb-3">
                    <IconSymbol name={stat.icon as any} size={24} color={stat.iconColor} />
                  </View>
                  <Text className="text-2xl font-bold text-black">{stat.value}</Text>
                  <Text className="text-gray-600 text-sm mt-1">{stat.label}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Activity */}
        <View className="px-6 py-4">
          <Text className="text-lg font-bold text-black mb-4">Recent Activity</Text>
          {[
            { title: 'New restaurant registered', time: '5 mins ago', icon: 'building.2' },
            { title: 'Order #12345 completed', time: '12 mins ago', icon: 'checkmark.circle' },
            { title: 'New rider joined', time: '1 hour ago', icon: 'person.badge.plus' },
            { title: 'Payment processed', time: '2 hours ago', icon: 'dollarsign' },
          ].map((activity, index) => (
            <View key={index} className="bg-gray-50 rounded-xl p-4 mb-3 flex-row items-center">
              <View className="w-10 h-10 bg-white rounded-full items-center justify-center mr-3">
                <IconSymbol name={activity.icon as any} size={20} color="#666" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-black">{activity.title}</Text>
                <Text className="text-gray-600 text-sm mt-1">{activity.time}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Pending Approvals */}
        <View className="px-6 py-4">
          <Text className="text-lg font-bold text-black mb-4">Pending Approvals</Text>
          <View className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
            <View className="flex-row items-center">
              <IconSymbol name="exclamationmark.triangle.fill" size={24} color="#F59E0B" />
              <View className="flex-1 ml-3">
                <Text className="font-bold text-black">3 Restaurants</Text>
                <Text className="text-gray-600 text-sm mt-1">Waiting for approval</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
