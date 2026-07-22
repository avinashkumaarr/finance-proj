import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../../utils/supabase';
import { useAuth } from '../../components/AuthContext';
import { useAppTheme } from '../../context/ThemeContext';
import { Feather as Icon } from '@expo/vector-icons';

export default function SettingsScreen() {
  const { colors, mode, toggleTheme } = useAppTheme();
  const { user } = useAuth();
  
  const [fullName, setFullName] = useState('Alex Rivera (Demo Pro)');
  const [username, setUsername] = useState('alex_spendwise');
  const [salary, setSalary] = useState('50000');
  const [targetAmt, setTargetAmt] = useState('50000');
  const [targetName, setTargetName] = useState('🏖️ Goa Vacation');
  const [persona, setPersona] = useState('Strategic Saver');
  
  const [msg, setMsg] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    setMsg('');
    setTimeout(() => {
      setMsg('✅ Settings & Profile saved successfully!');
      setSaving(false);
    }, 800);
  };

  const switchPersona = (p: string) => {
    setPersona(p);
    setMsg(`🔄 Experience Mode Switched: ${p}`);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="always">
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Settings & Profile</Text>
        <TouchableOpacity onPress={handleSave} disabled={saving} style={[styles.saveBtn, { backgroundColor: colors.emerald }]}>
          <Icon name="save" size={16} color="#FFF" />
          <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 13 }}>{saving ? '...' : 'Save'}</Text>
        </TouchableOpacity>
      </View>

      {!!msg && (
        <View style={[styles.msgBox, { backgroundColor: '#DCFCE7', borderColor: colors.emerald }]}>
          <Text style={{ color: '#15803D', fontWeight: 'bold', fontSize: 13 }}>{msg}</Text>
        </View>
      )}

      {/* PERSONA SWITCHER CARD (Web PRD Parity) */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.cardTop}>
          <View style={styles.row}>
            <Icon name="zap" size={20} color="#F59E0B" />
            <Text style={[styles.cardTitle, { color: colors.text }]}>SpendWise Experience Mode</Text>
          </View>
          <View style={[styles.modeBadge, { backgroundColor: '#FEF3C7' }]}>
            <Text style={{ fontSize: 10, fontWeight: '800', color: '#92400E' }}>SIMULATOR</Text>
          </View>
        </View>

        <Text style={{ fontSize: 12, color: colors.textSecondary, marginBottom: 14, lineHeight: 18 }}>
          Switching personas customizes dashboard chart views, AI prompt guidance style, and sample demo data simulation.
        </Text>

        <View style={styles.personaGrid}>
          {['Strategic Saver', 'Mindful Spender', 'Impulsive Spender'].map((p) => {
            const active = persona === p;
            const isRed = p.includes('Impulsive');
            return (
              <TouchableOpacity
                key={p}
                onPress={() => switchPersona(p)}
                style={[
                  styles.personaBtn,
                  {
                    backgroundColor: active ? (isRed ? colors.ruby : colors.emerald) : colors.background,
                    borderColor: active ? (isRed ? colors.ruby : colors.emerald) : colors.border
                  }
                ]}
              >
                <Text style={{ color: active ? '#FFF' : colors.text, fontWeight: '800', fontSize: 11 }}>
                  {p === 'Strategic Saver' ? '🟢 Saver' : p === 'Mindful Spender' ? '🟡 Mindful' : '🔴 Impulsive'}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Accountability Section */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.text, marginBottom: 12 }]}>Accountability Scores</Text>
        <View style={styles.statsRow}>
          <View style={styles.statCol}>
            <Text style={[styles.statVal, { color: colors.primary }]}>12 🔥</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Day Streak</Text>
          </View>
          <View style={styles.statCol}>
            <Text style={[styles.statVal, { color: colors.emerald }]}>30%</Text>
            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Saving Rate</Text>
          </View>
          <View style={styles.statCol}>
            <Text style={[styles.statVal, { color: persona === 'Strategic Saver' ? colors.emerald : colors.ruby }]}>
              {persona === 'Strategic Saver' ? '9.2' : '6.4'}/10
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Health Score</Text>
          </View>
        </View>
      </View>

      {/* Editable User Info */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, gap: 14 }]}>
        <View style={styles.row}>
          <Icon name="user-check" size={20} color={colors.primary} />
          <Text style={[styles.cardTitle, { color: colors.text }]}>Editable Profile Info</Text>
        </View>

        <View>
          <Text style={[styles.label, { color: colors.textSecondary }]}>Full Name</Text>
          <TextInput style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]} value={fullName} onChangeText={setFullName} />
        </View>

        <View>
          <Text style={[styles.label, { color: colors.textSecondary }]}>Username (@unique)</Text>
          <TextInput style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]} value={username} onChangeText={setUsername} autoCapitalize="none" />
        </View>

        <View style={styles.rowBetween}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>Monthly Salary (₹)</Text>
            <TextInput style={[styles.input, { color: colors.emerald, fontWeight: '800', borderColor: colors.border, backgroundColor: colors.background }]} value={salary} onChangeText={setSalary} keyboardType="numeric" />
          </View>
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>Target Goal Amt (₹)</Text>
            <TextInput style={[styles.input, { color: colors.text, fontWeight: '800', borderColor: colors.border, backgroundColor: colors.background }]} value={targetAmt} onChangeText={setTargetAmt} keyboardType="numeric" />
          </View>
        </View>

        <View>
          <Text style={[styles.label, { color: colors.textSecondary }]}>Financial Goal Name</Text>
          <TextInput style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]} value={targetName} onChangeText={setTargetName} />
        </View>
      </View>

      {/* Theme & Logout */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, gap: 16 }]}>
        <View style={styles.rowBetween}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Appearance</Text>
          <TouchableOpacity onPress={toggleTheme} style={[styles.themeBtn, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}>
            <Text style={{ color: colors.text, fontWeight: '700', fontSize: 13 }}>{mode === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={handleSignOut} style={[styles.logoutBtn, { borderColor: colors.ruby }]}>
          <Icon name="log-out" size={18} color={colors.ruby} />
          <Text style={{ color: colors.ruby, fontWeight: '800', fontSize: 14 }}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 100, gap: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  title: { fontSize: 24, fontWeight: '800' },
  saveBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 16 },
  msgBox: { padding: 12, borderRadius: 14, borderWidth: 1 },
  card: { padding: 18, borderRadius: 22, borderWidth: 1 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  modeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardTitle: { fontSize: 16, fontWeight: '800' },
  personaGrid: { flexDirection: 'row', gap: 8 },
  personaBtn: { flex: 1, paddingVertical: 10, borderRadius: 14, borderWidth: 1, alignItems: 'center' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: 4 },
  statCol: { alignItems: 'center', gap: 2 },
  statVal: { fontSize: 20, fontWeight: '900' },
  label: { fontSize: 12, fontWeight: '700', marginBottom: 4 },
  input: { height: 44, borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, fontSize: 14, fontWeight: '600' },
  themeBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, borderWidth: 1 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 12, borderRadius: 16, borderWidth: 1 },
});
