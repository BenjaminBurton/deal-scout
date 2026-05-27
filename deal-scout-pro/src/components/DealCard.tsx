import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { parseCurrency, formatCurrency, calculateDeal } from '../utils/calculations';
import { shortAddress, isDueForFollowUp } from '../utils/helpers';
import StageBadge from './StageBadge';
import DealGradeBadge from './DealGradeBadge';
import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import { Layout } from '../constants/layout';
import type { Deal } from '../utils/storage';

export default function DealCard({ deal, onPress }: { deal: Deal; onPress: () => void }) {
  const results = calculateDeal({
    arv: parseCurrency(deal.arv),
    askingPrice: parseCurrency(deal.askingPrice),
    repairCosts: parseCurrency(deal.repairCosts),
    birdDogFee: parseCurrency(deal.birdDogFee),
    multiplier: deal.multiplier,
  });

  const dueFollowUp = isDueForFollowUp(deal);

  return (
    <TouchableOpacity
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      activeOpacity={0.75}
      style={[styles.card, dueFollowUp && styles.cardDue]}
      accessibilityLabel={`Deal at ${deal.address || 'no address'}. Stage: ${deal.stage}. Tap to view details.`}
      accessibilityRole="button"
    >
      <View style={styles.header}>
        <Text style={styles.address} numberOfLines={1}>
          {shortAddress(deal.address)}
        </Text>
        <StageBadge stage={deal.stage} />
      </View>

      <View style={styles.badges}>
        <DealGradeBadge grade={results.grade} compact />
        {deal.isSubTo && (
          <View style={styles.pill}>
            <Text style={[styles.pillText, { color: Colors.blue }]}>SUB-TO</Text>
          </View>
        )}
        {dueFollowUp && (
          <View
            style={[
              styles.pill,
              { borderColor: Colors.amber + '60', backgroundColor: Colors.amberDim },
            ]}
          >
            <Text style={[styles.pillText, { color: Colors.amber }]}>FOLLOW-UP DUE</Text>
          </View>
        )}
      </View>

      <View style={styles.numbers}>
        {[
          {
            label: 'ARV',
            value: deal.arv ? formatCurrency(parseCurrency(deal.arv)) : '—',
            color: Colors.text,
          },
          {
            label: 'MAO',
            value: results.mao ? formatCurrency(results.mao) : '—',
            color: Colors.green,
          },
          {
            label: 'Asking',
            value: deal.askingPrice ? formatCurrency(parseCurrency(deal.askingPrice)) : '—',
            color: Colors.text,
          },
        ].map(n => (
          <View key={n.label}>
            <Text style={styles.numLabel}>{n.label}</Text>
            <Text style={[styles.numValue, { color: n.color }]}>{n.value}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusLg,
    padding: Layout.md,
    gap: 12,
  },
  cardDue: { borderColor: Colors.amber },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  address: { ...Typography.bodyMedium, color: Colors.text, flex: 1 },
  badges: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  pill: {
    borderWidth: 1,
    borderColor: Colors.blue + '60',
    backgroundColor: Colors.blueDim,
    borderRadius: Layout.radiusSm,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  pillText: { ...Typography.captionCaps },
  numbers: { flexDirection: 'row', gap: Layout.lg },
  numLabel: { ...Typography.captionCaps, color: Colors.muted, marginBottom: 2 },
  numValue: { ...Typography.subheadlineMedium },
});
