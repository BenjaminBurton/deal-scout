import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Platform, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import DealGradeBadge from '../../src/components/DealGradeBadge';
import StatCard from '../../src/components/StatCard';
import { formatCurrency, parseCurrency, getTodayFormatted } from '../../src/utils/calculations';
import type { DealGrade, DealResults } from '../../src/utils/calculations';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Layout } from '../../src/constants/layout';

export default function SummaryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ form: string; results: string }>();

  if (!params.form || !params.results) {
    router.replace('/(tabs)/analyze');
    return null;
  }

  const form = JSON.parse(params.form) as {
    address: string;
    askingPrice: string;
    arv: string;
    repairCosts: string;
    birdDogFee: string;
    multiplier: number;
    sellerSituation: string;
    notes: string;
    preparedBy: string;
  };

  const results = JSON.parse(params.results) as DealResults;

  const handleShare = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const html = `
      <html>
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { font-family: -apple-system, sans-serif; padding: 32px; background: #080810; color: #e8e8f0; }
            .header { border-bottom: 2px solid #00c896; padding-bottom: 16px; margin-bottom: 24px; }
            .title { color: #00c896; font-size: 22px; font-weight: 700; margin: 0; }
            .subtitle { color: #555570; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; margin-top: 4px; }
            .date { color: #aaaabf; font-size: 12px; float: right; }
            .section { margin-bottom: 24px; }
            .section-title { color: #555570; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 12px; }
            .grid { display: flex; flex-wrap: wrap; gap: 12px; }
            .stat { background: #0d0d1a; border: 1px solid #1e1e30; border-radius: 12px; padding: 16px; flex: 1; min-width: 45%; }
            .stat-label { color: #555570; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; }
            .stat-value { font-size: 20px; font-weight: 600; margin-top: 8px; }
            .grade { text-align: center; padding: 16px; border-radius: 12px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 16px; }
            .strong { background: #00c896; color: #001a12; }
            .marginal { background: #f5a623; color: #1a0a00; }
            .nodeal { background: #FF3B30; color: #fff; }
            .empty { background: #1e1e30; color: #555570; }
            .notes { background: #0d0d1a; border: 1px solid #1e1e30; border-radius: 12px; padding: 16px; }
            .footer { text-align: center; color: #555570; font-size: 12px; margin-top: 32px; padding-top: 16px; border-top: 1px solid #1e1e30; }
            .green { color: #00c896; }
            .red { color: #FF3B30; }
          </style>
        </head>
        <body>
          <div class="header">
            <span class="date">${getTodayFormatted()}</span>
            <p class="title">DEAL SCOUT PRO</p>
            <p class="subtitle">DEAL ANALYSIS REPORT</p>
          </div>

          <div class="section">
            <h2 style="font-size: 20px; margin: 0 0 8px;">${form.address || 'No Address'}</h2>
            ${form.sellerSituation ? `<span style="background: #1e1e30; padding: 4px 10px; border-radius: 8px; font-size: 12px;">${form.sellerSituation}</span>` : ''}
          </div>

          <div class="grade ${results.grade}">
            ${results.grade === 'strong' ? 'STRONG DEAL' : results.grade === 'marginal' ? 'MARGINAL DEAL' : results.grade === 'nodeal' ? 'NO DEAL' : 'NOT ANALYZED'}
          </div>

          <div class="section">
            <p class="section-title">PROPERTY NUMBERS</p>
            <div class="grid">
              <div class="stat"><p class="stat-label">ARV</p><p class="stat-value">${formatCurrency(parseCurrency(form.arv))}</p></div>
              <div class="stat"><p class="stat-label">ASKING PRICE</p><p class="stat-value">${formatCurrency(parseCurrency(form.askingPrice))}</p></div>
              <div class="stat"><p class="stat-label">REPAIRS</p><p class="stat-value">${formatCurrency(parseCurrency(form.repairCosts))}</p></div>
              <div class="stat"><p class="stat-label">MULTIPLIER</p><p class="stat-value">${Math.round(form.multiplier * 100)}%</p></div>
              <div class="stat"><p class="stat-label">BIRD DOG FEE</p><p class="stat-value">${formatCurrency(parseCurrency(form.birdDogFee))}</p></div>
              <div class="stat"><p class="stat-label">MAO</p><p class="stat-value green">${results.mao !== null ? formatCurrency(results.mao) : '—'}</p></div>
            </div>
          </div>

          <div class="section">
            <p class="section-title">ANALYSIS</p>
            <div class="grid">
              <div class="stat"><p class="stat-label">DEAL SPREAD</p><p class="stat-value ${results.dealSpread !== null && results.dealSpread >= 0 ? 'green' : 'red'}">${results.dealSpread !== null ? formatCurrency(results.dealSpread) : '—'}</p></div>
              <div class="stat"><p class="stat-label">EQUITY</p><p class="stat-value">${results.equity !== null ? formatCurrency(results.equity) : '—'}</p></div>
              <div class="stat"><p class="stat-label">EST. INVESTOR PROFIT</p><p class="stat-value green">${results.investorProfit !== null ? formatCurrency(results.investorProfit) : '—'}</p></div>
            </div>
          </div>

          ${form.notes ? `<div class="section"><p class="section-title">NOTES</p><div class="notes"><p>${form.notes}</p>${form.preparedBy ? `<p style="color: #aaaabf; margin-top: 8px;">Prepared by: ${form.preparedBy}</p>` : ''}</div></div>` : ''}

          <div class="footer">Analyzed by Deal Scout Pro</div>
        </body>
      </html>
    `;
    try {
      const { uri } = await Print.printToFileAsync({ html });
      await Sharing.shareAsync(uri);
    } catch {
      // User cancelled sharing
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
        <TouchableOpacity
          onPress={handleShare}
          style={styles.navBtn}
          accessibilityLabel="Share deal summary"
          accessibilityRole="button"
        >
          <Ionicons name="share-outline" size={22} color={Colors.green} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + Layout.xl }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerBlock}>
          <View>
            <Text style={styles.headerTitle}>DEAL SCOUT PRO</Text>
            <Text style={styles.headerSubtitle}>DEAL ANALYSIS REPORT</Text>
          </View>
          <Text style={styles.headerDate}>{getTodayFormatted()}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.addressTitle}>{form.address || 'No Address'}</Text>
          {form.sellerSituation ? (
            <View style={styles.situationPill}>
              <Text style={styles.situationText}>{form.sellerSituation}</Text>
            </View>
          ) : null}
        </View>

        <DealGradeBadge grade={results.grade as DealGrade} />

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>PROPERTY NUMBERS</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statHalf}>
              <StatCard label="ARV" value={formatCurrency(parseCurrency(form.arv))} />
            </View>
            <View style={styles.statHalf}>
              <StatCard
                label="ASKING PRICE"
                value={formatCurrency(parseCurrency(form.askingPrice))}
              />
            </View>
            <View style={styles.statHalf}>
              <StatCard label="REPAIRS" value={formatCurrency(parseCurrency(form.repairCosts))} />
            </View>
            <View style={styles.statHalf}>
              <StatCard label="MULTIPLIER" value={`${Math.round(form.multiplier * 100)}%`} />
            </View>
            <View style={styles.statHalf}>
              <StatCard
                label="BIRD DOG FEE"
                value={formatCurrency(parseCurrency(form.birdDogFee))}
              />
            </View>
            <View style={styles.statHalf}>
              <StatCard
                label="MAO"
                value={results.mao !== null ? formatCurrency(results.mao) : '—'}
                accent={Colors.green}
              />
            </View>
          </View>
        </View>

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>ANALYSIS</Text>
          <View style={styles.analysisRows}>
            <StatCard
              label="DEAL SPREAD"
              value={results.dealSpread !== null ? formatCurrency(results.dealSpread) : '—'}
              accent={
                results.dealSpread !== null && results.dealSpread >= 0 ? Colors.green : Colors.red
              }
            />
            <StatCard
              label="EQUITY"
              value={results.equity !== null ? formatCurrency(results.equity) : '—'}
            />
            <StatCard
              label="EST. INVESTOR PROFIT"
              value={results.investorProfit !== null ? formatCurrency(results.investorProfit) : '—'}
              accent={Colors.green}
            />
          </View>
        </View>

        {form.notes ? (
          <View style={styles.notesBlock}>
            <Text style={styles.sectionTitle}>NOTES</Text>
            <View style={styles.notesCard}>
              <Text style={styles.notesText}>{form.notes}</Text>
              {form.preparedBy ? (
                <Text style={styles.preparedBy}>Prepared by: {form.preparedBy}</Text>
              ) : null}
            </View>
          </View>
        ) : null}

        <Text style={styles.footer}>Analyzed by Deal Scout Pro</Text>
      </ScrollView>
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
  scroll: { flex: 1 },
  content: { paddingHorizontal: Layout.screenPadding, gap: Layout.lg },
  headerBlock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: Layout.lg,
    paddingBottom: Layout.md,
    borderBottomWidth: 2,
    borderBottomColor: Colors.green,
  },
  headerTitle: { ...Typography.title2, color: Colors.green },
  headerSubtitle: { ...Typography.captionCaps, color: Colors.muted, marginTop: 4 },
  headerDate: { ...Typography.caption1, color: Colors.textSecondary },
  section: { gap: 8 },
  addressTitle: { ...Typography.title3, color: Colors.text },
  situationPill: {
    backgroundColor: Colors.surface3,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Layout.radiusSm,
    alignSelf: 'flex-start',
  },
  situationText: { ...Typography.caption1, color: Colors.textSecondary },
  statsSection: { gap: Layout.md },
  sectionTitle: { ...Typography.captionCaps, color: Colors.muted },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Layout.sm },
  statHalf: { width: '48%' },
  analysisRows: { gap: Layout.sm },
  notesBlock: { gap: Layout.md },
  notesCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    padding: Layout.md,
  },
  notesText: { ...Typography.body, color: Colors.text, lineHeight: 24 },
  preparedBy: { ...Typography.caption1, color: Colors.textSecondary, marginTop: Layout.sm },
  footer: {
    ...Typography.caption1,
    color: Colors.muted,
    textAlign: 'center',
    marginTop: Layout.lg,
    paddingTop: Layout.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});
