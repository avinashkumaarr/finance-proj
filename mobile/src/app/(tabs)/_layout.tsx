import { Tabs } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { useAppTheme } from '../../context/ThemeContext';
import { Feather as Icon } from '@expo/vector-icons';
import { Header } from '../../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSMSListener } from '../../hooks/useSMSListener';

export default function TabLayout() {
  const { colors } = useAppTheme();
  useSMSListener();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.surface }]} edges={['top']}>
      <Header />
      <View style={styles.content}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: colors.surface,
              borderTopColor: colors.border,
              height: 60,
              paddingBottom: 8,
              paddingTop: 8,
            },
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textSecondary,
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: 'Dashboard',
              tabBarIcon: ({ color }) => <Icon name="home" size={22} color={color} />,
            }}
          />
          <Tabs.Screen
            name="transactions"
            options={{
              title: 'Transactions',
              tabBarIcon: ({ color }) => <Icon name="repeat" size={22} color={color} />,
            }}
          />
          <Tabs.Screen
            name="add"
            options={{
              title: 'Add',
              tabBarIcon: ({ color }) => <Icon name="plus-circle" size={26} color={color} />,
            }}
          />
          <Tabs.Screen
            name="ai"
            options={{
              title: 'AI Coach',
              tabBarIcon: ({ color }) => <Icon name="zap" size={22} color={color} />,
            }}
          />
          <Tabs.Screen
            name="goals"
            options={{
              href: null,
              title: 'Goals',
              tabBarIcon: ({ color }) => <Icon name="target" size={22} color={color} />,
            }}
          />
          <Tabs.Screen
            name="settings"
            options={{
              title: 'Settings',
              tabBarIcon: ({ color }) => <Icon name="settings" size={22} color={color} />,
            }}
          />
        </Tabs>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
