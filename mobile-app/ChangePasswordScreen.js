import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';
const GREEN = '#1e8e3e';

const requirements = [
  { label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { label: 'One uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { label: 'One lowercase letter', test: (p) => /[a-z]/.test(p) },
  { label: 'One number', test: (p) => /[0-9]/.test(p) },
  { label: 'One special character', test: (p) => /[^A-Za-z0-9]/.test(p) },
];

// A password box with an eye button. The password is hidden by default.
function PasswordField({ label, placeholder, value, onChange }) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#7C8BA1"
          secureTextEntry={!visible}
          autoCapitalize="none"
          autoCorrect={false}
          value={value}
          onChangeText={onChange}
        />
        <TouchableOpacity
          onPress={() => setVisible((v) => !v)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.eye}>{visible ? '🙈' : '👁️'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function ChangePasswordScreen({ navigation }) {
  // Passwords stay only in these screen variables. They are never saved on the phone.
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [done, setDone] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const results = requirements.map((r) => r.test(next));
  const allMet = results.every(Boolean);
  const mismatch = confirm !== '' && confirm !== next;

  const handleReset = () => {
    // Real password reset will be connected when accounts exist.
    Alert.alert('Reset Password', 'Password reset will be connected when accounts are live.');
  };

  const handleUpdate = () => {
    if (current === '') {
      Alert.alert('Current password needed', 'Please enter your current password.');
      return;
    }
    if (!allMet) {
      Alert.alert('Choose a stronger password', 'Your new password must meet every requirement.');
      return;
    }
    if (next === current) {
      Alert.alert('Choose a new password', 'Your new password must be different from your current one.');
      return;
    }
    if (next !== confirm) {
      Alert.alert('Passwords do not match', 'Please re-enter your new password exactly.');
      return;
    }

    // The real app must check the current password with the server before changing it.
    setCurrent('');
    setNext('');
    setConfirm('');
    setDone(true);
    timerRef.current = setTimeout(() => navigation.goBack(), 1800);
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.pageTitle}>Change Password</Text>
          <Text style={styles.pageSubtitle}>
            Keep your account secure with a strong password.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Confirmation */}
        {done && (
          <View style={styles.successBanner}>
            <Text style={styles.successText}>✓ Your password has been updated.</Text>
          </View>
        )}

        {/* Form */}
        <View style={styles.card}>
          <PasswordField
            label="Current Password"
            placeholder="Enter current password"
            value={current}
            onChange={setCurrent}
          />
          <PasswordField
            label="New Password"
            placeholder="Enter new password"
            value={next}
            onChange={setNext}
          />
          <PasswordField
            label="Confirm New Password"
            placeholder="Re-enter new password"
            value={confirm}
            onChange={setConfirm}
          />
          {mismatch && <Text style={styles.errorText}>Passwords do not match.</Text>}
        </View>

        {/* Requirements */}
        <View style={styles.requirementsCard}>
          <Text style={styles.requirementsTitle}>Password Requirements</Text>
          <Text style={styles.requirementsSub}>Your password should:</Text>
          {requirements.map((r, index) => (
            <View key={r.label} style={styles.requirementRow}>
              <Text style={[styles.requirementIcon, results[index] && styles.requirementIconMet]}>
                {results[index] ? '✓' : '○'}
              </Text>
              <Text style={[styles.requirementText, results[index] && styles.requirementTextMet]}>
                {r.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Forgot password */}
        <Text style={styles.forgotText}>
          Forgot your current password?{' '}
          <Text style={styles.forgotLink} onPress={handleReset}>
            Reset it here.
          </Text>
        </Text>

        {/* Update */}
        <TouchableOpacity
          style={styles.updateButton}
          activeOpacity={0.85}
          onPress={handleUpdate}
        >
          <Text style={styles.updateButtonText}>Update Password</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EAF1FC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
  },
  backArrow: {
    fontSize: 22,
    color: '#1a1a1a',
    marginRight: 12,
    marginTop: 2,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    color: MUTED,
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  successBanner: {
    backgroundColor: '#e6f4ea',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  successText: {
    fontSize: 14,
    fontWeight: '700',
    color: GREEN,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  fieldWrap: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: NAVY,
    paddingVertical: 13,
  },
  eye: {
    fontSize: 18,
    marginLeft: 10,
  },
  errorText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#DC4545',
    marginTop: -4,
  },

  requirementsCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  requirementsTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 2,
  },
  requirementsSub: {
    fontSize: 13,
    color: MUTED,
    marginBottom: 10,
  },
  requirementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  requirementIcon: {
    width: 22,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#7C8BA1',
  },
  requirementIconMet: {
    color: GREEN,
  },
  requirementText: {
    fontSize: 14,
    color: MUTED,
  },
  requirementTextMet: {
    color: NAVY,
    fontWeight: '600',
  },

  forgotText: {
    fontSize: 14,
    color: MUTED,
    textAlign: 'center',
    marginBottom: 22,
  },
  forgotLink: {
    color: ACCENT,
    fontWeight: '700',
  },

  updateButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  updateButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});