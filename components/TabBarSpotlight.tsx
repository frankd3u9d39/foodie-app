import React, { useEffect } from 'react';
import { View, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useNavigationState } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function TabBarSpotlight() {
  const state = useNavigationState(state => state);
  const tabCount = state?.routes?.length || 4;
  const currentIndex = state?.index || 0;
  
  const tabBarWidth = width - 40;
  const tabWidth = tabBarWidth / tabCount;
  const translateX = useSharedValue(0);

  useEffect(() => {
    translateX.value = withSpring(currentIndex * tabWidth, {
      damping: 15,
      stiffness: 150,
    });
  }, [currentIndex, tabWidth]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', borderRadius: 35 }}>
      {/* Top indicator bar only */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: 0,
            width: tabWidth * 0.25,
            height: 3,
            backgroundColor: '#FFFFFF',
            borderRadius: 2,
            left: tabWidth * 0.375,
          },
          animatedStyle,
        ]}
      />
    </View>
  );
}
