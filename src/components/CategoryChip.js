import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import colors from '../constants/colors';

export default function CategoryChip({ label, selected, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.selectedChip,
        pressed && styles.pressedChip,
      ]}
    >
      <Text style={[styles.text, selected && styles.selectedText]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    maxWidth: 160,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginRight: 10,
  },
  selectedChip: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  pressedChip: {
    opacity: 0.8,
  },
  text: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  selectedText: {
    color: colors.surface,
  },
});
