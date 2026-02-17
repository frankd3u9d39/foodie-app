import { Tabs, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuth } from '@/context/AuthContext';
import TabBarSpotlight from '@/components/TabBarSpotlight';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/(auth)/login');
    }
  }, [user, loading]);

  if (loading || !user) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </View>
    );
  }

  // Customer tabs
  if (user.role === 'customer') {
    return (
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#FFFFFF',
          tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.6)',
          headerShown: false,
          tabBarBackground: () => <TabBarSpotlight />,
          tabBarStyle: { 
            position: 'absolute',
            bottom: 30,
            left: 20,
            right: 20,
            height: 80,
            width:350,
            marginLeft:5,
            backgroundColor: '#8B0000',
            borderRadius: 35,
            borderTopWidth: 0,
            paddingBottom: 10,
            paddingTop: 10,
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.3,
            shadowRadius: 20,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            marginTop: 4,
          },
          tabBarItemStyle: {
            paddingVertical: 5,
          },
        }}>
        <Tabs.Screen
          name="customer/home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, focused }) => (
              <IconSymbol size={26} name="house.fill" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="customer/search"
          options={{
            title: 'Favorites',
            tabBarIcon: ({ color, focused }) => (
              <IconSymbol size={26} name="heart.fill" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="customer/orders"
          options={{
            title: 'Orders',
            tabBarIcon: ({ color, focused }) => (
              <IconSymbol size={26} name="bag.fill" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="customer/profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, focused }) => (
              <IconSymbol size={26} name="person.fill" color={color} />
            ),
          }}
        />
        {/* Hide other role screens */}
        <Tabs.Screen name="restaurant/dashboard" options={{ href: null }} />
        <Tabs.Screen name="restaurant/menu" options={{ href: null }} />
        <Tabs.Screen name="restaurant/orders" options={{ href: null }} />
        <Tabs.Screen name="restaurant/profile" options={{ href: null }} />
        <Tabs.Screen name="rider/home" options={{ href: null }} />
        <Tabs.Screen name="rider/deliveries" options={{ href: null }} />
        <Tabs.Screen name="rider/earnings" options={{ href: null }} />
        <Tabs.Screen name="rider/profile" options={{ href: null }} />
        <Tabs.Screen name="admin/dashboard" options={{ href: null }} />
        <Tabs.Screen name="admin/users" options={{ href: null }} />
        <Tabs.Screen name="admin/restaurants" options={{ href: null }} />
        <Tabs.Screen name="admin/settings" options={{ href: null }} />
      </Tabs>
    );
  }

  // Restaurant tabs
  if (user.role === 'restaurant') {
    return (
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#FFFFFF',
          tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.6)',
          headerShown: false,
          tabBarStyle: { 
            position: 'absolute',
            bottom: 20,
            left: 20,
            right: 20,
            height: 70,
            width:350,
            marginLeft:5,
            backgroundColor: '#8B0000',
            borderRadius: 35,
            borderTopWidth: 0,
            paddingBottom: 10,
            paddingTop: 10,
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.3,
            shadowRadius: 20,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          
          },
          tabBarItemStyle: {
            paddingVertical: 5,
              marginTop: -13,
          },
        }}>
        <Tabs.Screen
          name="restaurant/dashboard"
          options={{
            title: 'Dashboard',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`} >
                <IconSymbol size={24} name="chart.bar.fill" color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="restaurant/menu"
          options={{
            title: 'Menu',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`}>
                <IconSymbol size={24} name="list.bullet" color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="restaurant/orders"
          options={{
            title: 'Orders',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`}>
                <IconSymbol size={24} name="bag.fill" color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="restaurant/profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`}>
                <IconSymbol size={24} name="person.fill" color={color} />
              </View>
            ),
          }}
        />
        {/* Hide other role screens */}
        <Tabs.Screen name="customer/home" options={{ href: null }} />
        <Tabs.Screen name="customer/search" options={{ href: null }} />
        <Tabs.Screen name="customer/orders" options={{ href: null }} />
        <Tabs.Screen name="customer/profile" options={{ href: null }} />
        <Tabs.Screen name="rider/home" options={{ href: null }} />
        <Tabs.Screen name="rider/deliveries" options={{ href: null }} />
        <Tabs.Screen name="rider/earnings" options={{ href: null }} />
        <Tabs.Screen name="rider/profile" options={{ href: null }} />
        <Tabs.Screen name="admin/dashboard" options={{ href: null }} />
        <Tabs.Screen name="admin/users" options={{ href: null }} />
        <Tabs.Screen name="admin/restaurants" options={{ href: null }} />
        <Tabs.Screen name="admin/settings" options={{ href: null }} />
      </Tabs>
    );
  }

  // Rider tabs
  if (user.role === 'rider') {
    return (
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#FFFFFF',
          tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.6)',
          headerShown: false,
          tabBarStyle: { 
            position: 'absolute',
            bottom: 20,
            left: 20,
            right: 20,
            height: 70,
            backgroundColor: '#8B0000',
            borderRadius: 35,
            borderTopWidth: 0,
            paddingBottom: 10,
            paddingTop: 10,
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.3,
            shadowRadius: 20,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            marginTop: 4,
          },
          tabBarItemStyle: {
            paddingVertical: 5,
          },
        }}>
        <Tabs.Screen
          name="rider/home"
          options={{
            title: 'Home',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`}>
                <IconSymbol size={24} name="house.fill" color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="rider/deliveries"
          options={{
            title: 'Deliveries',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`}>
                <IconSymbol size={24} name="shippingbox.fill" color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="rider/earnings"
          options={{
            title: 'Earnings',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`}>
                <IconSymbol size={24} name="dollarsign.circle.fill" color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="rider/profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`}>
                <IconSymbol size={24} name="person.fill" color={color} />
              </View>
            ),
          }}
        />
        {/* Hide other role screens */}
        <Tabs.Screen name="customer/home" options={{ href: null }} />
        <Tabs.Screen name="customer/search" options={{ href: null }} />
        <Tabs.Screen name="customer/orders" options={{ href: null }} />
        <Tabs.Screen name="customer/profile" options={{ href: null }} />
        <Tabs.Screen name="restaurant/dashboard" options={{ href: null }} />
        <Tabs.Screen name="restaurant/menu" options={{ href: null }} />
        <Tabs.Screen name="restaurant/orders" options={{ href: null }} />
        <Tabs.Screen name="restaurant/profile" options={{ href: null }} />
        <Tabs.Screen name="admin/dashboard" options={{ href: null }} />
        <Tabs.Screen name="admin/users" options={{ href: null }} />
        <Tabs.Screen name="admin/restaurants" options={{ href: null }} />
        <Tabs.Screen name="admin/settings" options={{ href: null }} />
      </Tabs>
    );
  }

  // Admin tabs
  if (user.role === 'admin') {
    return (
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: '#FFFFFF',
          tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.6)',
          headerShown: false,
          tabBarStyle: { 
            position: 'absolute',
            bottom: 20,
            left: 20,
            right: 20,
            height: 70,
            backgroundColor: '#8B0000',
            borderRadius: 35,
            borderTopWidth: 0,
            paddingBottom: 10,
            paddingTop: 10,
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.3,
            shadowRadius: 20,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            marginTop: 4,
          },
          tabBarItemStyle: {
            paddingVertical: 5,
          },
        }}>
        <Tabs.Screen
          name="admin/dashboard"
          options={{
            title: 'Dashboard',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`}>
                <IconSymbol size={24} name="chart.bar.fill" color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="admin/users"
          options={{
            title: 'Users',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`}>
                <IconSymbol size={24} name="person.3.fill" color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="admin/restaurants"
          options={{
            title: 'Restaurants',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`}>
                <IconSymbol size={24} name="building.2.fill" color={color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="admin/settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({ color, focused }) => (
              <View className={`items-center justify-center ${focused ? 'bg-white/20' : ''} w-10 h-10 rounded-xl`}>
                <IconSymbol size={24} name="gearshape.fill" color={color} />
              </View>
            ),
          }}
        />
        {/* Hide other role screens */}
        <Tabs.Screen name="customer/home" options={{ href: null }} />
        <Tabs.Screen name="customer/search" options={{ href: null }} />
        <Tabs.Screen name="customer/orders" options={{ href: null }} />
        <Tabs.Screen name="customer/profile" options={{ href: null }} />
        <Tabs.Screen name="restaurant/dashboard" options={{ href: null }} />
        <Tabs.Screen name="restaurant/menu" options={{ href: null }} />
        <Tabs.Screen name="restaurant/orders" options={{ href: null }} />
        <Tabs.Screen name="restaurant/profile" options={{ href: null }} />
        <Tabs.Screen name="rider/home" options={{ href: null }} />
        <Tabs.Screen name="rider/deliveries" options={{ href: null }} />
        <Tabs.Screen name="rider/earnings" options={{ href: null }} />
        <Tabs.Screen name="rider/profile" options={{ href: null }} />
      </Tabs>
    );
  }

  return null;
}
