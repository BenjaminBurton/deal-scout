import React from 'react';
import { Text, View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import { Layout } from '../constants/layout';

export default function SectionLabel({ label, style }: { label: string; style?: ViewStyle }) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.text} accessibilityRole="header">
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: Layout.lg, paddingBottom: Layout.sm },
  text: { ...Typography.captionCaps, color: Colors.muted },
});
