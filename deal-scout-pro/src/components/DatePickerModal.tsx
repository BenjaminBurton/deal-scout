import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, Platform, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from './PrimaryButton';
import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import { Layout } from '../constants/layout';

interface Props {
  visible: boolean;
  value: Date;
  onClose: () => void;
  onChange: (date: Date) => void;
}

export default function DatePickerModal({ visible, value, onClose, onChange }: Props) {
  if (Platform.OS === 'web') {
    return (
      <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
        <View style={styles.overlay}>
          <View style={styles.webContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Follow-Up Date</Text>
              <TouchableOpacity
                onPress={onClose}
                style={styles.modalClose}
                accessibilityLabel="Close"
                accessibilityRole="button"
              >
                <Ionicons name="close" size={24} color={Colors.text} />
              </TouchableOpacity>
            </View>
            <View style={styles.webPickerContainer}>
              <TextInput
                style={styles.webInput}
                defaultValue={value.toISOString().split('T')[0]}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={Colors.muted}
                onChangeText={(text) => {
                  const parsed = new Date(text);
                  if (!isNaN(parsed.getTime())) {
                    onChange(parsed);
                  }
                }}
                accessibilityLabel="Date input"
              />
              <PrimaryButton label="Done" onPress={onClose} accessibilityLabel="Confirm date" />
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  const DateTimePicker = require('@react-native-community/datetimepicker').default;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Follow-Up Date</Text>
          <TouchableOpacity
            onPress={onClose}
            style={styles.modalClose}
            accessibilityLabel="Close"
            accessibilityRole="button"
          >
            <Ionicons name="close" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
        <View style={styles.datePickerContainer}>
          <DateTimePicker
            value={value}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(_event: unknown, selectedDate?: Date) => {
              if (selectedDate) {
                onChange(selectedDate);
              }
            }}
            themeVariant="dark"
            accessibilityLabel="Select follow-up date"
          />
          <PrimaryButton label="Done" onPress={onClose} accessibilityLabel="Confirm date" />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webContainer: {
    backgroundColor: Colors.bg,
    borderRadius: Layout.radiusLg,
    width: '90%',
    maxWidth: 400,
    overflow: 'hidden',
  },
  webPickerContainer: {
    padding: Layout.screenPadding,
    gap: Layout.lg,
  },
  webInput: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    paddingHorizontal: Layout.md,
    paddingVertical: Layout.sm + 4,
    color: Colors.text,
    ...Typography.body,
    minHeight: Layout.minTouchTarget,
  },
  modalContainer: { flex: 1, backgroundColor: Colors.bg, paddingTop: Layout.lg },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPadding,
    paddingBottom: Layout.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: { ...Typography.title3, color: Colors.text },
  modalClose: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  datePickerContainer: {
    padding: Layout.screenPadding,
    gap: Layout.lg,
  },
});
