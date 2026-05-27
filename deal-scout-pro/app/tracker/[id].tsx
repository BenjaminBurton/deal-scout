import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, Alert, Linking, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import ScreenWrapper from '../../src/components/ScreenWrapper';
import SectionLabel from '../../src/components/SectionLabel';
import StageBadge from '../../src/components/StageBadge';
import DealGradeBadge from '../../src/components/DealGradeBadge';
import StatCard from '../../src/components/StatCard';
import PrimaryButton from '../../src/components/PrimaryButton';
import SecondaryButton from '../../src/components/SecondaryButton';
import { getDealById, deleteDeal, type Deal } from '../../src/utils/storage';
import {
  parseCurrency,
  formatCurrency,
  calculateDeal,
  calculateSubToPayment,
  calculateSubToEquity,
} from '../../src/utils/calculations';
import { isDueForFollowUp, formatDate, getStageConfig } from '../../src/utils/helpers';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Layout } from '../../src/constants/layout';

export default function DealDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [deal, setDeal] = useState<Deal | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (id) {
        getDealById(id).then(d => {
          if (!d) {
            router.replace('/(tabs)/tracker');
          } else {
            setDeal(d);
          }
        });
      }
    }, [id])
  );

  if (!deal) return <View style={styles.root} />;

  const results = calculateDeal({
    arv: parseCurrency(deal.arv),
    askingPrice: parseCurrency(deal.askingPrice),
    repairCosts: parseCurrency(deal.repairCosts),
    birdDogFee: parseCurrency(deal.birdDogFee),
    multiplier: deal.multiplier,
  });

  const subToPayment = deal.isSubTo
    ? calculateSubToPayment({
        loanBalance: parseCurrency(deal.loanBalance),
        annualRate: parseFloat(deal.interestRate) || 0,
        remainingMonths: parseInt(deal.remainingMonths, 10) || 0,
      })
    : null;

  const subToEquity = deal.isSubTo
    ? calculateSubToEquity({
        arv: parseCurrency(deal.arv),
        loanBalance: parseCurrency(deal.loanBalance),
        repairCosts: parseCurrency(deal.repairCosts),
      })
    : null;

  const dueFollowUp = isDueForFollowUp(deal);
  const stageConfig = getStageConfig(deal.stage);
  const hasContact = deal.sellerName || deal.sellerPhone || deal.sellerEmail;

  const handleDelete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      'Delete Deal',
      'This will permanently remove this deal from your pipeline. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteDeal(id!);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            router.replace('/(tabs)/tracker');
          },
        },
      ]
    );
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
        <TouchableOpacity
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push(`/tracker/${id}/edit`);
          }}
          style={styles.navBtn}
          accessibilityLabel="Edit deal"
          accessibilityRole="button"
        >
          <Text style={[styles.navText, { color: Colors.green }]}>Edit</Text>
        </TouchableOpacity>
      </View>

      <ScreenWrapper bottomInset={false}>
        <Text style={styles.title}>{deal.address || 'No Address'}</Text>

        <View style={styles.badgesRow}>
          <StageBadge stage={deal.stage} />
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

        <SectionLabel label="DEAL NUMBERS" />
        <View style={styles.statsGrid}>
          <View style={styles.statHalf}>
            <StatCard
              label="ARV"
              value={deal.arv ? formatCurrency(parseCurrency(deal.arv)) : '—'}
            />
          </View>
          <View style={styles.statHalf}>
            <StatCard
              label="ASKING"
              value={
                deal.askingPrice ? formatCurrency(parseCurrency(deal.askingPrice)) : '—'
              }
            />
          </View>
          <View style={styles.statHalf}>
            <StatCard
              label="MAO"
              value={results.mao !== null ? formatCurrency(results.mao) : '—'}
              accent={Colors.green}
            />
          </View>
          <View style={styles.statHalf}>
            <StatCard
              label="DEAL SPREAD"
              value={results.dealSpread !== null ? formatCurrency(results.dealSpread) : '—'}
              accent={
                results.dealSpread !== null && results.dealSpread >= 0 ? Colors.green : Colors.red
              }
            />
          </View>
        </View>

        <View style={styles.analysisBlock}>
          <View style={styles.analysisRow}>
            <Text style={styles.analysisLabel}>Deal Spread</Text>
            <Text
              style={[
                styles.analysisValue,
                {
                  color:
                    results.dealSpread !== null && results.dealSpread >= 0
                      ? Colors.green
                      : Colors.red,
                },
              ]}
            >
              {results.dealSpread !== null ? formatCurrency(results.dealSpread) : '—'}
            </Text>
          </View>
          <View style={styles.analysisDivider} />
          <View style={styles.analysisRow}>
            <Text style={styles.analysisLabel}>Equity</Text>
            <Text style={styles.analysisValue}>
              {results.equity !== null ? formatCurrency(results.equity) : '—'}
            </Text>
          </View>
          <View style={styles.analysisDivider} />
          <View style={styles.analysisRow}>
            <Text style={styles.analysisLabel}>Est. Investor Profit</Text>
            <Text style={[styles.analysisValue, { color: Colors.green }]}>
              {results.investorProfit !== null ? formatCurrency(results.investorProfit) : '—'}
            </Text>
          </View>
        </View>

        {deal.isSubTo && (
          <>
            <SectionLabel label="SUBJECT-TO DETAILS" />
            <View style={styles.subToBlock}>
              <View style={styles.subToRow}>
                <Text style={styles.subToLabel}>Loan Balance</Text>
                <Text style={styles.subToValue}>
                  {deal.loanBalance ? formatCurrency(parseCurrency(deal.loanBalance)) : '—'}
                </Text>
              </View>
              <View style={styles.subToRow}>
                <Text style={styles.subToLabel}>Interest Rate</Text>
                <Text style={styles.subToValue}>
                  {deal.interestRate ? `${deal.interestRate}%` : '—'}
                </Text>
              </View>
              <View style={styles.subToRow}>
                <Text style={styles.subToLabel}>Remaining Term</Text>
                <Text style={styles.subToValue}>
                  {deal.remainingMonths ? `${deal.remainingMonths} months` : '—'}
                </Text>
              </View>
              <View style={styles.subToRow}>
                <Text style={styles.subToLabel}>Loan Type</Text>
                <Text style={styles.subToValue}>{deal.loanType || '—'}</Text>
              </View>
              <View style={styles.subToRow}>
                <Text style={styles.subToLabel}>Monthly PITI</Text>
                <Text style={styles.subToValue}>
                  {deal.monthlyPITI ? formatCurrency(parseCurrency(deal.monthlyPITI)) : '—'}
                </Text>
              </View>
              {subToPayment !== null && subToEquity !== null && (
                <View style={styles.subToCalcsRow}>
                  <View style={styles.statHalf}>
                    <StatCard
                      label="CALC. MONTHLY PMT"
                      value={formatCurrency(subToPayment)}
                      accent={Colors.blue}
                    />
                  </View>
                  <View style={styles.statHalf}>
                    <StatCard
                      label="SUB-TO EQUITY"
                      value={formatCurrency(subToEquity)}
                      accent={Colors.blue}
                    />
                  </View>
                </View>
              )}
            </View>
          </>
        )}

        {hasContact && (
          <>
            <SectionLabel label="SELLER CONTACT" />
            <View style={styles.contactBlock}>
              {deal.sellerName ? (
                <View style={styles.contactRow}>
                  <Ionicons name="person-outline" size={18} color={Colors.muted} />
                  <Text style={styles.contactText}>{deal.sellerName}</Text>
                </View>
              ) : null}
              {deal.sellerPhone ? (
                <TouchableOpacity
                  onPress={() => Linking.openURL(`tel:${deal.sellerPhone}`)}
                  style={styles.contactRow}
                  accessibilityLabel={`Call ${deal.sellerPhone}`}
                  accessibilityRole="button"
                >
                  <Ionicons name="call-outline" size={18} color={Colors.green} />
                  <Text style={[styles.contactText, { color: Colors.green }]}>
                    {deal.sellerPhone}
                  </Text>
                </TouchableOpacity>
              ) : null}
              {deal.sellerEmail ? (
                <TouchableOpacity
                  onPress={() => Linking.openURL(`mailto:${deal.sellerEmail}`)}
                  style={styles.contactRow}
                  accessibilityLabel={`Email ${deal.sellerEmail}`}
                  accessibilityRole="button"
                >
                  <Ionicons name="mail-outline" size={18} color={Colors.green} />
                  <Text style={[styles.contactText, { color: Colors.green }]}>
                    {deal.sellerEmail}
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>
          </>
        )}

        <SectionLabel label="PIPELINE" />
        <View style={styles.pipelineBlock}>
          <View style={styles.pipelineRow}>
            <Text style={styles.pipelineLabel}>Stage</Text>
            <Text style={[styles.pipelineValue, { color: stageConfig.color }]}>
              {stageConfig.label}
            </Text>
          </View>
          {deal.followUpDate ? (
            <View style={styles.pipelineRow}>
              <Text style={styles.pipelineLabel}>Follow-Up</Text>
              <Text style={[styles.pipelineValue, dueFollowUp && { color: Colors.amber }]}>
                {formatDate(deal.followUpDate)}
              </Text>
            </View>
          ) : null}
          {deal.followUpNote ? (
            <View style={styles.pipelineRow}>
              <Text style={styles.pipelineLabel}>Note</Text>
              <Text style={styles.pipelineValue}>{deal.followUpNote}</Text>
            </View>
          ) : null}
        </View>

        {deal.notes ? (
          <>
            <SectionLabel label="NOTES" />
            <View style={styles.notesBlock}>
              <Text style={styles.notesText}>{deal.notes}</Text>
              {deal.preparedBy ? (
                <Text style={styles.preparedBy}>Prepared by: {deal.preparedBy}</Text>
              ) : null}
            </View>
          </>
        ) : null}

        <Text style={styles.timestamps}>
          Added {formatDate(deal.createdAt)} · Updated {formatDate(deal.updatedAt)}
        </Text>

        <View style={styles.actions}>
          <PrimaryButton
            label="Generate Deal Summary"
            onPress={() => {
              router.push({
                pathname: '/analyze/summary',
                params: {
                  form: JSON.stringify({
                    address: deal.address,
                    askingPrice: deal.askingPrice,
                    arv: deal.arv,
                    repairCosts: deal.repairCosts,
                    birdDogFee: deal.birdDogFee,
                    multiplier: deal.multiplier,
                    sellerSituation: deal.sellerSituation,
                    notes: deal.notes,
                    preparedBy: deal.preparedBy,
                  }),
                  results: JSON.stringify(results),
                },
              });
            }}
            accessibilityLabel="Generate Deal Summary"
          />
          <SecondaryButton
            label="Edit Deal"
            onPress={() => router.push(`/tracker/${id}/edit`)}
            accessibilityLabel="Edit Deal"
          />
          <TouchableOpacity
            onPress={handleDelete}
            style={styles.deleteBtn}
            accessibilityLabel="Delete deal"
            accessibilityRole="button"
          >
            <Ionicons name="trash-outline" size={20} color={Colors.red} />
            <Text style={styles.deleteText}>Delete Deal</Text>
          </TouchableOpacity>
        </View>
      </ScreenWrapper>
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
  title: { ...Typography.title2, color: Colors.text, paddingTop: Layout.md },
  badgesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: Layout.md },
  pill: {
    borderWidth: 1,
    borderColor: Colors.blue + '60',
    backgroundColor: Colors.blueDim,
    borderRadius: Layout.radiusSm,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  pillText: { ...Typography.captionCaps },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Layout.sm },
  statHalf: { width: '48%', flexGrow: 1 },
  analysisBlock: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    padding: Layout.md,
    marginTop: Layout.md,
  },
  analysisRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: Layout.minTouchTarget,
  },
  analysisDivider: { height: 1, backgroundColor: Colors.border },
  analysisLabel: { ...Typography.body, color: Colors.textSecondary },
  analysisValue: { ...Typography.bodySemiBold, color: Colors.text },
  subToBlock: {
    borderWidth: 1,
    borderColor: Colors.blue + '40',
    borderRadius: Layout.radiusMd,
    padding: Layout.md,
    gap: Layout.sm,
  },
  subToRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 36,
  },
  subToLabel: { ...Typography.body, color: Colors.textSecondary },
  subToValue: { ...Typography.bodyMedium, color: Colors.text },
  subToCalcsRow: { flexDirection: 'row', gap: Layout.sm, marginTop: Layout.sm },
  contactBlock: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    padding: Layout.md,
    gap: Layout.sm,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Layout.sm,
    minHeight: Layout.minTouchTarget,
  },
  contactText: { ...Typography.body, color: Colors.text },
  pipelineBlock: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    padding: Layout.md,
    gap: Layout.sm,
  },
  pipelineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 36,
  },
  pipelineLabel: { ...Typography.body, color: Colors.textSecondary },
  pipelineValue: { ...Typography.bodyMedium, color: Colors.text },
  notesBlock: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    padding: Layout.md,
  },
  notesText: { ...Typography.body, color: Colors.text, lineHeight: 24 },
  preparedBy: { ...Typography.caption1, color: Colors.textSecondary, marginTop: Layout.sm },
  timestamps: {
    ...Typography.caption1,
    color: Colors.muted,
    textAlign: 'center',
    marginTop: Layout.lg,
  },
  actions: { gap: Layout.md, marginTop: Layout.xl, marginBottom: Layout.xxl },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: Layout.minTouchTarget,
    paddingVertical: Layout.sm,
  },
  deleteText: { ...Typography.bodyMedium, color: Colors.red },
});
