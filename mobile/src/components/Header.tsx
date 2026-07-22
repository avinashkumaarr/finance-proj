import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { useAuth } from './AuthContext';

export const Header: React.FC = () => {
  const { mode, colors, toggleTheme } = useAppTheme();
  const { user } = useAuth();
  const [persona, setPersona] = React.useState('PRO Saver');

  const togglePersona = () => {
    setPersona(p => p === 'PRO Saver' ? 'DEMO Spender' : 'PRO Saver');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
      <View style={styles.brand}>
        <Text style={[styles.logo, { color: colors.primary }]}>SpendWise</Text>
        <TouchableOpacity onPress={togglePersona} style={[styles.badge, { backgroundColor: persona === 'PRO Saver' ? colors.primaryGlow : '#FFE5E5' }]}>
          <Text style={[styles.badgeText, { color: persona === 'PRO Saver' ? colors.primary : '#D32F2F' }]}>
            {persona === 'PRO Saver' ? '🟢 PRO' : '🔴 DEMO'}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={toggleTheme}
        style={[styles.toggleButton, { backgroundColor: colors.surfaceVariant, borderColor: colors.border }]}
      >
        <Text style={styles.toggleEmoji}>{mode === 'dark' ? '☀️ Light' : '🌙 Dark'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logo: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  toggleEmoji: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888',
  },
});
