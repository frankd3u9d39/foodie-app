import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Modal, Alert, Animated, Image, ActivityIndicator, Linking, AppState } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Ionicons } from '@expo/vector-icons';
import { getWalletBalance, getWalletTransactions, initiateTopup, requestWithdrawal, WalletTransaction } from '@/services/wallet';

export default function WalletScreen() {
  const router = useRouter();
  const [walletBalance, setWalletBalance] = useState(0);
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [showAddMoneyModal, setShowAddMoneyModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [amount, setAmount] = useState('');
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const flipAnimation = useRef(new Animated.Value(0)).current;

  const quickAmounts = [500, 1000, 2000, 5000];

  // Fetch wallet data on mount
  useEffect(() => {
    fetchWalletData();
  }, []);

  // Auto-refresh when app comes to foreground (after payment)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'active') {
        // App has come to the foreground, refresh wallet data silently
        console.log('App came to foreground, refreshing wallet...');
        fetchWalletData(true); // Silent refresh
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const fetchWalletData = async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }
      const [balanceData, transactionsData] = await Promise.all([
        getWalletBalance(),
        getWalletTransactions()
      ]);
      setWalletBalance(balanceData.balance);
      setTransactions(transactionsData);
    } catch (error: any) {
      if (!silent) {
        Alert.alert('Error', error.response?.data?.message || 'Failed to load wallet data');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleAddMoney = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    if (parseFloat(amount) < 100) {
      Alert.alert('Error', 'Minimum amount is ₦100');
      return;
    }

    try {
      setProcessing(true);
      const response = await initiateTopup(parseFloat(amount));
      
      // Open Paystack payment page
      const supported = await Linking.canOpenURL(response.authorization_url);
      if (supported) {
        await Linking.openURL(response.authorization_url);
        setShowAddMoneyModal(false);
        setAmount('');
        
        // Show message to user
        Alert.alert(
          'Payment Initiated',
          'Complete the payment in your browser. Your wallet will be credited automatically after successful payment.',
          [
            {
              text: 'OK',
              onPress: () => {
                // Refresh wallet after a delay to check for updates
                setTimeout(() => fetchWalletData(), 3000);
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', 'Cannot open payment page');
      }
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to initiate payment');
    } finally {
      setProcessing(false);
    }
  };

  const handleWithdraw = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }
    if (parseFloat(amount) > walletBalance) {
      Alert.alert('Error', 'Insufficient balance');
      return;
    }
    if (!bankName || !accountNumber || !accountName) {
      Alert.alert('Error', 'Please fill in all bank details');
      return;
    }
    if (parseFloat(amount) < 500) {
      Alert.alert('Error', 'Minimum withdrawal amount is ₦500');
      return;
    }

    try {
      setProcessing(true);
      await requestWithdrawal({
        amount: parseFloat(amount),
        bank_name: bankName,
        account_number: accountNumber,
        account_name: accountName,
      });
      
      Alert.alert('Success', 'Withdrawal request submitted. It will be processed within 24 hours.');
      setShowWithdrawModal(false);
      setAmount('');
      setBankName('');
      setAccountNumber('');
      setAccountName('');
      fetchWalletData();
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to process withdrawal');
    } finally {
      setProcessing(false);
    }
  };

  const flipCard = () => {
    Animated.timing(flipAnimation, {
      toValue: isCardFlipped ? 0 : 180,
      duration: 600,
      useNativeDriver: true,
    }).start();
    setIsCardFlipped(!isCardFlipped);
  };

  const frontInterpolate = flipAnimation.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnimation.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const frontAnimatedStyle = {
    transform: [{ rotateY: frontInterpolate }],
  };

  const backAnimatedStyle = {
    transform: [{ rotateY: backInterpolate }],
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50 items-center justify-center" edges={['top']}>
        <ActivityIndicator size="large" color="#8B0000" />
        <Text className="text-gray-600 mt-4">Loading wallet...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Header */}
        <View className="px-5 pt-4 pb-6 bg-white border-b border-gray-100">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => router.back()}
              className="w-11 h-11 bg-gray-100 rounded-xl items-center justify-center mr-4"
              activeOpacity={0.7}
            >
              <IconSymbol name="chevron.right" size={24} color="#374151" style={{ transform: [{ rotate: '180deg' }] }} />
            </TouchableOpacity>
            <View className="flex-1">
              <Text className="text-2xl font-bold text-gray-900">My Wallet</Text>
              <Text className="text-sm text-gray-500 mt-1">
                {refreshing ? 'Updating balance...' : 'Manage your wallet'}
              </Text>
            </View>
            <TouchableOpacity onPress={() => fetchWalletData(true)} activeOpacity={0.7} disabled={refreshing}>
              {refreshing ? (
                <ActivityIndicator size="small" color="#374151" />
              ) : (
                <IconSymbol name="arrow.clockwise" size={24} color="#374151" />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Wallet Balance Card - ATM Card Style with Flip */}
        <View className="px-5 pt-6 pb-4">
          <TouchableOpacity activeOpacity={0.9} onPress={flipCard}>
            <View style={{ height: 260 }}>
              {/* Card Front */}
              <Animated.View 
                className="rounded-3xl p-6 shadow-2xl overflow-hidden absolute w-full" 
                style={[
                  { 
                    backgroundColor: '#8B0000',
                    height: 260,
                    backfaceVisibility: 'hidden',
                  },
                  frontAnimatedStyle
                ]}
              >
                {/* Card Background Pattern */}
                <View className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10" style={{ backgroundColor: '#FFFFFF', transform: [{ translateX: 60 }, { translateY: -60 }], zIndex: 0 }} />
                <View className="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10" style={{ backgroundColor: '#FFFFFF', transform: [{ translateX: -40 }, { translateY: 40 }], zIndex: 0 }} />
                
                {/* Card Header */}
                <View className="flex-row items-center justify-between mb-6" style={{ zIndex: 1 }}>
                  <View className="flex-row items-center">
                    <Image 
                      source={require('@/assets/images/Logo.png')} 
                      style={{ width: 50, height: 50, marginRight: 8 }}
                      resizeMode="contain"
                    />
                    <Text className="text-white font-bold text-base">Foodie Wallet</Text>
                  </View>
                  <View className="flex-row items-center">
                    <View className="w-8 h-8 bg-white/30 rounded-full mr-1" />
                    <View className="w-8 h-8 bg-white/50 rounded-full" style={{ marginLeft: -12 }} />
                  </View>
                </View>

                {/* Chip */}
                <View className="mb-5" style={{ zIndex: 1 }}>
                  <View className="w-12 h-10 bg-gradient-to-br rounded-lg" style={{ backgroundColor: '#FFD700' }}>
                    <View className="flex-1 border-2 border-yellow-600/30 rounded-lg m-1" />
                  </View>
                </View>

                {/* Balance */}
                <View className="mb-5" style={{ zIndex: 2}}>
                  <Text className="text-white/80 text-xs font-medium mb-1 tracking-wide">AVAILABLE BALANCE</Text>
                  <Text className="text-white text-3xl font-bold tracking-wide">
                    ₦{walletBalance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                  </Text>
                </View>

                {/* Card Footer */}
                <View className="flex-row items-end justify-between" style={{ zIndex: 1 }}>
                  <View>
                    <Text className="text-white/70 text-xs mb-1">VALID THRU</Text>
                    <Text className="text-white text-sm font-semibold">12/28</Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-white/70 text-xs mb-1">CARD ID</Text>
                    <Text className="text-white text-sm font-mono font-semibold">**** 4289</Text>
                  </View>
                </View>
              </Animated.View>

              {/* Card Back */}
              <Animated.View 
                className="rounded-3xl shadow-2xl overflow-hidden absolute w-full" 
                style={[
                  { 
                    backgroundColor: '#8B0000',
                    height: 240,
                    backfaceVisibility: 'hidden',
                  },
                  backAnimatedStyle
                ]}
              >
                {/* Magnetic Strip */}
                <View className="bg-black h-12 mt-6" />
                
                {/* Signature Strip */}
                <View className="px-6 mt-6">
                  <View className="bg-white h-10 rounded items-end justify-center px-3">
                    <Text className="text-gray-600 italic text-xs font-semibold">Authorized Signature</Text>
                  </View>
                </View>

                {/* CVV Section */}
                <View className="px-6 mt-6">
                  <View className="bg-white/90 rounded-xl p-4">
                    <Text className="text-gray-600 text-xs mb-2">CVV</Text>
                    <Text className="text-gray-900 font-mono font-bold text-lg">***</Text>
                  </View>
                </View>

                {/* Card Info */}
                <View className="px-6 mt-6">
                  <Text className="text-white/70 text-xs leading-5">
                    This card is property of Foodie App. If found, please return to the nearest Foodie office or contact customer service.
                  </Text>
                </View>

                {/* Footer */}
                <View className="px-6 mt-4 flex-row justify-between items-center">
                  <Text className="text-white/60 text-xs">Customer Service: 1-800-FOODIE</Text>
                </View>
              </Animated.View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View className="px-5 pb-6">
          <View className="flex-row justify-between">
            <TouchableOpacity
              className="flex-1 bg-white rounded-2xl p-4 mr-2 items-center shadow-sm border border-gray-100"
              onPress={() => setShowAddMoneyModal(true)}
              activeOpacity={0.7}
            >
              <View className="w-12 h-12 bg-green-50 rounded-full items-center justify-center mb-2">
                <Ionicons name="add-circle" size={28} color="#10B981" />
              </View>
              <Text className="text-gray-900 font-semibold text-sm">Add Money</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1 bg-white rounded-2xl p-4 ml-2 items-center shadow-sm border border-gray-100"
              onPress={() => setShowWithdrawModal(true)}
              activeOpacity={0.7}
            >
              <View className="w-12 h-12 bg-blue-50 rounded-full items-center justify-center mb-2">
                <Ionicons name="arrow-up-circle" size={28} color="#3B82F6" />
              </View>
              <Text className="text-gray-900 font-semibold text-sm">Withdraw</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Transaction History */}
        <View className="px-5">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-bold text-gray-900">Transaction History</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text className="text-primary text-sm font-semibold">View All</Text>
            </TouchableOpacity>
          </View>

          {/* Transaction List */}
          <View className="bg-white rounded-3xl overflow-hidden border border-gray-100">
            {transactions.length === 0 ? (
              <View className="p-8 items-center">
                <IconSymbol name="doc.text" size={48} color="#9CA3AF" />
                <Text className="text-gray-500 mt-4 text-center">No transactions yet</Text>
              </View>
            ) : (
              transactions.map((transaction, index) => {
                const date = new Date(transaction.created_at);
                const formattedDate = date.toLocaleDateString('en-NG');
                const formattedTime = date.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' });
                
                return (
                  <View key={transaction.id}>
                    <View className="p-4 flex-row items-center">
                      <View className={`w-12 h-12 rounded-2xl items-center justify-center mr-4 ${
                        transaction.type === 'credit' ? 'bg-green-50' : 'bg-red-50'
                      }`}>
                        <Ionicons 
                          name={transaction.type === 'credit' ? 'arrow-down-circle' : 'arrow-up-circle'} 
                          size={24} 
                          color={transaction.type === 'credit' ? '#10B981' : '#EF4444'} 
                        />
                      </View>
                      
                      <View className="flex-1">
                        <Text className="text-gray-900 font-semibold text-sm mb-1">{transaction.description}</Text>
                        <Text className="text-gray-500 text-xs">
                          {formattedDate} • {formattedTime}
                          {transaction.reference && ` • ${transaction.reference.substring(0, 12)}...`}
                        </Text>
                      </View>
                      
                      <View className="items-end">
                        <Text className={`font-bold text-base ${
                          transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.type === 'credit' ? '+' : '-'}₦{transaction.amount.toLocaleString()}
                        </Text>
                        <View className={`mt-1 px-2 py-1 rounded-full ${
                          transaction.status === 'completed' ? 'bg-green-50' : 
                          transaction.status === 'pending' ? 'bg-yellow-50' : 'bg-red-50'
                        }`}>
                          <Text className={`text-xs font-medium ${
                            transaction.status === 'completed' ? 'text-green-700' : 
                            transaction.status === 'pending' ? 'text-yellow-700' : 'text-red-700'
                          }`}>
                            {transaction.status}
                          </Text>
                        </View>
                      </View>
                    </View>
                    {index < transactions.length - 1 && <View className="h-px bg-gray-100 mx-4" />}
                  </View>
                );
              })
            )}
          </View>
        </View>
      </ScrollView>

      {/* Add Money Modal */}
      <Modal
        visible={showAddMoneyModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAddMoneyModal(false)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl p-6 pb-10">
            <View className="flex-row items-center justify-between mb-6">
              <Text className="text-xl font-bold text-gray-900">Add Money</Text>
              <TouchableOpacity onPress={() => setShowAddMoneyModal(false)} activeOpacity={0.7}>
                <IconSymbol name="xmark.circle.fill" size={28} color="#9CA3AF" />
              </TouchableOpacity>
            </View>

            <Text className="text-gray-600 text-sm mb-4">Enter amount to add to your wallet</Text>

            {/* Amount Input */}
            <View className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4 mb-4">
              <Text className="text-gray-500 text-xs mb-1">Amount</Text>
              <View className="flex-row items-center">
                <Text className="text-gray-900 text-2xl font-bold mr-2">₦</Text>
                <TextInput
                  className="flex-1 text-gray-900 text-2xl font-bold"
                  placeholder="0.00"
                  placeholderTextColor="#9CA3AF"
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                />
              </View>
            </View>

            {/* Quick Amount Buttons */}
            <Text className="text-gray-600 text-sm mb-3">Quick amounts</Text>
            <View className="flex-row flex-wrap mb-6">
              {quickAmounts.map((quickAmount) => (
                <TouchableOpacity
                  key={quickAmount}
                  className="bg-gray-100 rounded-xl px-4 py-3 mr-2 mb-2"
                  onPress={() => setAmount(quickAmount.toString())}
                  activeOpacity={0.7}
                >
                  <Text className="text-gray-900 font-semibold">₦{quickAmount.toLocaleString()}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Add Money Button */}
            <TouchableOpacity
              className="bg-primary rounded-2xl py-4 items-center"
              onPress={handleAddMoney}
              activeOpacity={0.8}
              style={{ backgroundColor: '#8B0000', opacity: processing ? 0.6 : 1 }}
              disabled={processing}
            >
              {processing ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-white font-bold text-base">Add Money via Paystack</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Withdraw Modal */}
      <Modal
        visible={showWithdrawModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowWithdrawModal(false)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl p-6 pb-10">
            <View className="flex-row items-center justify-between mb-6">
              <Text className="text-xl font-bold text-gray-900">Withdraw Money</Text>
              <TouchableOpacity onPress={() => setShowWithdrawModal(false)} activeOpacity={0.7}>
                <IconSymbol name="xmark.circle.fill" size={28} color="#9CA3AF" />
              </TouchableOpacity>
            </View>

            {/* Available Balance */}
            <View className="bg-blue-50 rounded-2xl p-4 mb-4">
              <Text className="text-blue-600 text-xs font-medium mb-1">Available Balance</Text>
              <Text className="text-blue-900 text-2xl font-bold">₦{walletBalance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</Text>
            </View>

            <Text className="text-gray-600 text-sm mb-4">Enter withdrawal details</Text>

            {/* Amount Input */}
            <View className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-4 mb-4">
              <Text className="text-gray-500 text-xs mb-1">Amount</Text>
              <View className="flex-row items-center">
                <Text className="text-gray-900 text-2xl font-bold mr-2">₦</Text>
                <TextInput
                  className="flex-1 text-gray-900 text-2xl font-bold"
                  placeholder="0.00"
                  placeholderTextColor="#9CA3AF"
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                />
              </View>
            </View>

            {/* Bank Details */}
            <View className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 mb-3">
              <Text className="text-gray-500 text-xs mb-1">Bank Name</Text>
              <TextInput
                className="text-gray-900 text-base"
                placeholder="Enter bank name"
                placeholderTextColor="#9CA3AF"
                value={bankName}
                onChangeText={setBankName}
              />
            </View>

            <View className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 mb-3">
              <Text className="text-gray-500 text-xs mb-1">Account Number</Text>
              <TextInput
                className="text-gray-900 text-base"
                placeholder="Enter account number"
                placeholderTextColor="#9CA3AF"
                value={accountNumber}
                onChangeText={setAccountNumber}
                keyboardType="numeric"
                maxLength={10}
              />
            </View>

            <View className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 mb-4">
              <Text className="text-gray-500 text-xs mb-1">Account Name</Text>
              <TextInput
                className="text-gray-900 text-base"
                placeholder="Enter account name"
                placeholderTextColor="#9CA3AF"
                value={accountName}
                onChangeText={setAccountName}
              />
            </View>

            {/* Withdraw Button */}
            <TouchableOpacity
              className="bg-blue-600 rounded-2xl py-4 items-center"
              onPress={handleWithdraw}
              activeOpacity={0.8}
              style={{ opacity: processing ? 0.6 : 1 }}
              disabled={processing}
            >
              {processing ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-white font-bold text-base">Request Withdrawal</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
