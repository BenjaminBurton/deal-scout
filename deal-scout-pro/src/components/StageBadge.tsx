import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getStageConfig } from '../utils/helpers';
import { Typography } from '../constants/typography';
import { Layout } from '../constants/layout';

export default function StageBadge({ stage }: { stage: string }) {
  const config = getStageConfig(stage);
  return (
    <View
      style={[
        styles.badge,
        { borderColor: config.color + '60', backgroundColor: config.color + '20' },
      ]}
    >
      <Text style={[styles.label, { color: config.color }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderWidth: 1,
    borderRadius: Layout.radiusSm,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  label: { ...Typography.captionCaps },
});
