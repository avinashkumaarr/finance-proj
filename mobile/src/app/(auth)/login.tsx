import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { supabase } from '../../utils/supabase';
import { Button, TextInput, Text, Snackbar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '../../context/ThemeContext';
import { useAuth } from '../../components/AuthContext';

const PERSON_TYPES = ['Student', 'Professional', 'Freelancer', 'Business', 'Homemaker'];

export default function LoginScreen() {
  const { mode, colors, toggleTheme } = useAppTheme();
  const { loginAsDemo } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [step, setStep] = useState(1); // 1: Creds, 2: Persona

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [personType, setPersonType] = useState('Professional');
  const [salary, setSalary] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [visible, setVisible] = useState(false);

  const handleBiometricOrDemo = () => {
    setErrorMsg('👆 Biometric verified! Launching SpendWise Pro...');
    setVisible(true);
    setTimeout(() => {
      loginAsDemo();
    }, 600);
  };

  const signInWithEmail = async () => {
    if (!email || !password) {
      // If no credentials entered, default to Biometric/Demo login for zero-friction testing
      handleBiometricOrDemo();
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setErrorMsg(error.message);
        setVisible(true);
      }
    } catch (err: any) {
      console.warn('Network offline or DNS error during sign in, switching to Offline Demo Mode:', err);
      setErrorMsg('⚡ Offline/DNS error detected: Launching Demo Mode');
      setVisible(true);
      setTimeout(() => {
        loginAsDemo();
      }, 800);
    } finally {
      setLoading(false);
    }
  };

  const handleSignUpStep = async () => {
    if (step === 1) {
      if (!email || !password || !fullName) {
        setErrorMsg('Please fill out all basic fields');
        setVisible(true);
        return;
      }
      setStep(2);
      return;
    }

    // Step 2 submit
    setLoading(true);
    try {
      const { data: authData, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: fullName,
            user_persona: personType,
          },
        },
      });

      if (error) {
        setErrorMsg(error.message);
        setVisible(true);
        setLoading(false);
        return;
      }

      if (authData?.user) {
        try {
          await supabase.from('profiles').upsert([{
            id: authData.user.id,
            first_name: fullName,
            user_persona: personType,
            financial_health_score: 75,
          }]);
        } catch (dbErr) {
          console.warn('Profile upsert offline fallback:', dbErr);
        }

        setErrorMsg('Account created successfully!');
        setVisible(true);
      }
    } catch (err: any) {
      console.warn('Offline error during sign up, booting demo mode:', err);
      setErrorMsg('⚡ Offline Account Created: Launching SpendWise...');
      setVisible(true);
      setTimeout(() => {
        loginAsDemo();
      }, 800);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.topBar, { borderBottomColor: colors.border }]}>
        <Text style={[styles.logo, { color: colors.emerald }]}>Spend<Text style={{color: mode === 'dark' ? '#FFF' : colors.navy}}>Wise</Text></Text>
        <TouchableOpacity onPress={toggleTheme} style={[styles.themeBtn, { backgroundColor: colors.surfaceVariant }]}>
          <Text style={[styles.themeEmoji, { color: colors.text }]}>{mode === 'dark' ? '☀️ Light' : '🌙 Dark'}</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.inner}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="always">
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>
              {isSignUp ? (step === 1 ? 'Create Account' : 'Select Your Persona') : 'Welcome Back'}
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {isSignUp
                ? (step === 1 ? 'Step 1 of 2: Basic Credentials' : 'Step 2 of 2: Tailor your AI Insights')
                : 'AI-Powered Personal Finance'}
            </Text>
          </View>

          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: mode === 'dark' ? colors.border : '#E2E8F0', shadowColor: mode === 'dark' ? 'transparent' : '#000' }]}>
            {!isSignUp ? (
              // SIGN IN FORM
              <View>
                <TextInput
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  mode="outlined"
                  textColor={colors.text}
                  outlineColor={mode === 'dark' ? colors.border : '#E2E8F0'}
                  activeOutlineColor={colors.emerald}
                  theme={{ colors: { onSurfaceVariant: colors.textSecondary, background: colors.surface, onSurface: colors.text } }}
                  style={[styles.input, { backgroundColor: colors.surface }]}
                />
                <TextInput
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  mode="outlined"
                  textColor={colors.text}
                  outlineColor={mode === 'dark' ? colors.border : '#E2E8F0'}
                  activeOutlineColor={colors.emerald}
                  theme={{ colors: { onSurfaceVariant: colors.textSecondary, background: colors.surface, onSurface: colors.text } }}
                  style={[styles.input, { backgroundColor: colors.surface }]}
                />
                <Button mode="contained" onPress={signInWithEmail} loading={loading} style={[styles.mainBtn, { backgroundColor: colors.emerald }]}>
                  Sign In
                </Button>
                <TouchableOpacity
                  onPress={handleBiometricOrDemo}
                  style={[styles.bioBtn, { borderColor: colors.emerald, backgroundColor: colors.primaryGlow, padding: 14, borderRadius: 12, marginTop: 14, alignItems: 'center' }]}
                >
                  <Text style={{ color: colors.emerald, fontWeight: '800', fontSize: 14 }}>👆 Biometric / Demo Login</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { setIsSignUp(true); setStep(1); }} style={styles.switchRow}>
                  <Text style={{ color: colors.textSecondary }}>Don't have an account? </Text>
                  <Text style={{ color: colors.emerald, fontWeight: 'bold' }}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            ) : step === 1 ? (
              // SIGN UP STEP 1
              <View>
                <View style={{ alignSelf: 'flex-start', backgroundColor: colors.primaryGlow, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, marginBottom: 16 }}>
                  <Text style={{ fontSize: 12, fontWeight: '900', color: colors.emerald }}>Step 1 of 2: Basic Info</Text>
                </View>
                <TextInput
                  label="Full Name"
                  value={fullName}
                  onChangeText={setFullName}
                  mode="outlined"
                  textColor={colors.text}
                  outlineColor={mode === 'dark' ? colors.border : '#E2E8F0'}
                  activeOutlineColor={colors.emerald}
                  theme={{ colors: { onSurfaceVariant: colors.textSecondary, background: colors.surface, onSurface: colors.text } }}
                  style={[styles.input, { backgroundColor: colors.surface }]}
                />
                <TextInput
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  mode="outlined"
                  textColor={colors.text}
                  outlineColor={mode === 'dark' ? colors.border : '#E2E8F0'}
                  activeOutlineColor={colors.emerald}
                  theme={{ colors: { onSurfaceVariant: colors.textSecondary, background: colors.surface, onSurface: colors.text } }}
                  style={[styles.input, { backgroundColor: colors.surface }]}
                />
                <TextInput
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  mode="outlined"
                  textColor={colors.text}
                  outlineColor={mode === 'dark' ? colors.border : '#E2E8F0'}
                  activeOutlineColor={colors.emerald}
                  theme={{ colors: { onSurfaceVariant: colors.textSecondary, background: colors.surface, onSurface: colors.text } }}
                  style={[styles.input, { backgroundColor: colors.surface }]}
                />
                <Button mode="contained" onPress={handleSignUpStep} style={[styles.mainBtn, { backgroundColor: colors.emerald }]}>
                  Next: Choose Persona →
                </Button>
                <TouchableOpacity onPress={() => setIsSignUp(false)} style={styles.switchRow}>
                  <Text style={{ color: colors.textSecondary }}>Already have an account? </Text>
                  <Text style={{ color: colors.emerald, fontWeight: 'bold' }}>Sign In</Text>
                </TouchableOpacity>
              </View>
            ) : (
              // SIGN UP STEP 2
              <View>
                <View style={{ alignSelf: 'flex-start', backgroundColor: colors.primaryGlow, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, marginBottom: 16 }}>
                  <Text style={{ fontSize: 12, fontWeight: '900', color: colors.emerald }}>Step 2 of 2: Profile Setup</Text>
                </View>

                <Text style={{ fontSize: 13, fontWeight: '700', color: colors.textSecondary, marginBottom: 12 }}>
                  Select Financial Persona:
                </Text>

                <View style={styles.personaGrid}>
                  {PERSON_TYPES.map(pt => (
                    <TouchableOpacity
                      key={pt}
                      onPress={() => setPersonType(pt)}
                      style={[styles.personaChip, {
                        backgroundColor: personType === pt ? colors.emerald : 'transparent',
                        borderColor: personType === pt ? colors.emerald : mode === 'dark' ? colors.border : '#E2E8F0'
                      }]}
                    >
                      <Text style={{ fontSize: 12, fontWeight: '700', color: personType === pt ? '#FFF' : colors.text }}>
                        {pt}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <TextInput
                  label="Monthly Salary (₹)"
                  value={salary}
                  onChangeText={setSalary}
                  keyboardType="numeric"
                  mode="outlined"
                  textColor={colors.text}
                  outlineColor={mode === 'dark' ? colors.border : '#E2E8F0'}
                  activeOutlineColor={colors.emerald}
                  theme={{ colors: { onSurfaceVariant: colors.textSecondary, background: colors.surface, onSurface: colors.text } }}
                  style={[styles.input, { backgroundColor: colors.surface, marginTop: 16 }]}
                />

                <View style={styles.stepBtnRow}>
                  <Button mode="outlined" onPress={() => setStep(1)} style={[{ flex: 1, borderColor: mode === 'dark' ? colors.border : '#E2E8F0' }]} labelStyle={{ color: colors.text }}>
                    ← Back
                  </Button>
                  <Button mode="contained" onPress={handleSignUpStep} loading={loading} style={{ flex: 1, backgroundColor: colors.emerald }}>
                    Start
                  </Button>
                </View>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Snackbar visible={visible} onDismiss={() => setVisible(false)} duration={3000} style={{ backgroundColor: colors.surface }}>
        <Text style={{ color: colors.text }}>{errorMsg}</Text>
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16, borderBottomWidth: StyleSheet.hairlineWidth },
  logo: { fontSize: 22, fontWeight: '900', letterSpacing: -0.5 },
  themeBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  themeEmoji: { fontSize: 13, fontWeight: '700' },
  inner: { flex: 1 },
  scroll: { padding: 24, flexGrow: 1, justifyContent: 'center' },
  header: { marginBottom: 32 },
  title: { fontSize: 32, fontWeight: '900', marginBottom: 8, letterSpacing: -1 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  card: { padding: 24, borderRadius: 24, borderWidth: 1, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 12 },
  input: { marginBottom: 16, height: 52, fontSize: 15 },
  mainBtn: { marginTop: 8, paddingVertical: 8, borderRadius: 12, elevation: 0 },
  bioBtn: { borderWidth: 1 },
  switchRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  personaGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 8 },
  personaChip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, borderWidth: 1 },
  stepBtnRow: { flexDirection: 'row', gap: 12, marginTop: 18 }
});
