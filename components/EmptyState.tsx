import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface EmptyStateProps {
  emoji?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({
  emoji = '📦',
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View className="py-20 items-center px-8">
      <Text className="text-7xl mb-4">{emoji}</Text>
      <Text className="text-gray-900 text-xl font-bold text-center mb-2">{title}</Text>
      {description && (
        <Text className="text-gray-500 text-sm text-center mb-6">{description}</Text>
      )}
      {actionLabel && onAction && (
        <TouchableOpacity
          onPress={onAction}
          className="bg-primary px-8 py-3 rounded-2xl"
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold">{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
