import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import { Layout } from '../constants/layout';

interface Props {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  accessibilityLabel: string;
}

export default function SecondaryButton({
  label,
  onPress,
  disabled = false,
  accessibilityLabel,
}: Props) {
  return (
    <TouchableOpacity
      onPress={() => {
        if (!disabled) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onPress();
        }
      }}
      disabled={disabled}
      activeOpacity={0.7}
      style={[styles.button, disabled && styles.disabled]}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Layout.md,
  },
  disabled: { opacity: 0.4 },
  label: { ...Typography.bodySemiBold, color: Colors.text },
});
