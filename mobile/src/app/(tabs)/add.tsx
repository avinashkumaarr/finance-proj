import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '../../context/ThemeContext';
import { supabase } from '../../utils/supabase';
import { useAuth } from '../../components/AuthContext';
import { Feather as Icon } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function AddExpenseScreen() {
  const { colors } = useAppTheme();
  const { user } = useAuth();
  const router = useRouter();

  const [entryMode, setEntryMode] = useState<'MANUAL' | 'AUTO'>('MANUAL');
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');
  const [category, setCategory] = useState('Food');
  const [tag, setTag] = useState<'Need' | 'Want' | 'Saving'>('Need');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const CATEGORIES = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health'];

  const handleSave = async () => {
    if (!amount || !purpose) {
      setMsg('⚠️ Please enter amount and purpose');
      return;
    }
    setSaving(true);
    setMsg('');

    const parsedAmt = parseFloat(amount);
    const { error } = await supabase.from('expenses').insert({
      user_id: user?.id,
      amount: parsedAmt,
      category,
      purpose,
      is_auto_captured: entryMode === 'AUTO',
    });

    setSaving(false);
    if (error) {
      setMsg(`⚠️ Error: ${error.message}`);
    } else {
      setMsg('✅ Expense successfully added!');
      setAmount('');
      setPurpose('');
      setTimeout(() => router.push('/(tabs)'), 1000);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="always">
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Add New Expense</Text>
        <Text style={{ fontSize: 10, fontWeight: '800', color: colors.emerald, backgroundColor: '#DCFCE7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 }}>⚡ INSTANT SYNC</Text>
      </View>

      <View style={[styles.switcher, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
        <TouchableOpacity
          onPress={() => setEntryMode('MANUAL')}
          style={[styles.switchBtn, entryMode === 'MANUAL' && { backgroundColor: colors.primary }]}
        >
          <Icon name="edit-3" size={16} color={entryMode === 'MANUAL' ? '#FFF' : colors.textSecondary} />
          <Text style={{ fontSize: 13, fontWeight: '800', color: entryMode === 'MANUAL' ? '#FFF' : colors.textSecondary }}>Manual Entry</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            setEntryMode('AUTO');
            setAmount('649');
            setPurpose('Netflix Monthly Subscription Renewal');
            setCategory('Entertainment');
            setTag('Want');
          }}
          style={[styles.switchBtn, entryMode === 'AUTO' && { backgroundColor: colors.emerald }]}
        >
          <Icon name="bell" size={16} color={entryMode === 'AUTO' ? '#FFF' : colors.textSecondary} />
          <Text style={{ fontSize: 13, fontWeight: '800', color: entryMode === 'AUTO' ? '#FFF' : colors.textSecondary }}>Auto-Captured</Text>
        </TouchableOpacity>
      </View>

      {!!msg && (
        <View style={[styles.msgBox, { backgroundColor: msg.includes('⚠️') ? '#FEF3C7' : '#DCFCE7', borderColor: msg.includes('⚠️') ? '#F59E0B' : '#10B981' }]}>
          <Text style={{ color: msg.includes('⚠️') ? '#92400E' : '#15803D', fontWeight: '700', fontSize: 13 }}>{msg}</Text>
        </View>
      )}

      <View style={[styles.compCard, { backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' }]}>
        <View style={styles.row}>
          <Icon name="bar-chart-2" size={18} color="#2563EB" />
          <Text style={{ fontSize: 13, fontWeight: '800', color: '#1E40AF' }}>Category Benchmark Analysis</Text>
        </View>
        <Text style={{ fontSize: 12, color: '#3B82F6', marginTop: 4 }}>
          You spent ₹2,400 on <Text style={{ fontWeight: 'bold' }}>{category}</Text> this month vs ₹1,800 avg.
        </Text>
      </View>

      <View style={styles.form}>
        <View>
          <Text style={[styles.label, { color: colors.textSecondary }]}>AMOUNT (₹)</Text>
          <TextInput
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            placeholder="0.00"
            placeholderTextColor={colors.textSecondary}
            style={[styles.amtInput, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
          />
        </View>

        <View>
          <Text style={[styles.label, { color: colors.textSecondary }]}>PURPOSE / MERCHANT</Text>
          <TextInput
            value={purpose}
            onChangeText={setPurpose}
            placeholder="e.g. Grocery shopping at Reliance Fresh"
            placeholderTextColor={colors.textSecondary}
            style={[styles.txtInput, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
          />
        </View>

        <View>
          <Text style={[styles.label, { color: colors.textSecondary }]}>CATEGORY</Text>
          <View style={styles.grid}>
            {CATEGORIES.map(cat => (
              <TouchableOpacity
                key={cat}
                onPress={() => setCategory(cat)}
                style={[styles.catChip, { borderColor: category === cat ? colors.primary : colors.border }, category === cat && { backgroundColor: colors.primaryGlow }]}
              >
                <Text style={{ fontSize: 12, fontWeight: '700', color: category === cat ? colors.primary : colors.text }}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View>
          <Text style={[styles.label, { color: colors.textSecondary }]}>SPENDING CLASSIFICATION</Text>
          <View style={styles.tagRow}>
            {(['Need', 'Want', 'Saving'] as const).map(t => {
              const active = tag === t;
              const clr = t === 'Need' ? '#3B82F6' : t === 'Want' ? '#EC4899' : '#10B981';
              return (
                <TouchableOpacity
                  key={t}
                  onPress={() => setTag(t)}
                  style={[styles.tagBtn, { borderColor: active ? clr : colors.border }, active && { backgroundColor: `${clr}15` }]}
                >
                  <Text style={{ fontSize: 13, fontWeight: '800', color: active ? clr : colors.textSecondary }}>
                    {t === 'Need' ? '🛡️ Need' : t === 'Want' ? '🛍️ Want' : '🌱 Saving'}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <TouchableOpacity onPress={handleSave} disabled={saving} style={[styles.saveBtn, { backgroundColor: colors.primary }]}>
          <Icon name="check-circle" size={20} color="#FFF" />
          <Text style={{ color: '#FFF', fontSize: 16, fontWeight: '800' }}>{saving ? 'Logging...' : 'Save & Track Expense'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 18, paddingBottom: 100, gap: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '900' },
  switcher: { flexDirection: 'row', padding: 4, borderRadius: 16, borderWidth: 1 },
  switchBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 10, borderRadius: 12 },
  msgBox: { padding: 12, borderRadius: 14, borderWidth: 1 },
  compCard: { padding: 14, borderRadius: 16, borderWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  card: { padding: 20, borderRadius: 24, borderWidth: 1 },
  form: { padding: 20, borderRadius: 24, borderWidth: 1, gap: 16 },
  label: { fontSize: 13, fontWeight: '700', marginBottom: 6 },
  amtBox: { flexDirection: 'row', alignItems: 'center', height: 56, borderWidth: 1, borderRadius: 16, paddingHorizontal: 16 },
  amtInput: { height: 52, borderWidth: 1, borderRadius: 16, paddingHorizontal: 16, fontSize: 22, fontWeight: '800' },
  textarea: { minHeight: 64, borderWidth: 1, borderRadius: 16, padding: 14, fontSize: 14, textAlignVertical: 'top' },
  txtInput: { height: 50, borderWidth: 1, borderRadius: 16, paddingHorizontal: 16, fontSize: 15 },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  catBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14, borderWidth: 1 },
  catChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14, borderWidth: 1 },
  tagRow: { flexDirection: 'row', gap: 10 },
  tagBtn: { flex: 1, paddingVertical: 12, borderRadius: 16, borderWidth: 1, alignItems: 'center' },
  saveBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 54, borderRadius: 18, marginTop: 8 },
});
