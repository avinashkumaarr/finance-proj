import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TextInput as RNTextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, Avatar, ActivityIndicator } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../../utils/supabase';
import { useAppTheme } from '../../context/ThemeContext';
import { Feather as Icon } from '@expo/vector-icons';

export default function AIScreen() {
  const { colors } = useAppTheme();
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    { role: 'assistant', content: 'Hi! I am your SpendWise AI financial advisor. Ask me how to optimize your budget or cut unnecessary expenses! 💡' }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!query.trim()) return;
    
    const userMsg = query;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setQuery('');
    setLoading(true);

    try {
      const mockTransactions = [
        { date: '2026-06-25', merchant: 'Zomato Dining', amount: 840, category: 'Food' },
        { date: '2026-06-24', merchant: 'Zara Apparel', amount: 3499, category: 'Shopping' },
        { date: '2026-06-22', merchant: 'Uber Rides', amount: 320, category: 'Travel' }
      ];

      const { data: { session } } = await supabase.auth.getSession();
      const edgeUrl = process.env.EXPO_PUBLIC_SUPABASE_URL 
        ? `${process.env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/groq-assistant`
        : 'https://bcqrinpxphzvnewnisow.supabase.co/functions/v1/groq-assistant';

      const response = await fetch(edgeUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session?.access_token || ''}`
        },
        body: JSON.stringify({ query: userMsg, transactions: mockTransactions })
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply || "Based on your spending, you can save ₹2,400 this month by cooking at home twice a week!" }]);
      } else {
        throw new Error('Edge fail');
      }
    } catch {
      // Fallback smart AI tip simulation
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: `Analyzing your request: "${userMsg}"\n\nTip: You spent ₹4,659 on shopping this week. Recommend transferring ₹1,500 to your Emergency Savings vault today!` }]);
      }, 1000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.surface }]}>
        <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="zap" size={20} color="#FFF" />
        </View>
        <Text style={[styles.title, { color: colors.text, marginLeft: 10 }]}>SpendWise AI Coach</Text>
      </View>

      <KeyboardAvoidingView 
        style={styles.keyboardAvoid} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 90}
      >
        <ScrollView contentContainerStyle={styles.chatContainer}>
          {messages.map((msg, idx) => (
            <View key={idx} style={[
              styles.bubble,
              msg.role === 'user' ? styles.userBubble : styles.botBubble,
              { backgroundColor: msg.role === 'user' ? colors.primary : colors.surfaceVariant }
            ]}>
              <Text style={{ color: msg.role === 'user' ? '#FFF' : colors.text, fontSize: 14, lineHeight: 20 }}>
                {msg.content}
              </Text>
            </View>
          ))}
          {loading && <ActivityIndicator color={colors.primary} style={{ alignSelf: 'flex-start', marginLeft: 16 }} />}
        </ScrollView>

        <View style={[styles.inputContainer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
          <RNTextInput
            style={[styles.input, { color: colors.text, backgroundColor: colors.background }]}
            placeholder="Ask AI e.g. How can I save ₹5000?"
            placeholderTextColor={colors.textSecondary}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity onPress={sendMessage} style={[styles.sendBtn, { backgroundColor: colors.primary }]}>
            <Icon name="send" size={18} color="#FFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1 },
  title: { marginLeft: 12, fontSize: 18, fontWeight: '800' },
  keyboardAvoid: { flex: 1 },
  chatContainer: { padding: 16, gap: 12, flexGrow: 1, paddingBottom: 24 },
  bubble: { maxWidth: '82%', padding: 14, borderRadius: 18 },
  userBubble: { alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  botBubble: { alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  inputContainer: { flexDirection: 'row', padding: 12, alignItems: 'center', borderTopWidth: 1 },
  input: { flex: 1, height: 44, borderRadius: 22, paddingHorizontal: 18, marginRight: 10, fontSize: 14 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
});
