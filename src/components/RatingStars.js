import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import colors from '../constants/colors';

export default function RatingStars({ rating, showValue = true, size = 14 }) {
  const roundedRating = Math.round(Number(rating) || 0);

  return (
    <View style={styles.container}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Ionicons
          key={`star-${index + 1}`}
          name={index < roundedRating ? 'star' : 'star-outline'}
          size={size}
          color={colors.star}
        />
      ))}
      {showValue ? <Text style={styles.value}>{Number(rating || 0).toFixed(1)}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  value: {
    marginLeft: 4,
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
  },
});
