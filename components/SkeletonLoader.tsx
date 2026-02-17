import React, { useEffect, useRef } from 'react';
import { View, Animated } from 'react-native';

interface SkeletonLoaderProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: any;
}

export default function SkeletonLoader({
  width = '100%',
  height = 20,
  borderRadius = 8,
  style,
}: SkeletonLoaderProps) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: '#E5E7EB',
          opacity,
        },
        style,
      ]}
    />
  );
}

export function RestaurantCardSkeleton() {
  return (
    <View className="bg-white rounded-3xl mb-4 overflow-hidden shadow-sm">
      <SkeletonLoader height={192} borderRadius={0} />
      <View className="p-4">
        <SkeletonLoader width="70%" height={20} style={{ marginBottom: 8 }} />
        <SkeletonLoader width="90%" height={16} style={{ marginBottom: 12 }} />
        <View className="flex-row">
          <SkeletonLoader width={60} height={24} borderRadius={12} style={{ marginRight: 8 }} />
          <SkeletonLoader width={80} height={24} borderRadius={12} />
        </View>
      </View>
    </View>
  );
}
