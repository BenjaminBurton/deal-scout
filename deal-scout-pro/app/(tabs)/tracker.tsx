import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, TextInput, ScrollView, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import DealCard from '../../src/components/DealCard';
import EmptyState from '../../src/components/EmptyState';
import { getAllDeals, type Deal } from '../../src/utils/storage';
import { PIPELINE_STAGES, isDueForFollowUp } from '../../src/utils/helpers';
import { Colors } from '../../src/constants/colors';
import { Typography } from '../../src/constants/typography';
import { Layout } from '../../src/constants/layout';

const FILTERS = [
  { key: 'all', label: 'All' },
  ...PIPELINE_STAGES,
  { key: 'followup', label: 'Follow-Up Due' },
];

export default function TrackerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useFocusEffect(
    useCallback(() => {
      getAllDeals().then(setDeals);
    }, [])
  );

  const filteredDeals = useMemo(() => {
    let result = [...deals].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );

    if (stageFilter === 'followup') {
      result = result.filter(isDueForFollowUp);
    } else if (stageFilter !== 'all') {
      result = result.filter(d => d.stage === stageFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        d =>
          d.address.toLowerCase().includes(q) || d.sellerName.toLowerCase().includes(q)
      );
    }

    return result;
  }, [deals, stageFilter, searchQuery]);

  return (
    <View style={styles.root}>
      <View style={[styles.headerContainer, { paddingTop: insets.top + Layout.md }]}>
        <Text style={styles.title}>Pipeline</Text>

        <View style={styles.searchRow}>
          <Ionicons name="search" size={18} color={Colors.muted} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search by address or seller name"
            placeholderTextColor={Colors.muted}
            autoCapitalize="none"
            style={styles.searchInput}
            accessibilityLabel="Search deals"
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterChips}
        >
          {FILTERS.map(f => {
            const active = stageFilter === f.key;
            return (
              <TouchableOpacity
                key={f.key}
                onPress={() => {
                  Haptics.selectionAsync();
                  setStageFilter(f.key);
                }}
                style={[styles.chip, active && styles.chipActive]}
                accessibilityLabel={`Filter: ${f.label}`}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {filteredDeals.length === 0 ? (
        <EmptyState
          iconName="folder-open-outline"
          title="No Deals Found"
          message={
            stageFilter !== 'all' || searchQuery
              ? 'Try adjusting your filters or search.'
              : 'Add your first deal to start tracking your pipeline.'
          }
          actionLabel={stageFilter === 'all' && !searchQuery ? 'Add New Deal' : undefined}
          onAction={
            stageFilter === 'all' && !searchQuery
              ? () => router.push('/tracker/new')
              : undefined
          }
        />
      ) : (
        <FlatList
          data={filteredDeals}
          keyExtractor={item => item.id}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: insets.bottom + Layout.tabBarHeight + Layout.xxl },
          ]}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <DealCard
              deal={item}
              onPress={() => router.push(`/tracker/${item.id}`)}
            />
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}

      <TouchableOpacity
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          router.push('/tracker/new');
        }}
        style={[
          styles.fab,
          { bottom: insets.bottom + Layout.tabBarHeight + Layout.md, right: Layout.md },
        ]}
        activeOpacity={0.8}
        accessibilityLabel="Add new deal"
        accessibilityRole="button"
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg },
  headerContainer: {
    paddingHorizontal: Layout.screenPadding,
    paddingBottom: Layout.sm,
    backgroundColor: Colors.bg,
  },
  title: { ...Typography.largeTitle, color: Colors.text, marginBottom: Layout.md },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    paddingHorizontal: Layout.md,
    minHeight: Layout.minTouchTarget,
    gap: 8,
    marginBottom: Layout.md,
  },
  searchInput: { flex: 1, ...Typography.body, color: Colors.text, paddingVertical: Layout.sm + 4 },
  filterChips: { gap: 8, paddingBottom: Layout.sm },
  chip: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Layout.radiusMd,
    paddingHorizontal: Layout.md,
    minHeight: 36,
    minWidth: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: Colors.greenDim, borderColor: Colors.green },
  chipText: { ...Typography.caption1, color: Colors.muted },
  chipTextActive: { color: Colors.green, fontWeight: '600' },
  listContent: { paddingHorizontal: Layout.screenPadding, paddingTop: Layout.sm },
  separator: { height: Layout.md },
  fab: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.green,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});
