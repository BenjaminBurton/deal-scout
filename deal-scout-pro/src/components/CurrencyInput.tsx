import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import { Layout } from '../constants/layout';

interface Props {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  hint?: string;
  accessibilityLabel: string;
}

export default function CurrencyInput({
  label,
  value,
  onChangeText,
  placeholder,
  hint,
  accessibilityLabel,
}: Props) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.row, focused && styles.focused]}>
        <Text style={styles.prefix} accessibilityElementsHidden>
          $
        </Text>
        <TextInput
          value={value}
          onChangeText={t => onChangeText(t.replace(/[^0-9.]/g, ''))}
          placeholder={placeholder}
          placeholderTextColor={Colors.muted}
          keyboardType="decimal-pad"
          style={styles.input}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityLabel={accessibilityLabel}
        />
      </View>
      {hint && <Text style={styles.hint}>{hint}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  label: { ...Typography.captionCaps, color: Colors.muted },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    minHeight: Layout.minTouchTarget,
    paddingHorizontal: Layout.md,
  },
  focused: { borderColor: Colors.green },
  prefix: { ...Typography.body, color: Colors.green, marginRight: 4 },
  input: { flex: 1, color: Colors.text, ...Typography.body, paddingVertical: Layout.sm + 4 },
  hint: { ...Typography.caption1, color: Colors.muted },
});
