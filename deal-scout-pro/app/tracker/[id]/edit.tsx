import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  Platform,
  StyleSheet,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import DateTimePicker from '@react-native-community/datetimepicker';
import ScreenWrapper from '../../../src/components/ScreenWrapper';
import SectionLabel from '../../../src/components/SectionLabel';
import InputField from '../../../src/components/InputField';
import CurrencyInput from '../../../src/components/CurrencyInput';
import MultiplierToggle from '../../../src/components/MultiplierToggle';
import SubToToggle from '../../../src/components/SubToToggle';
import StatCard from '../../../src/components/StatCard';
import PrimaryButton from '../../../src/components/PrimaryButton';
import { getDealById, saveDeal, type Deal } from '../../../src/utils/storage';
import {
  parseCurrency,
  formatCurrency,
  calculateSubToPayment,
  calculateSubToEquity,
} from '../../../src/utils/calculations';
import {
  PIPELINE_STAGES,
  SELLER_SITUATIONS,
  LOAN_TYPES,
  formatDate,
} from '../../../src/utils/helpers';
import { Colors } from '../../../src/constants/colors';
import { Typography } from '../../../src/constants/typography';
import { Layout } from '../../../src/constants/layout';

export default function EditDealScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState<Deal | null>(null);
  const [addressError, setAddressError] = useState('');
  const [situationModalVisible, setSituationModalVisible] = useState(false);
  const [loanTypeModalVisible, setLoanTypeModalVisible] = useState(false);
  const [datePickerVisible, setDatePickerVisible] = useState(false);

  useEffect(() => {
    if (id) {
      getDealById(id).then(d => {
        if (!d) {
          router.replace('/(tabs)/tracker');
        } else {
          setForm(d);
        }
      });
    }
  }, [id]);

  if (!form) return <View style={styles.root} />;

  const update = (key: string, value: string | number | boolean) => {
    setForm(prev => (prev ? { ...prev, [key]: value } : prev));
    if (key === 'address' && value) setAddressError('');
  };

  const subToPayment = calculateSubToPayment({
    loanBalance: parseCurrency(form.loanBalance),
    annualRate: parseFloat(form.interestRate) || 0,
    remainingMonths: parseInt(form.remainingMonths, 10) || 0,
  });

  const subToEquity = calculateSubToEquity({
    arv: parseCurrency(form.arv),
    loanBalance: parseCurrency(form.loanBalance),
    repairCosts: parseCurrency(form.repairCosts),
  });

  const handleSave = async () => {
    if (!form.address.trim()) {
      setAddressError('Property address is required.');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    try {
      await saveDeal(form);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.push(`/tracker/${form.id}`);
    } catch {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.nav}>
        <TouchableOpacity
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.back();
          }}
          style={styles.navBtn}
          accessibilityLabel="Go back"
          accessibilityRole="button"
        >
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
          <Text style={styles.navText}>Back</Text>
        </TouchableOpacity>
      </View>

      <ScreenWrapper bottomInset={false}>
        <Text style={styles.title}>Edit Deal</Text>

        <SectionLabel label="PROPERTY INFO" />
        <View style={styles.gap}>
          <InputField
            label="PROPERTY ADDRESS"
            value={form.address}
            onChangeText={v => update('address', v)}
            placeholder="123 Main St, City, State"
            autoCapitalize="words"
            accessibilityLabel="Property address"
          />
          {addressError ? <Text style={styles.error}>{addressError}</Text> : null}
          <View style={styles.row}>
            <View style={styles.half}>
              <CurrencyInput
                label="ASKING PRICE"
                value={form.askingPrice}
                onChangeText={v => update('askingPrice', v)}
                placeholder="250000"
                accessibilityLabel="Asking price"
              />
            </View>
            <View style={styles.half}>
              <CurrencyInput
                label="ESTIMATED ARV"
                value={form.arv}
                onChangeText={v => update('arv', v)}
                placeholder="350000"
                accessibilityLabel="After repair value"
              />
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.half}>
              <CurrencyInput
                label="REPAIR COSTS"
                value={form.repairCosts}
                onChangeText={v => update('repairCosts', v)}
                placeholder="25000"
                accessibilityLabel="Repair costs"
              />
            </View>
            <View style={styles.half}>
              <CurrencyInput
                label="BIRD DOG FEE"
                value={form.birdDogFee}
                onChangeText={v => update('birdDogFee', v)}
                placeholder="5000"
                accessibilityLabel="Bird dog fee"
              />
            </View>
          </View>
          <MultiplierToggle value={form.multiplier} onChange={v => update('multiplier', v)} />

          <View style={styles.pickerRow}>
            <Text style={styles.pickerLabel}>SELLER SITUATION</Text>
            <TouchableOpacity
              onPress={() => {
                Haptics.selectionAsync();
                setSituationModalVisible(true);
              }}
              style={styles.pickerButton}
              accessibilityLabel="Select seller situation"
              accessibilityRole="button"
            >
              <Text
                style={[styles.pickerValue, !form.sellerSituation && styles.pickerPlaceholder]}
              >
                {form.sellerSituation || 'Select situation...'}
              </Text>
              <Ionicons name="chevron-down" size={18} color={Colors.muted} />
            </TouchableOpacity>
          </View>
        </View>

        <SectionLabel label="SELLER CONTACT" />
        <View style={styles.gap}>
          <InputField
            label="SELLER NAME"
            value={form.sellerName}
            onChangeText={v => update('sellerName', v)}
            placeholder="John Doe"
            autoCapitalize="words"
            accessibilityLabel="Seller name"
          />
          <InputField
            label="SELLER PHONE"
            value={form.sellerPhone}
            onChangeText={v => update('sellerPhone', v)}
            placeholder="(555) 123-4567"
            keyboardType="phone-pad"
            accessibilityLabel="Seller phone"
          />
          <InputField
            label="SELLER EMAIL"
            value={form.sellerEmail}
            onChangeText={v => update('sellerEmail', v)}
            placeholder="seller@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            accessibilityLabel="Seller email"
          />
        </View>

        <SectionLabel label="PIPELINE STATUS" />
        <View style={styles.stagesGrid}>
          {PIPELINE_STAGES.map(s => {
            const active = form.stage === s.key;
            return (
              <TouchableOpacity
                key={s.key}
                onPress={() => {
                  Haptics.selectionAsync();
                  update('stage', s.key);
                }}
                style={[
                  styles.stageBtn,
                  active && {
                    borderColor: s.color,
                    backgroundColor: s.color + '20',
                  },
                ]}
                accessibilityLabel={`Stage: ${s.label}`}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
              >
                <Text style={[styles.stageBtnText, active && { color: s.color }]}>{s.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.gap}>
          <View style={styles.pickerRow}>
            <Text style={styles.pickerLabel}>FOLLOW-UP DATE</Text>
            <TouchableOpacity
              onPress={() => {
                Haptics.selectionAsync();
                setDatePickerVisible(true);
              }}
              style={styles.pickerButton}
              accessibilityLabel="Set follow-up date"
              accessibilityRole="button"
            >
              <Text
                style={[styles.pickerValue, !form.followUpDate && styles.pickerPlaceholder]}
              >
                {form.followUpDate ? formatDate(form.followUpDate) : 'Set follow-up date...'}
              </Text>
              <Ionicons name="calendar-outline" size={18} color={Colors.muted} />
            </TouchableOpacity>
          </View>
          <InputField
            label="FOLLOW-UP NOTE"
            value={form.followUpNote}
            onChangeText={v => update('followUpNote', v)}
            placeholder="What to follow up on..."
            multiline
            numberOfLines={3}
            accessibilityLabel="Follow-up note"
          />
        </View>

        <SectionLabel label="SUBJECT-TO DETAILS" />
        <SubToToggle value={form.isSubTo} onValueChange={v => update('isSubTo', v)} />

        {form.isSubTo && (
          <View style={styles.gap}>
            <CurrencyInput
              label="EXISTING LOAN BALANCE"
              value={form.loanBalance}
              onChangeText={v => update('loanBalance', v)}
              placeholder="180000"
              hint="Remaining mortgage principal"
              accessibilityLabel="Existing loan balance"
            />
            <InputField
              label="INTEREST RATE"
              value={form.interestRate}
              onChangeText={v => update('interestRate', v)}
              placeholder="e.g. 4.5"
              keyboardType="decimal-pad"
              accessibilityLabel="Interest rate"
            />
            <InputField
              label="REMAINING TERM"
              value={form.remainingMonths}
              onChangeText={v => update('remainingMonths', v)}
              placeholder="e.g. 312"
              keyboardType="number-pad"
              accessibilityLabel="Remaining term in months"
            />
            <View style={styles.pickerRow}>
              <Text style={styles.pickerLabel}>LOAN TYPE</Text>
              <TouchableOpacity
                onPress={() => {
                  Haptics.selectionAsync();
                  setLoanTypeModalVisible(true);
                }}
                style={styles.pickerButton}
                accessibilityLabel="Select loan type"
                accessibilityRole="button"
              >
                <Text
                  style={[styles.pickerValue, !form.loanType && styles.pickerPlaceholder]}
                >
                  {form.loanType || 'Select loan type...'}
                </Text>
                <Ionicons name="chevron-down" size={18} color={Colors.muted} />
              </TouchableOpacity>
            </View>
            <CurrencyInput
              label="MONTHLY PITI"
              value={form.monthlyPITI}
              onChangeText={v => update('monthlyPITI', v)}
              placeholder="1500"
              hint="Principal + Interest + Tax + Insurance"
              accessibilityLabel="Monthly PITI payment"
            />

            {subToPayment !== null && subToEquity !== null && (
              <View style={styles.subToCalcs}>
                <Text style={styles.subToCalcsTitle}>SUBJECT-TO CALCULATIONS</Text>
                <View style={styles.row}>
                  <View style={styles.half}>
                    <StatCard
                      label="CALC. MONTHLY PMT"
                      value={formatCurrency(subToPayment)}
                      accent={Colors.blue}
                    />
                  </View>
                  <View style={styles.half}>
                    <StatCard
                      label="SUB-TO EQUITY"
                      value={formatCurrency(subToEquity)}
                      accent={Colors.blue}
                    />
                  </View>
                </View>
              </View>
            )}
          </View>
        )}

        <SectionLabel label="NOTES" />
        <View style={styles.gap}>
          <InputField
            value={form.notes}
            onChangeText={v => update('notes', v)}
            placeholder="Deal notes..."
            multiline
            numberOfLines={4}
            accessibilityLabel="Notes"
          />
          <InputField
            label="PREPARED BY"
            value={form.preparedBy}
            onChangeText={v => update('preparedBy', v)}
            placeholder="Your name"
            autoCapitalize="words"
            accessibilityLabel="Prepared by"
          />
        </View>

        <View style={styles.saveAction}>
          <PrimaryButton label="Save Changes" onPress={handleSave} accessibilityLabel="Save changes" />
        </View>
      </ScreenWrapper>

      <Modal
        visible={situationModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSituationModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Seller Situation</Text>
            <TouchableOpacity
              onPress={() => setSituationModalVisible(false)}
              style={styles.modalClose}
              accessibilityLabel="Close"
              accessibilityRole="button"
            >
              <Ionicons name="close" size={24} color={Colors.text} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={SELLER_SITUATIONS.filter(s => s !== '')}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => {
                  Haptics.selectionAsync();
                  update('sellerSituation', item);
                  setSituationModalVisible(false);
                }}
                style={styles.modalItem}
                accessibilityLabel={item}
                accessibilityRole="button"
              >
                <Text style={styles.modalItemText}>{item}</Text>
                {form.sellerSituation === item && (
                  <Ionicons name="checkmark" size={22} color={Colors.green} />
                )}
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>

      <Modal
        visible={loanTypeModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setLoanTypeModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Loan Type</Text>
            <TouchableOpacity
              onPress={() => setLoanTypeModalVisible(false)}
              style={styles.modalClose}
              accessibilityLabel="Close"
              accessibilityRole="button"
            >
              <Ionicons name="close" size={24} color={Colors.text} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={LOAN_TYPES.filter(s => s !== '')}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => {
                  Haptics.selectionAsync();
                  update('loanType', item);
                  setLoanTypeModalVisible(false);
                }}
                style={styles.modalItem}
                accessibilityLabel={item}
                accessibilityRole="button"
              >
                <Text style={styles.modalItemText}>{item}</Text>
                {form.loanType === item && (
                  <Ionicons name="checkmark" size={22} color={Colors.green} />
                )}
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>

      <Modal
        visible={datePickerVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setDatePickerVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Follow-Up Date</Text>
            <TouchableOpacity
              onPress={() => setDatePickerVisible(false)}
              style={styles.modalClose}
              accessibilityLabel="Close"
              accessibilityRole="button"
            >
              <Ionicons name="close" size={24} color={Colors.text} />
            </TouchableOpacity>
          </View>
          <View style={styles.datePickerContainer}>
            <DateTimePicker
              value={form.followUpDate ? new Date(form.followUpDate) : new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(_event, selectedDate) => {
                if (selectedDate) {
                  update('followUpDate', selectedDate.toISOString());
                }
              }}
              themeVariant="dark"
              accessibilityLabel="Select follow-up date"
            />
            <PrimaryButton
              label="Done"
              onPress={() => setDatePickerVisible(false)}
              accessibilityLabel="Confirm date"
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPadding,
    paddingVertical: Layout.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minWidth: 44,
    minHeight: 44,
  },
  navText: { ...Typography.bodyMedium, color: Colors.text },
  title: { ...Typography.largeTitle, color: Colors.text, paddingTop: Layout.md },
  gap: { gap: Layout.md },
  row: { flexDirection: 'row', gap: Layout.sm },
  half: { flex: 1 },
  error: { ...Typography.caption1, color: Colors.red, marginTop: -8 },
  pickerRow: { gap: 6 },
  pickerLabel: { ...Typography.captionCaps, color: Colors.muted },
  pickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    paddingHorizontal: Layout.md,
    minHeight: Layout.minTouchTarget,
    paddingVertical: Layout.sm + 4,
  },
  pickerValue: { ...Typography.body, color: Colors.text },
  pickerPlaceholder: { color: Colors.muted },
  stagesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: Layout.sm,
    marginBottom: Layout.md,
  },
  stageBtn: {
    minHeight: Layout.minTouchTarget,
    paddingHorizontal: Layout.md,
    paddingVertical: Layout.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageBtnText: { ...Typography.caption1, color: Colors.muted },
  subToCalcs: {
    borderWidth: 1,
    borderColor: Colors.blue + '40',
    borderRadius: Layout.radiusMd,
    padding: Layout.md,
    gap: Layout.md,
  },
  subToCalcsTitle: { ...Typography.captionCaps, color: Colors.blue },
  saveAction: { marginTop: Layout.xl, marginBottom: Layout.xxl },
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
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPadding,
    minHeight: Layout.minTouchTarget,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalItemText: { ...Typography.body, color: Colors.text },
  datePickerContainer: {
    padding: Layout.screenPadding,
    gap: Layout.lg,
  },
});
