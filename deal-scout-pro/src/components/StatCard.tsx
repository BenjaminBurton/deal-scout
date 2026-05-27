import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import { Layout } from '../constants/layout';

interface Props {
  label: string;
  value: string;
  accent?: string;
  dimIfNull?: boolean;
}

export default function StatCard({ label, value, accent, dimIfNull = false }: Props) {
  const isEmpty = !value || value === '—';
  return (
    <View
      style={[
        styles.card,
        accent && !isEmpty && { borderColor: accent + '40' },
        dimIfNull && isEmpty && styles.dim,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, accent && !isEmpty && { color: accent }]}>
        {value || '—'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    padding: Layout.md,
    minHeight: 72,
    justifyContent: 'space-between',
  },
  dim: { opacity: 0.4 },
  label: { ...Typography.captionCaps, color: Colors.muted, marginBottom: 8 },
  value: { ...Typography.title3, color: Colors.text },
});
