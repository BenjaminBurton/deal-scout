import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import { Layout } from '../constants/layout';

const OPTIONS = [
  { value: 0.65, label: '65%', hint: 'Conservative' },
  { value: 0.7, label: '70%', hint: 'Standard' },
  { value: 0.75, label: '75%', hint: 'Aggressive' },
];

const HINTS: Record<number, string> = {
  0.65: 'Conservative — slow/cold markets',
  0.7: 'Standard Subto rule — most markets',
  0.75: 'Aggressive — hot/competitive markets',
};

export default function MultiplierToggle({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>ARV MULTIPLIER</Text>
      <View style={styles.row}>
        {OPTIONS.map(opt => {
          const active = value === opt.value;
          return (
            <TouchableOpacity
              key={opt.value}
              onPress={() => {
                Haptics.selectionAsync();
                onChange(opt.value);
              }}
              style={[styles.btn, active && styles.btnActive]}
              accessibilityLabel={`ARV multiplier ${opt.label}`}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
            >
              <Text style={[styles.btnLabel, active && styles.btnLabelActive]}>{opt.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <Text style={styles.hint}>{HINTS[value]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  label: { ...Typography.captionCaps, color: Colors.muted },
  row: { flexDirection: 'row', gap: 8 },
  btn: {
    flex: 1,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    backgroundColor: Colors.surface,
  },
  btnActive: { borderColor: Colors.green, backgroundColor: Colors.greenDim },
  btnLabel: { ...Typography.bodyMedium, color: Colors.muted },
  btnLabelActive: { color: Colors.green },
  hint: { ...Typography.caption1, color: Colors.muted },
});
