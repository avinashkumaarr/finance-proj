import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, List, Avatar, Divider, ActivityIndicator } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../../utils/supabase';
import { useAuth } from '../../components/AuthContext';
import { useAppTheme } from '../../context/ThemeContext';
import { format } from 'date-fns';
import { Feather as Icon } from '@expo/vector-icons';

const CONSTANT_DEMO_TRANSACTIONS = [
  { id: 'demo-1', merchant: 'Monthly Apartment Rent', amount: 15000, category: { name: 'Rent' }, tag: 'Need', date: '2026-06-25' },
  { id: 'demo-2', merchant: 'Supermarket Provisions', amount: 3200, category: { name: 'Grocery' }, tag: 'Need', date: '2026-06-24' },
  { id: 'demo-3', merchant: 'MacBook M3 Installment', amount: 4500, category: { name: 'EMI' }, tag: 'Need', date: '2026-06-22' },
  { id: 'demo-4', merchant: 'Electricity & Wifi Bill', amount: 1800, category: { name: 'Utility' }, tag: 'Need', date: '2026-06-20' },
  { id: 'demo-5', merchant: 'Zara Summer Apparel', amount: 2400, category: { name: 'Shopping' }, tag: 'Want', date: '2026-06-18' },
  { id: 'demo-6', merchant: 'Weekend IMAX Movie', amount: 1200, category: { name: 'Entertainment' }, tag: 'Want', date: '2026-06-15' },
  { id: 'demo-7', merchant: 'Uber & Metro Card', amount: 840, category: { name: 'Transport' }, tag: 'Need', date: '2026-06-12' },
  { id: 'demo-8', merchant: 'Mutual Fund SIP', amount: 5000, category: { name: 'Saving' }, tag: 'Saving', date: '2026-06-10' },
];

export default function TransactionsScreen() {
  const { colors } = useAppTheme();
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<any[]>(CONSTANT_DEMO_TRANSACTIONS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTransactions();
  }, [user]);

  const fetchTransactions = async () => {
    if (!user) {
      setTransactions(CONSTANT_DEMO_TRANSACTIONS);
      return;
    }
    const { data, error } = await supabase
      .from('transactions')
      .select('*, categories(*)')
      .eq('user_id', user.id)
      .order('date', { ascending: false });
      
    if (error || !data || data.length === 0) {
      setTransactions(CONSTANT_DEMO_TRANSACTIONS);
    } else {
      setTransactions(data);
    }
    setLoading(false);
  };

  const getIconForCategory = (categoryName: string) => {
    switch (categoryName?.toLowerCase()) {
      case 'food': case 'grocery': return 'coffee';
      case 'shopping': return 'shopping-bag';
      case 'travel': case 'transport': return 'navigation';
      case 'rent': return 'home';
      default: return 'dollar-sign';
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <List.Item
      title={item.merchant}
      description={format(new Date(item.date), 'MMM dd, yyyy • h:mm a')}
      left={props => (
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.surfaceVariant, alignItems: 'center', justifyContent: 'center', marginLeft: 8, alignSelf: 'center' }}>
          <Icon name={item.categories?.icon || getIconForCategory(item.categories?.name)} size={18} color={item.categories?.color || colors.primary} />
        </View>
      )}
      right={props => (
        <View style={{ justifyContent: 'center' }}>
          <Text variant="titleMedium" style={{ 
            color: item.transaction_type === 'EXPENSE' ? colors.ruby : colors.primary,
            fontWeight: 'bold' 
          }}>
            {item.transaction_type === 'EXPENSE' ? '-' : '+'}₹{item.amount}
          </Text>
        </View>
      )}
    />
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={{ color: colors.text, fontWeight: 'bold' }}>Transactions</Text>
      </View>
      
      {loading ? (
        <ActivityIndicator style={{ marginTop: 50 }} />
      ) : transactions.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: colors.surfaceVariant, alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
            <Icon name="file-text" size={30} color={colors.textSecondary} />
          </View>
          <Text variant="titleMedium" style={{ color: colors.textSecondary }}>No transactions yet.</Text>
          <Text variant="bodyMedium" style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 8 }}>
            Payments you make using UPI apps will automatically appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={transactions}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <Divider />}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  }
});
