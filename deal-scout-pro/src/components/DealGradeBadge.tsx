import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Layout } from '../constants/layout';
import { Typography } from '../constants/typography';

type Grade = 'strong' | 'marginal' | 'nodeal' | 'empty';

const GRADES = {
  strong: { label: 'STRONG DEAL', bg: '#00c896', color: '#001a12', icon: 'trending-up' as const },
  marginal: { label: 'MARGINAL DEAL', bg: '#f5a623', color: '#1a0a00', icon: 'remove' as const },
  nodeal: { label: 'NO DEAL', bg: '#FF3B30', color: '#ffffff', icon: 'trending-down' as const },
  empty: {
    label: 'NOT ANALYZED',
    bg: '#1e1e30',
    color: '#555570',
    icon: 'help-circle-outline' as const,
  },
};

export default function DealGradeBadge({
  grade,
  compact = false,
}: {
  grade: Grade;
  compact?: boolean;
}) {
  const c = GRADES[grade] || GRADES.empty;
  return (
    <View
      style={[styles.badge, { backgroundColor: c.bg }, compact && styles.compact]}
      accessibilityLabel={`Deal grade: ${c.label}`}
    >
      <Ionicons name={c.icon} size={compact ? 12 : 18} color={c.color} />
      <Text style={[styles.label, { color: c.color }, compact && styles.compactLabel]}>
        {c.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: Layout.radiusMd,
    paddingVertical: 16,
    paddingHorizontal: Layout.md,
    width: '100%',
  },
  compact: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: Layout.radiusSm,
    width: 'auto',
  },
  label: { ...Typography.bodySemiBold, letterSpacing: 2, textTransform: 'uppercase' },
  compactLabel: { fontSize: 11, letterSpacing: 1 },
});
