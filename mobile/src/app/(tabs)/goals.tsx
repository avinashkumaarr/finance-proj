import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../../utils/supabase';
import { useAuth } from '../../components/AuthContext';
import { useAppTheme } from '../../context/ThemeContext';
import { Feather as Icon } from '@expo/vector-icons';

export default function GoalsScreen() {
  const { colors } = useAppTheme();
  const { user } = useAuth();
  const [goals, setGoals] = useState<any[]>([]);

  const mockGoals = [
    { id: '1', name: '🏖️ Goa Vacation', target_amount: 50000, current_amount: 32000, color: colors.primary },
    { id: '2', name: '🚨 Emergency Vault', target_amount: 100000, current_amount: 85000, color: colors.emerald },
    { id: '3', name: '💻 MacBook M3', target_amount: 120000, current_amount: 45000, color: colors.ruby }
  ];

  useEffect(() => {
    if (!user) return;
    supabase.from('goals').select('*').eq('user_id', user.id).then(({ data }) => {
      if (data && data.length > 0) setGoals(data);
      else setGoals(mockGoals);
    });
  }, [user]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Savings & Goals</Text>
        <TouchableOpacity style={[styles.addBtn, { backgroundColor: colors.primary }]}>
          <Text style={{ color: '#FFF', fontWeight: 'bold' }}>+ New Vault</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView contentContainerStyle={styles.scroll}>
        {goals.map((goal) => {
          const progress = Math.min(1, (goal.current_amount || 0) / (goal.target_amount || 1));
          return (
            <View key={goal.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.goalHeader}>
                <View style={styles.titleCol}>
                  <Text style={[styles.goalName, { color: colors.text }]}>{goal.name}</Text>
                  <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
                    ₹{goal.current_amount?.toLocaleString('en-IN')} of ₹{goal.target_amount?.toLocaleString('en-IN')}
                  </Text>
                </View>
                <View style={[styles.pctChip, { backgroundColor: colors.surfaceVariant }]}>
                  <Text style={{ color: goal.color || colors.primary, fontWeight: '900', fontSize: 13 }}>
                    {Math.round(progress * 100)}%
                  </Text>
                </View>
              </View>

              <View style={[styles.barBg, { backgroundColor: colors.surfaceVariant }]}>
                <View style={[styles.barFill, { width: `${progress * 100}%`, backgroundColor: goal.color || colors.primary }]} />
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: '800' },
  addBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16 },
  scroll: { paddingHorizontal: 20, paddingBottom: 80, gap: 16 },
  card: { padding: 20, borderRadius: 22, borderWidth: 1 },
  goalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
  titleCol: { gap: 4 },
  goalName: { fontSize: 18, fontWeight: '800' },
  pctChip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  barBg: { height: 10, borderRadius: 5, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 5 },
});
