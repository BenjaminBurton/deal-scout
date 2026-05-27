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
  destructive?: boolean;
  accessibilityLabel: string;
}

export default function PrimaryButton({
  label,
  onPress,
  disabled = false,
  destructive = false,
  accessibilityLabel,
}: Props) {
  const handlePress = () => {
    if (disabled) return;
    if (destructive) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.75}
      style={[styles.button, destructive && styles.destructive, disabled && styles.disabled]}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      <Text
        style={[
          styles.label,
          destructive && styles.destructiveLabel,
          disabled && styles.disabledLabel,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.green,
    borderRadius: Layout.radiusMd,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Layout.md,
  },
  destructive: { backgroundColor: Colors.red },
  disabled: { opacity: 0.4 },
  label: { ...Typography.bodySemiBold, color: Colors.greenDark, letterSpacing: 0.5 },
  destructiveLabel: { color: '#fff' },
  disabledLabel: { color: Colors.muted },
});
