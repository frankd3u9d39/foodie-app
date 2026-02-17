import React from 'react';
import { View, Text } from 'react-native';

interface OrderStatusCardProps {
  status: string;
  currentStep?: number;
}

const steps = [
  { label: 'Order Placed', icon: '✓' },
  { label: 'Preparing', icon: '👨‍🍳' },
  { label: 'On the way', icon: '🚗' },
  { label: 'Delivered', icon: '✓' },
];

export default function OrderStatusCard({ status, currentStep = 1 }: OrderStatusCardProps) {
  return (
    <View className="bg-white rounded-3xl p-5 shadow-sm">
      <Text className="text-lg font-bold text-gray-900 mb-5">Order Status</Text>
      
      <View className="space-y-4">
        {steps.map((step, index) => {
          const isActive = index <= currentStep;
          const isCurrent = index === currentStep;
          
          return (
            <View key={index} className="flex-row items-center">
              <View
                className={`w-10 h-10 rounded-full items-center justify-center ${
                  isActive ? 'bg-primary' : 'bg-gray-200'
                }`}
              >
                <Text className={`${isActive ? 'text-white' : 'text-gray-400'} font-bold`}>
                  {step.icon}
                </Text>
              </View>
              
              <View className="flex-1 ml-4">
                <Text
                  className={`font-semibold ${
                    isActive ? 'text-gray-900' : 'text-gray-400'
                  }`}
                >
                  {step.label}
                </Text>
                {isCurrent && (
                  <Text className="text-primary text-xs mt-1">In progress...</Text>
                )}
              </View>
              
              {index < steps.length - 1 && (
                <View
                  className={`absolute left-5 top-10 w-0.5 h-8 ${
                    isActive ? 'bg-primary' : 'bg-gray-200'
                  }`}
                />
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}
