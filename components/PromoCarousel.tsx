import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, Dimensions, TouchableOpacity, NativeSyntheticEvent, NativeScrollEvent, Image, ImageSourcePropType } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const CARD_SPACING = 10;
const CARD_WIDTH = width - 40 - CARD_SPACING; // 20px padding on each side + spacing

interface PromoItem {
  id: number;
  title: string;
  subtitle: string;
  discount: string;
  image: ImageSourcePropType;
  backgroundColor: string;
}

const PROMO_ITEMS: PromoItem[] = [
  {
    id: 1,
    title: 'Get 50% Off',
    subtitle: 'On your first order',
    discount: '50%',
    image: require('@/assets/images/burger2.png'),
    backgroundColor: '#8B0000',
  },
  {
    id: 2,
    title: 'Pizza Special',
    subtitle: 'Buy 1 Get 1 Free',
    discount: '50%',
    image: require('@/assets/images/pizza.png'),
    backgroundColor: '#DC2626',
  },
  {
    id: 3,
    title: 'Rice and Chicken',
    subtitle: 'Half price on all rolls',
    discount: '50%',
    image: require('@/assets/images/Rice1.png'),
    backgroundColor: '#B91C1C',
  },
];

export default function PromoCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const translateX = useSharedValue(0);

  // Marquee animation
  const marqueeText = '🎄 Christmas Special: Get 25% OFF on all orders! 🎅 Use code: XMAS2025 ⭐ Limited time offer! 🎁  ';
  
  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(-width * 2, {
        duration: 20000,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / (CARD_WIDTH + CARD_SPACING));
    setActiveIndex(index);
  };

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % PROMO_ITEMS.length;
        scrollViewRef.current?.scrollTo({
          x: nextIndex * (CARD_WIDTH + CARD_SPACING),
          animated: true,
        });
        return nextIndex;
      });
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <View className="px-5 mb-6">
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled={false}
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + CARD_SPACING}
        snapToAlignment="start"
      >
        {PROMO_ITEMS.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.9}
            style={{
              width: CARD_WIDTH,
              marginRight: index < PROMO_ITEMS.length - 1 ? CARD_SPACING : 0,
            }}
          >
            <View
              className="rounded-3xl p-6 overflow-hidden"
              style={{ backgroundColor: item.backgroundColor }}
            >
              <View className="flex-row justify-between items-center">
                <View className="flex-1">
                  <Text className="text-white text-2xl font-bold mb-2">{item.title}</Text>
                  <Text className="text-white/90 text-base mb-4">{item.subtitle}</Text>
                  <TouchableOpacity className="bg-white px-4 py-3 rounded-full self-start">
                    <Text className="text-primary font-bold text-sm">Order Now</Text>
                  </TouchableOpacity>
                </View>
                <View className="items-center">
                 <Image source={item.image} style={{ width: 80, height: 80, marginBottom: 2 }} resizeMode="contain"/>
                  <View className="bg-white/20 px-4 py-2 rounded-full mt-2">
                    <Text className="text-white font-bold text">{item.discount} OFF</Text>
                  </View>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Pagination Dots */}
      <View className="flex-row justify-center items-center mt-4">
        {PROMO_ITEMS.map((_, index) => (
          <View
            key={index}
            className={`h-2 rounded-full mx-1 ${
              index === activeIndex ? 'w-8 bg-primary' : 'w-2 bg-gray-300'
            }`}
          />
        ))}
      </View>

      {/* Christmas Marquee */}
      <View className="mt-4 bg-primary/10 rounded-2xl overflow-hidden py-3">
        <View style={{ flexDirection: 'row' }}>
          <Animated.View style={[{ flexDirection: 'row' }, animatedStyle]}>
            {[...Array(3)].map((_, i) => (
              <Text
                key={i}
                className="text-primary font-bold text-base mx-8"
                style={{ width: width }}
              >
                🎄 Christmas Special: Get 25% OFF on all orders! 🎅 Use code: XMAS2025 ⭐ Limited time offer! 🎁
              </Text>
            ))}
          </Animated.View>
        </View>
      </View>
    </View>
  );
}
