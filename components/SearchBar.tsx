import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onFilterPress?: () => void;
}

export default function SearchBar({ value, onChangeText, placeholder = 'Search restaurants...', onFilterPress }: SearchBarProps) {
  return (
    <View className="flex-row items-center space-x-3">
      <View className="flex-1 flex-row items-center bg-gray-100 rounded-2xl px-4 py-3">
        <IconSymbol name="magnifyingglass" size={20} color="#9CA3AF" />
        <TextInput
          className="flex-1 ml-3 text-base text-gray-900"
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
        />
      </View>
      {onFilterPress && (
        <TouchableOpacity
          onPress={onFilterPress}
          className="bg-primary w-12 h-12 rounded-2xl items-center justify-center"
          activeOpacity={0.8}
        >
          <IconSymbol name="slider.horizontal.3" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
}
