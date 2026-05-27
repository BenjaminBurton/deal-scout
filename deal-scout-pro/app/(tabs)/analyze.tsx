import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import ScreenWrapper from '../../src/components/ScreenWrapper';
import SectionLabel from '../../src/components/SectionLabel';
import InputField from '../../src/components/InputField';
import CurrencyInput from '../../src/components/CurrencyInput';
import MultiplierToggle from '../../src/components/MultiplierToggle';
import DealGradeBadge from '../../src/components/DealGradeBadge';
import StatCard from '../../src/components/StatCard';
import PrimaryButton from '../../src/components/PrimaryButton';
import SecondaryButton from '../../src/components/SecondaryButton';
import { parseCurrency, formatCurrency, calculateDeal } from '../../src/utils/calculations';
import { createEmptyDeal, saveDeal } from '../../src/utils/storage';
import { SELLER_SITUATIONS } from '../../src/utils/helpers';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Layout } from '../../src/constants/layout';

export default function AnalyzeScreen() {
  const router = useRouter();
  const [form, setForm] = useState({
    address: '',
    askingPrice: '',
    arv: '',
    repairCosts: '',
    birdDogFee: '',
    multiplier: 0.7,
    sellerSituation: '',
    notes: '',
    preparedBy: '',
  });
  const [situationModalVisible, setSituationModalVisible] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const update = (key: string, value: string | number) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const results = useMemo(
    () =>
      calculateDeal({
        arv: parseCurrency(form.arv),
        askingPrice: parseCurrency(form.askingPrice),
        repairCosts: parseCurrency(form.repairCosts),
        birdDogFee: parseCurrency(form.birdDogFee),
        multiplier: form.multiplier,
      }),
    [form.arv, form.askingPrice, form.repairCosts, form.birdDogFee, form.multiplier]
  );

  const handleGenerateSummary = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push({
      pathname: '/analyze/summary',
      params: { form: JSON.stringify(form), results: JSON.stringify(results) },
    });
  };

  const handleSaveToPipeline = async () => {
    const deal = createEmptyDeal();
    Object.assign(deal, {
      address: form.address,
      askingPrice: form.askingPrice,
      arv: form.arv,
      repairCosts: form.repairCosts,
      birdDogFee: form.birdDogFee,
      multiplier: form.multiplier,
      sellerSituation: form.sellerSituation,
      notes: form.notes,
      preparedBy: form.preparedBy,
    });
    try {
      await saveDeal(deal);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSaveMessage('Deal saved to pipeline!');
      setTimeout(() => setSaveMessage(''), 2500);
      setForm({
        address: '',
        askingPrice: '',
        arv: '',
        repairCosts: '',
        birdDogFee: '',
        multiplier: 0.7,
        sellerSituation: '',
        notes: '',
        preparedBy: '',
      });
    } catch {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  return (
    <ScreenWrapper>
      <Text style={styles.title}>Deal Analyzer</Text>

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
        <MultiplierToggle
          value={form.multiplier}
          onChange={v => update('multiplier', v)}
        />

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
              style={[
                styles.pickerValue,
                !form.sellerSituation && styles.pickerPlaceholder,
              ]}
            >
              {form.sellerSituation || 'Select situation...'}
            </Text>
            <Ionicons name="chevron-down" size={18} color={Colors.muted} />
          </TouchableOpacity>
        </View>
      </View>

      <SectionLabel label="NOTES" />
      <View style={styles.gap}>
        <InputField
          value={form.notes}
          onChangeText={v => update('notes', v)}
          placeholder="Deal notes..."
          multiline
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

      <View style={styles.divider} />
      <SectionLabel label="DEAL ANALYSIS" />

      <View style={styles.gap}>
        <DealGradeBadge grade={results.grade} />
        <View style={styles.row}>
          <View style={styles.half}>
            <StatCard
              label="MAO"
              value={results.mao !== null ? formatCurrency(results.mao) : '—'}
              accent={Colors.green}
              dimIfNull
            />
          </View>
          <View style={styles.half}>
            <StatCard
              label="DEAL SPREAD"
              value={results.dealSpread !== null ? formatCurrency(results.dealSpread) : '—'}
              accent={
                results.dealSpread !== null && results.dealSpread >= 0 ? Colors.green : Colors.red
              }
              dimIfNull
            />
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.half}>
            <StatCard
              label="EQUITY AVAILABLE"
              value={results.equity !== null ? formatCurrency(results.equity) : '—'}
              dimIfNull
            />
          </View>
          <View style={styles.half}>
            <StatCard
              label="EST. INVESTOR PROFIT"
              value={
                results.investorProfit !== null ? formatCurrency(results.investorProfit) : '—'
              }
              accent={Colors.green}
              dimIfNull
            />
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          label="Generate Deal Summary"
          onPress={handleGenerateSummary}
          disabled={!form.arv || !form.askingPrice}
          accessibilityLabel="Generate Deal Summary"
        />
        <SecondaryButton
          label="Save to Pipeline +"
          onPress={handleSaveToPipeline}
          disabled={!form.address}
          accessibilityLabel="Save to Pipeline"
        />
        {saveMessage !== '' && <Text style={styles.saveMsg}>{saveMessage}</Text>}
      </View>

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
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  title: { ...Typography.largeTitle, color: Colors.text, paddingTop: Layout.xl },
  gap: { gap: Layout.md },
  row: { flexDirection: 'row', gap: Layout.sm },
  half: { flex: 1 },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Layout.lg,
  },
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
  actions: { gap: Layout.md, marginTop: Layout.lg },
  saveMsg: { ...Typography.bodyMedium, color: Colors.green, textAlign: 'center' },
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
});
