import React from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import { Layout } from '../constants/layout';

interface Props {
  children: React.ReactNode;
  scrollable?: boolean;
  padding?: boolean;
  bottomInset?: boolean;
}

export default function ScreenWrapper({
  children,
  scrollable = true,
  padding = true,
  bottomInset = true,
}: Props) {
  const insets = useSafeAreaInsets();
  const paddingBottom = bottomInset
    ? Layout.tabBarHeight + insets.bottom + Layout.lg
    : insets.bottom + Layout.md;

  const content = (
    <View style={[styles.inner, padding && styles.padded, { paddingBottom }]}>
      {children}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {scrollable ? (
        <ScrollView
          style={styles.root}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  inner: { paddingTop: Layout.md },
  padded: { paddingHorizontal: Layout.screenPadding },
});
