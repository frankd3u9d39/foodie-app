import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl, Alert, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import api from '@/services/api';
import { useAuth } from '@/context/AuthContext';

export default function RestaurantOrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'preparing' | 'ready'>('all');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    if (user?.role === 'restaurant') {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/restaurant/orders');
      setOrders(response.data.data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchOrders();
  };

  const updateOrderStatus = async (orderId: number, status: string) => {
    try {
      await api.put(`/restaurant/orders/${orderId}/status`, { status });
      Alert.alert('Success', `Order status updated to ${status}`);
      fetchOrders();
      setShowDetailsModal(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to update order status');
    }
  };

  const viewOrderDetails = (order: any) => {
    setSelectedOrder(order);
    setShowDetailsModal(true);
  };

  const getStatusColor = (status: string) => {
    const colors: any = {
      pending: 'bg-yellow-100 text-yellow-800',
      accepted: 'bg-blue-100 text-blue-800',
      preparing: 'bg-purple-100 text-purple-800',
      ready: 'bg-green-100 text-green-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter((o: any) => o.order_status === filter);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#8B0000" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 py-4">
        <Text className="text-2xl font-bold text-black mb-4">Orders</Text>

        {/* Filter Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
          {['all', 'pending', 'preparing', 'ready'].map((f) => (
            <TouchableOpacity
              key={f}
              className={`px-4 py-2 rounded-full mr-2 ${
                filter === f ? 'bg-primary' : 'bg-gray-100'
              }`}
              onPress={() => setFilter(f as any)}
            >
              <Text className={`font-semibold capitalize ${
                filter === f ? 'text-white' : 'text-gray-700'
              }`}>
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        className="flex-1 px-6"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {filteredOrders.length === 0 ? (
          <View className="py-12 items-center">
            <Text className="text-gray-500">No orders found</Text>
          </View>
        ) : (
          filteredOrders.map((order: any) => (
            <TouchableOpacity 
              key={order.id} 
              className="bg-white rounded-2xl p-4 mb-4 border border-gray-100 shadow-sm"
              onPress={() => viewOrderDetails(order)}
              activeOpacity={0.7}
            >
              <View className="flex-row justify-between items-start mb-3">
                <View className="flex-1">
                  <Text className="font-bold text-black text-base">Order #{order.order_number}</Text>
                  <Text className="text-gray-600 text-sm mt-1">{order.customer?.name}</Text>
                  <Text className="text-gray-500 text-xs mt-1">
                    {new Date(order.created_at).toLocaleString()}
                  </Text>
                </View>
                <View className={`px-3 py-1 rounded-full ${getStatusColor(order.order_status)}`}>
                  <Text className="text-xs font-semibold capitalize">{order.order_status}</Text>
                </View>
              </View>

              <View className="border-t border-gray-100 pt-3 mb-3">
                <Text className="text-gray-700 text-sm">
                  {order.order_items?.length || 0} item(s)
                </Text>
              </View>

              <View className="flex-row justify-between items-center">
                <Text className="font-bold text-black text-lg">₦{order.total_amount}</Text>
                <View className="flex-row items-center">
                  <Text className="text-primary text-sm font-semibold mr-2">View Details</Text>
                  <Ionicons name="chevron-forward" size={16} color="#8B0000" />
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Order Details Modal */}
      <Modal
        visible={showDetailsModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowDetailsModal(false)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl max-h-[90%]">
            {/* Modal Header */}
            <View className="flex-row justify-between items-center p-6 border-b border-gray-100">
              <View>
                <Text className="text-xl font-bold text-black">Order #{selectedOrder?.order_number}</Text>
                <Text className="text-gray-600 text-sm mt-1">
                  {selectedOrder?.created_at && new Date(selectedOrder.created_at).toLocaleString()}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setShowDetailsModal(false)}>
                <Ionicons name="close-circle" size={32} color="#999" />
              </TouchableOpacity>
            </View>

            <ScrollView className="flex-1">
              {/* Status */}
              <View className="p-6 border-b border-gray-100">
                <Text className="text-sm text-gray-600 mb-2">Status</Text>
                <View className={`px-4 py-2 rounded-full self-start ${getStatusColor(selectedOrder?.order_status)}`}>
                  <Text className="text-sm font-semibold capitalize">{selectedOrder?.order_status}</Text>
                </View>
              </View>

              {/* Customer Info */}
              <View className="p-6 border-b border-gray-100">
                <Text className="text-sm text-gray-600 mb-3">Customer Information</Text>
                <View className="bg-gray-50 rounded-xl p-4">
                  <View className="flex-row items-center mb-2">
                    <Ionicons name="person" size={18} color="#666" />
                    <Text className="ml-3 text-black">{selectedOrder?.customer?.name}</Text>
                  </View>
                  <View className="flex-row items-center mb-2">
                    <Ionicons name="call" size={18} color="#666" />
                    <Text className="ml-3 text-black">{selectedOrder?.customer?.phone || 'N/A'}</Text>
                  </View>
                  <View className="flex-row items-start">
                    <Ionicons name="location" size={18} color="#666" />
                    <Text className="ml-3 text-black flex-1">{selectedOrder?.delivery_address || 'N/A'}</Text>
                  </View>
                </View>
              </View>

              {/* Order Items */}
              <View className="p-6 border-b border-gray-100">
                <Text className="text-sm text-gray-600 mb-3">Order Items</Text>
                {selectedOrder?.order_items?.map((item: any, idx: number) => (
                  <View key={idx} className="bg-gray-50 rounded-xl p-4 mb-3">
                    <View className="flex-row justify-between items-start mb-2">
                      <View className="flex-1">
                        <Text className="font-semibold text-black">{item.menu_item?.name}</Text>
                        <Text className="text-gray-600 text-sm mt-1">Quantity: {item.quantity}</Text>
                        {item.special_instructions && (
                          <Text className="text-gray-500 text-xs mt-1 italic">
                            Note: {item.special_instructions}
                          </Text>
                        )}
                      </View>
                      <Text className="font-bold text-black">₦{item.subtotal}</Text>
                    </View>
                  </View>
                ))}
              </View>

              {/* Payment Summary */}
              <View className="p-6 border-b border-gray-100">
                <Text className="text-sm text-gray-600 mb-3">Payment Summary</Text>
                <View className="space-y-2">
                  <View className="flex-row justify-between mb-2">
                    <Text className="text-gray-700">Subtotal</Text>
                    <Text className="text-gray-700">₦{selectedOrder?.subtotal || selectedOrder?.total_amount}</Text>
                  </View>
                  <View className="flex-row justify-between mb-2">
                    <Text className="text-gray-700">Delivery Fee</Text>
                    <Text className="text-gray-700">₦{selectedOrder?.delivery_fee || 0}</Text>
                  </View>
                  {selectedOrder?.discount_amount > 0 && (
                    <View className="flex-row justify-between mb-2">
                      <Text className="text-green-600">Discount</Text>
                      <Text className="text-green-600">-₦{selectedOrder?.discount_amount}</Text>
                    </View>
                  )}
                  <View className="flex-row justify-between pt-2 border-t border-gray-200">
                    <Text className="font-bold text-black text-lg">Total</Text>
                    <Text className="font-bold text-black text-lg">₦{selectedOrder?.total_amount}</Text>
                  </View>
                  <View className="flex-row justify-between mt-2">
                    <Text className="text-gray-600">Payment Method</Text>
                    <Text className="text-gray-700 capitalize">{selectedOrder?.payment_method || 'Cash'}</Text>
                  </View>
                </View>
              </View>

              {/* Action Buttons */}
              <View className="p-6">
                {selectedOrder?.order_status === 'pending' && (
                  <View className="space-y-3">
                    <TouchableOpacity
                      className="bg-primary rounded-xl py-4 items-center"
                      onPress={() => updateOrderStatus(selectedOrder.id, 'accepted')}
                      style={{ backgroundColor: '#8B0000' }}
                    >
                      <Text className="text-white font-bold text-base">Accept Order</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      className="bg-red-100 rounded-xl py-4 items-center"
                      onPress={() => {
                        Alert.alert(
                          'Reject Order',
                          'Are you sure you want to reject this order?',
                          [
                            { text: 'Cancel', style: 'cancel' },
                            {
                              text: 'Reject',
                              style: 'destructive',
                              onPress: () => updateOrderStatus(selectedOrder.id, 'cancelled'),
                            },
                          ]
                        );
                      }}
                    >
                      <Text className="text-red-600 font-bold text-base">Reject Order</Text>
                    </TouchableOpacity>
                  </View>
                )}
                {selectedOrder?.order_status === 'accepted' && (
                  <TouchableOpacity
                    className="bg-purple-500 rounded-xl py-4 items-center"
                    onPress={() => updateOrderStatus(selectedOrder.id, 'preparing')}
                  >
                    <Text className="text-white font-bold text-base">Start Preparing</Text>
                  </TouchableOpacity>
                )}
                {selectedOrder?.order_status === 'preparing' && (
                  <TouchableOpacity
                    className="bg-green-500 rounded-xl py-4 items-center"
                    onPress={() => updateOrderStatus(selectedOrder.id, 'ready')}
                  >
                    <Text className="text-white font-bold text-base">Mark as Ready</Text>
                  </TouchableOpacity>
                )}
                {selectedOrder?.order_status === 'ready' && (
                  <View className="bg-green-50 rounded-xl p-4 items-center">
                    <Ionicons name="checkmark-circle" size={48} color="#10B981" />
                    <Text className="text-green-700 font-semibold mt-2">Order is ready for pickup/delivery</Text>
                  </View>
                )}
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
