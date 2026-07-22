import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, TouchableOpacity, Modal } from 'react-native';
import { Text } from 'react-native-paper';
import { LineChart, PieChart } from 'react-native-chart-kit';
import { useAuth } from '../../components/AuthContext';
import { useAppTheme } from '../../context/ThemeContext';
import { Feather as Icon } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const screenWidth = Dimensions.get('window').width;

export default function DashboardScreen() {
  const { colors, mode } = useAppTheme();
  const { user } = useAuth();
  const router = useRouter();

  const [totalSpent, setTotalSpent] = useState(14250);
  const totalBudget = 25000;
  const [shareModal, setShareModal] = useState(false);
  const [activeChartTab, setActiveChartTab] = useState<'TREND' | 'PIE'>('TREND');

  // Android PRD: Notification Listener auto-captures
  const [pendingUPI, setPendingUPI] = useState([
    { id: 'upi-1', app: 'GPay', amount: 420, merchant: 'Swiggy Instamart', time: '10 mins ago', cat: 'Food', icon: 'coffee' },
    { id: 'upi-2', app: 'PhonePe', amount: 1850, merchant: 'Zara Fashion Store', time: '2 hours ago', cat: 'Shopping', icon: 'shopping-bag' },
  ]);

  const confirmCapture = (id: string, amount: number) => {
    setPendingUPI(prev => prev.filter(item => item.id !== id));
    setTotalSpent(s => s + amount);
  };

  const discardCapture = (id: string) => {
    setPendingUPI(prev => prev.filter(item => item.id !== id));
  };

  const getGreeting = () => {
    const hrs = new Date().getHours();
    if (hrs < 12) return 'Good morning';
    if (hrs < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const chartConfig = {
    backgroundGradientFrom: mode === 'dark' ? '#1E293B' : '#FFFFFF',
    backgroundGradientTo: mode === 'dark' ? '#1E293B' : '#FFFFFF',
    color: (opacity = 1) => colors.primary,
    labelColor: () => colors.textSecondary,
    strokeWidth: 3,
    useShadowColorFromDataset: false,
    propsForDots: { r: '4', strokeWidth: '2', stroke: colors.primary },
  };

  const pieData = [
    { name: 'Needs', amount: 8400, color: '#3B82F6', legendFontColor: colors.text, legendFontSize: 12 },
    { name: 'Wants', amount: 4350, color: '#EC4899', legendFontColor: colors.text, legendFontSize: 12 },
    { name: 'Savings', amount: 1500, color: '#10B981', legendFontColor: colors.text, legendFontSize: 12 },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="always">
      {/* MINIMALIST TOP BAR WITH LIVE SYNC PILL */}
      <View style={styles.topRow}>
        <View>
          <Text style={[styles.greet, { color: colors.textSecondary }]}>{getGreeting()},</Text>
          <Text style={[styles.username, { color: colors.text }]}>{user?.email?.split('@')[0] || 'Alex Rivera'}</Text>
        </View>

        <View style={styles.rightHeader}>
          <View style={[styles.syncPill, { backgroundColor: mode === 'dark' ? '#064E3B' : '#ECFDF5', borderColor: '#10B981' }]}>
            <View style={styles.liveDot} />
            <Text style={{ fontSize: 11, fontWeight: '700', color: mode === 'dark' ? '#A7F3D0' : '#047857' }}>UPI Live</Text>
          </View>

          <TouchableOpacity onPress={() => setShareModal(true)} style={[styles.iconBtn, { backgroundColor: colors.surfaceVariant }]}>
            <Icon name="share-2" size={18} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* PREMIUM 2x2 SUMMARY GRID (Matches Web App Design) */}
      <View style={styles.gridContainer}>
        {/* Card 1: Spent */}
        <View style={[styles.summaryCard, { backgroundColor: colors.surface, borderColor: mode === 'dark' ? colors.border : '#E2E8F0' }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Icon name="credit-card" size={14} color="#3B82F6" />
            </View>
            <Text style={styles.cardLabel}>Total Spent</Text>
          </View>
          <Text style={[styles.cardValue, { color: colors.text }]}>₹{totalSpent.toLocaleString('en-IN')}</Text>
          <Text style={{ fontSize: 11, color: colors.emerald, fontWeight: '700', marginTop: 4 }}>↓ 8.4% this month</Text>
        </View>

        {/* Card 2: Left to Spend */}
        <View style={[styles.summaryCard, { backgroundColor: colors.surface, borderColor: mode === 'dark' ? colors.border : '#E2E8F0' }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
              <Icon name="pie-chart" size={14} color={colors.emerald} />
            </View>
            <Text style={styles.cardLabel}>Left to Spend</Text>
          </View>
          <Text style={[styles.cardValue, { color: colors.text }]}>₹{(totalBudget - totalSpent).toLocaleString('en-IN')}</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${Math.min(100, (totalSpent / totalBudget) * 100)}%` }]} />
          </View>
        </View>

        {/* Card 3: Active Goals */}
        <View style={[styles.summaryCard, { backgroundColor: colors.surface, borderColor: mode === 'dark' ? colors.border : '#E2E8F0' }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
              <Icon name="target" size={14} color="#F59E0B" />
            </View>
            <Text style={styles.cardLabel}>Active Goals</Text>
          </View>
          <Text style={[styles.cardValue, { color: colors.text }]}>3</Text>
          <Text style={{ fontSize: 11, color: colors.textSecondary, marginTop: 4 }}>Next: Emergency Fund</Text>
        </View>

        {/* Card 4: Health Score */}
        <TouchableOpacity onPress={() => setShareModal(true)} style={[styles.summaryCard, { backgroundColor: colors.surface, borderColor: mode === 'dark' ? colors.border : '#E2E8F0' }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Icon name="activity" size={14} color="#A855F7" />
            </View>
            <Text style={styles.cardLabel}>Health Score</Text>
          </View>
          <Text style={[styles.cardValue, { color: colors.text }]}>92<Text style={{fontSize: 14, color: colors.textSecondary}}>/100</Text></Text>
          <Text style={{ fontSize: 11, color: colors.emerald, fontWeight: '700', marginTop: 4 }}>Excellent 🌟</Text>
        </TouchableOpacity>
      </View>

      {/* HORIZONTAL SWIPEABLE UPI AUTO-CAPTURES FEED (Compact De-congested PRD Parity) */}
      {pendingUPI.length > 0 && (
        <View style={styles.section}>
          <View style={styles.secHeader}>
            <View style={styles.row}>
              <Icon name="zap" size={16} color="#F59E0B" />
              <Text style={[styles.secTitle, { color: colors.text, marginLeft: 6 }]}>Detected UPI Payments</Text>
            </View>
            <Text style={{ fontSize: 11, fontWeight: '700', color: '#F59E0B' }}>Swipe →</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalFeed}>
            {pendingUPI.map(item => (
              <View key={item.id} style={[styles.upiCardHorizontal, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={styles.rowBetween}>
                  <View style={styles.row}>
                    <View style={[styles.iconCircleSmall, { backgroundColor: item.app === 'GPay' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(168, 85, 247, 0.15)' }]}>
                      <Icon name={item.icon as any} size={16} color={item.app === 'GPay' ? '#3B82F6' : '#A855F7'} />
                    </View>
                    <View style={{ marginLeft: 10 }}>
                      <Text style={[styles.merchantTxtSmall, { color: colors.text }]} numberOfLines={1}>{item.merchant}</Text>
                      <Text style={{ fontSize: 11, color: colors.textSecondary }}>{item.app} · {item.time}</Text>
                    </View>
                  </View>
                  <Text style={[styles.upiAmtSmall, { color: colors.text }]}>₹{item.amount}</Text>
                </View>

                <View style={styles.cardActionsCompact}>
                  <TouchableOpacity onPress={() => discardCapture(item.id)} style={styles.discardBtnCompact}>
                    <Text style={{ fontSize: 11, fontWeight: '600', color: colors.textSecondary }}>Ignore</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => confirmCapture(item.id, item.amount)} style={styles.logBtnCompact}>
                    <Icon name="check" size={12} color="#FFF" />
                    <Text style={{ fontSize: 11, fontWeight: '700', color: '#FFF' }}>Log Expense</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      )}

      {/* UNIFIED INTERACTIVE ANALYTICS HUB (Combines Pie + Trend into 1 sleek card) */}
      <View style={[styles.cardContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.secHeader}>
          <Text style={[styles.secTitle, { color: colors.text }]}>Cashflow Analytics</Text>
          
          {/* Segmented Chart Switcher */}
          <View style={[styles.chartSwitcher, { backgroundColor: colors.background }]}>
            <TouchableOpacity
              onPress={() => setActiveChartTab('TREND')}
              style={[styles.switcherTab, activeChartTab === 'TREND' && { backgroundColor: colors.primary }]}
            >
              <Text style={{ fontSize: 11, fontWeight: '700', color: activeChartTab === 'TREND' ? '#FFF' : colors.textSecondary }}>Trend</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveChartTab('PIE')}
              style={[styles.switcherTab, activeChartTab === 'PIE' && { backgroundColor: colors.primary }]}
            >
              <Text style={{ fontSize: 11, fontWeight: '700', color: activeChartTab === 'PIE' ? '#FFF' : colors.textSecondary }}>Category</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ marginTop: 12, alignItems: 'center' }}>
          {activeChartTab === 'TREND' ? (
            <LineChart
              data={{ labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], datasets: [{ data: [18500, 16200, 19400, 15100, 15500, totalSpent] }] }}
              width={screenWidth - 68}
              height={175}
              chartConfig={chartConfig}
              bezier
              style={{ borderRadius: 12 }}
            />
          ) : (
            <PieChart
              data={pieData}
              width={screenWidth - 68}
              height={175}
              chartConfig={chartConfig}
              accessor="amount"
              backgroundColor="transparent"
              paddingLeft="12"
            />
          )}
        </View>
      </View>

      {/* RECENT TRANSACTIONS */}
      <View style={[styles.cardContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.secHeader}>
          <Text style={[styles.secTitle, { color: colors.text }]}>Recent Transactions</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/transactions')}>
            <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 13 }}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.txList}>
          {[
            { id: '1', name: 'Zomato Dining', amt: 840, cat: 'Food', time: 'Today', auto: true, icon: 'coffee' },
            { id: '2', name: 'Zara Fashion', amt: 3499, cat: 'Shopping', time: 'Yesterday', auto: false, icon: 'shopping-bag' },
            { id: '3', name: 'Shell Petrol', amt: 2200, cat: 'Transport', time: 'Jun 22', auto: true, icon: 'navigation' },
          ].map(tx => (
            <View key={tx.id} style={styles.txItem}>
              <View style={styles.row}>
                <View style={[styles.iconCircle, { backgroundColor: colors.surfaceVariant }]}>
                  <Icon name={tx.icon as any} size={18} color={colors.primary} />
                </View>
                <View style={{ marginLeft: 12 }}>
                  <View style={styles.row}>
                    <Text style={[styles.txName, { color: colors.text }]}>{tx.name}</Text>
                    {tx.auto && <View style={styles.autoTag}><Text style={styles.autoTagTxt}>AUTO</Text></View>}
                  </View>
                  <Text style={{ fontSize: 12, color: colors.textSecondary }}>{tx.cat} · {tx.time}</Text>
                </View>
              </View>
              <Text style={[styles.txAmt, { color: colors.text }]}>-₹{tx.amt}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* SHARE MODAL */}
      <Modal visible={shareModal} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={[styles.modalBox, { backgroundColor: colors.surface }]}>
            <Icon name="award" size={56} color="#F59E0B" style={{ marginBottom: 12 }} />
            <Text style={[styles.modalTitle, { color: colors.text }]}>SpendWise Health Score</Text>
            <Text style={{ textAlign: 'center', color: colors.textSecondary, marginVertical: 10, lineHeight: 20 }}>
              Alex Rivera achieved a Financial Health Score of 92/100 🌟{"\n"}Saving Rate: 30% · Streak: 12 Days
            </Text>
            <TouchableOpacity onPress={() => setShareModal(false)} style={[styles.modalBtn, { backgroundColor: colors.primary }]}>
              <Text style={{ color: '#FFF', fontWeight: 'bold' }}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 110, gap: 18 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 },
  greet: { fontSize: 13, fontWeight: '500' },
  username: { fontSize: 22, fontWeight: '800' },
  rightHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  syncPill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10B981' },
  iconBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between' },
  summaryCard: { width: '48%', padding: 16, borderRadius: 20, borderWidth: 1 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  iconBox: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  cardLabel: { fontSize: 13, fontWeight: '700', color: '#627D98' },
  cardValue: { fontSize: 24, fontWeight: '900' },
  progressBarBg: { height: 6, backgroundColor: '#E2E8F0', borderRadius: 3, marginTop: 8, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#10B981', borderRadius: 3 },

  section: { gap: 10 },
  secHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  secTitle: { fontSize: 16, fontWeight: '800' },
  row: { flexDirection: 'row', alignItems: 'center' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  
  horizontalFeed: { gap: 12, paddingRight: 16 },
  upiCardHorizontal: { width: screenWidth * 0.72, padding: 14, borderRadius: 18, borderWidth: 1, gap: 10 },
  iconCircleSmall: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  merchantTxtSmall: { fontSize: 14, fontWeight: '800', maxWidth: 140 },
  upiAmtSmall: { fontSize: 15, fontWeight: '900' },
  cardActionsCompact: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#E2E8F0', paddingTop: 8 },
  discardBtnCompact: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  logBtnCompact: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#10B981', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8 },

  cardContainer: { padding: 18, borderRadius: 24, borderWidth: 1 },
  chartSwitcher: { flexDirection: 'row', borderRadius: 10, padding: 2, borderWidth: 1, borderColor: '#E2E8F0' },
  switcherTab: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8 },

  txList: { marginTop: 14, gap: 16 },
  txItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  iconCircle: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  txName: { fontSize: 14, fontWeight: '700', marginRight: 6 },
  txAmt: { fontSize: 15, fontWeight: '800' },
  autoTag: { backgroundColor: '#ECFDF5', paddingHorizontal: 5, paddingVertical: 1, borderRadius: 4 },
  autoTagTxt: { fontSize: 9, fontWeight: '800', color: '#059669' },

  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 24 },
  modalBox: { padding: 26, borderRadius: 24, alignItems: 'center' },
  modalTitle: { fontSize: 19, fontWeight: '800' },
  modalBtn: { marginTop: 18, paddingHorizontal: 28, paddingVertical: 12, borderRadius: 14 },
});
