import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

interface CategoryChipProps {
  label: string;
  icon?: string;
  selected?: boolean;
  onPress?: () => void;
}

export default function CategoryChip({ label, icon, selected, onPress }: CategoryChipProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`px-6 py-3 rounded-2xl mr-3 ${
        selected ? 'bg-primary' : 'bg-gray-100'
      }`}
      activeOpacity={0.7}
    >
      <Text className={`font-semibold text-sm ${selected ? 'text-white' : 'text-gray-700'}`}>
        {icon && `${icon} `}{label}
      </Text>
    </TouchableOpacity>
  );
}
