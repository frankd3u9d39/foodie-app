import React from 'react';
import { View, TouchableOpacity, Text, Dimensions } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { IconSymbol } from '@/components/ui/icon-symbol';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface TabBarProps extends BottomTabBarProps {}

const CustomTabBar: React.FC<TabBarProps> = ({ state, descriptors, navigation }) => {
  const tabWidth = width / state.routes.length;
  const translateX = useSharedValue(0);

  React.useEffect(() => {
    translateX.value = withSpring(state.index * tabWidth, {
      damping: 15,
      stiffness: 150,
    });
  }, [state.index, tabWidth]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const getIconName = (routeName: string) => {
    switch (routeName) {
      case 'customer/home':
        return 'house.fill';
      case 'customer/search':
        return 'heart.fill';
      case 'customer/orders':
        return 'bag.fill';
      case 'customer/profile':
        return 'person.fill';
      default:
        return 'house.fill';
    }
  };

  const getLabel = (routeName: string) => {
    switch (routeName) {
      case 'customer/home':
        return 'Home';
      case 'customer/search':
        return 'Favorites';
      case 'customer/orders':
        return 'Orders';
      case 'customer/profile':
        return 'Profile';
      default:
        return routeName;
    }
  };

  return (
    <View className="bg-white" style={{ paddingBottom: 20 }}>
      {/* Top indicator bar */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: 0,
            width: tabWidth * 0.3,
            height: 3,
            backgroundColor: '#8B0000',
            borderRadius: 2,
            left: tabWidth * 0.35,
          },
          animatedStyle,
        ]}
      />
      
      {/* Large glowing spotlight background */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: -5,
            width: tabWidth,
            height: 75,
            borderRadius: 40,
            backgroundColor: '#8B0000',
            opacity: 0.08,
          },
          animatedStyle,
        ]}
      />
      
      {/* Medium glow layer */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: 5,
            width: tabWidth * 0.8,
            height: 55,
            borderRadius: 30,
            backgroundColor: '#8B0000',
            opacity: 0.12,
            left: tabWidth * 0.1,
          },
          animatedStyle,
        ]}
      />
      
      {/* Inner concentrated glow */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: 15,
            width: tabWidth * 0.5,
            height: 35,
            borderRadius: 20,
            backgroundColor: '#8B0000',
            opacity: 0.15,
            left: tabWidth * 0.25,
          },
          animatedStyle,
        ]}
      />

      <View className="flex-row" style={{ height: 60 }}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              className="flex-1 items-center justify-center"
              style={{ paddingTop: 10 }}
            >
              <IconSymbol
                name={getIconName(route.name)}
                size={24}
                color={isFocused ? '#8B0000' : '#9CA3AF'}
              />
              <Text
                className={`text-xs mt-1 ${
                  isFocused ? 'text-primary font-semibold' : 'text-gray-400'
                }`}
              >
                {getLabel(route.name)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default CustomTabBar;
