import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import ScreenWrapper from '../../src/components/ScreenWrapper';
import SectionLabel from '../../src/components/SectionLabel';
import DealCard from '../../src/components/DealCard';
import PrimaryButton from '../../src/components/PrimaryButton';
import SecondaryButton from '../../src/components/SecondaryButton';
import EmptyState from '../../src/components/EmptyState';
import { getAllDeals, type Deal } from '../../src/utils/storage';
import { PIPELINE_STAGES, isDueForFollowUp, getStageConfig } from '../../src/utils/helpers';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Layout } from '../../src/constants/layout';

export default function DashboardScreen() {
  const router = useRouter();
  const [deals, setDeals] = useState<Deal[]>([]);

  useFocusEffect(
    useCallback(() => {
      getAllDeals().then(setDeals);
    }, [])
  );

  const followUpCount = deals.filter(isDueForFollowUp).length;
  const recentDeals = deals.slice(0, 5);

  const stageCounts = PIPELINE_STAGES.map(s => ({
    ...s,
    count: deals.filter(d => d.stage === s.key).length,
  }));

  if (deals.length === 0) {
    return (
      <ScreenWrapper>
        <View style={styles.header}>
          <Text style={styles.appTitle}>Deal Scout Pro</Text>
          <Text style={styles.appSubtitle}>Bird Dog Deal Analyzer</Text>
        </View>
        <EmptyState
          iconName="briefcase-outline"
          title="No Deals Yet"
          message="Start by analyzing a deal or adding one to your pipeline."
          actionLabel="Analyze New Deal"
          onAction={() => router.push('/(tabs)/analyze')}
        />
        <View style={styles.actions}>
          <SecondaryButton
            label="Add to Pipeline"
            onPress={() => router.push('/tracker/new')}
            accessibilityLabel="Add to Pipeline"
          />
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={styles.appTitle}>Deal Scout Pro</Text>
        <Text style={styles.appSubtitle}>Bird Dog Deal Analyzer</Text>
      </View>

      {followUpCount > 0 && (
        <TouchableOpacity
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push('/(tabs)/tracker');
          }}
          activeOpacity={0.75}
          style={styles.alertBanner}
          accessibilityLabel={`You have ${followUpCount} follow-up${followUpCount > 1 ? 's' : ''} due. Tap to view.`}
          accessibilityRole="button"
        >
          <Ionicons name="alarm" size={22} color={Colors.amber} />
          <Text style={styles.alertText}>
            You have {followUpCount} follow-up{followUpCount > 1 ? 's' : ''} due.
          </Text>
        </TouchableOpacity>
      )}

      <SectionLabel label="PIPELINE OVERVIEW" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipsScroll}
        contentContainerStyle={styles.chipsContent}
      >
        {stageCounts.map(s => (
          <View
            key={s.key}
            style={[styles.chip, s.count === 0 && styles.chipDim]}
            accessibilityLabel={`${s.label}: ${s.count} deals`}
          >
            <Text style={[styles.chipCount, { color: s.color }]}>{s.count}</Text>
            <Text style={styles.chipLabel}>{s.label}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.sectionHeader}>
        <SectionLabel label="RECENT DEALS" />
        <TouchableOpacity
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push('/(tabs)/tracker');
          }}
          style={styles.seeAll}
          accessibilityLabel="See all deals"
          accessibilityRole="button"
        >
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.dealsList}>
        {recentDeals.map(deal => (
          <DealCard
            key={deal.id}
            deal={deal}
            onPress={() => router.push(`/tracker/${deal.id}`)}
          />
        ))}
      </View>

      <SectionLabel label="QUICK ACTIONS" />
      <View style={styles.actions}>
        <PrimaryButton
          label="Analyze New Deal"
          onPress={() => router.push('/(tabs)/analyze')}
          accessibilityLabel="Analyze New Deal"
        />
        <SecondaryButton
          label="Add to Pipeline"
          onPress={() => router.push('/tracker/new')}
          accessibilityLabel="Add to Pipeline"
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: Layout.xl, paddingBottom: Layout.sm },
  appTitle: { ...Typography.largeTitle, color: Colors.text },
  appSubtitle: { ...Typography.caption1, color: Colors.muted, marginTop: 4 },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.amberDim,
    borderWidth: 1,
    borderColor: Colors.amber + '40',
    borderRadius: Layout.radiusMd,
    padding: Layout.md,
    minHeight: Layout.minTouchTarget,
    marginTop: Layout.md,
  },
  alertText: { ...Typography.bodyMedium, color: Colors.amber, flex: 1 },
  chipsScroll: { marginTop: Layout.sm },
  chipsContent: { gap: 8, paddingRight: Layout.md },
  chip: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    paddingVertical: Layout.sm,
    paddingHorizontal: Layout.md,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 80,
  },
  chipDim: { opacity: 0.35 },
  chipCount: { ...Typography.title3, marginBottom: 2 },
  chipLabel: { ...Typography.caption2, color: Colors.muted },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAll: { minHeight: Layout.minTouchTarget, justifyContent: 'center', paddingHorizontal: Layout.sm },
  seeAllText: { ...Typography.subheadlineMedium, color: Colors.green },
  dealsList: { gap: Layout.md },
  actions: { gap: Layout.md, marginTop: Layout.md },
});
