import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import { Layout } from '../constants/layout';

export default function SubToToggle({
  value,
  onValueChange,
}: {
  value: boolean;
  onValueChange: (v: boolean) => void;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.textBlock}>
        <Text style={styles.label}>Subject-To Deal</Text>
        <Text style={styles.sub}>Seller has an existing mortgage to assume</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: Colors.border2, true: Colors.green }}
        thumbColor="#fff"
        accessibilityLabel="Toggle Subject-To deal mode"
        accessibilityRole="switch"
        accessibilityState={{ checked: value }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: Layout.minTouchTarget,
    paddingVertical: Layout.sm,
  },
  textBlock: { flex: 1, marginRight: Layout.md },
  label: { ...Typography.bodyMedium, color: Colors.text },
  sub: { ...Typography.caption1, color: Colors.muted, marginTop: 2 },
});
