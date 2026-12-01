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
const ORANGE = '#b8860b';

const banks = [
  'Access Bank',
  'ALAT by WEMA',
  'Ecobank Nigeria',
  'Fidelity Bank',
  'First Bank of Nigeria',
  'First City Monument Bank (FCMB)',
  'Guaranty Trust Bank (GTBank)',
  'Keystone Bank',
  'Kuda Bank',
  'Moniepoint',
  'OPay',
  'PalmPay',
  'Polaris Bank',
  'Providus Bank',
  'Stanbic IBTC Bank',
  'Sterling Bank',
  'Union Bank',
  'United Bank for Africa (UBA)',
  'Wema Bank',
  'Zenith Bank',
];

// Placeholder balances until the payment system is built. Providers should only
// be able to withdraw earnings after the job is completed, the customer's payment
// is confirmed, and platform fees are deducted.
const earnings = {
  available: '₦0.00',
  pending: '₦0.00',
  total: '₦0.00',
};

export default function PayoutScreen({ navigation }) {
  const [bank, setBank] = useState('');
  const [bankOpen, setBankOpen] = useState(false);
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const [verified, setVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Changing the bank or account number cancels an earlier verification.
  const resetVerification = () => {
    setVerified(false);
    setAccountName('');
  };

  const handleVerify = () => {
    if (bank === '') {
      Alert.alert('Choose your bank', 'Select the bank where you want to receive payments.');
      return;
    }
    if (accountNumber.length !== 10) {
      Alert.alert('Check your account number', 'Please enter your 10-digit account number.');
      return;
    }
    setVerifying(true);
    // Simulated for the design. Real verification will check the account with the
    // bank and fill in the real account name.
    timerRef.current = setTimeout(() => {
      setAccountName('JOHN ADEBAYO');
      setVerified(true);
      setVerifying(false);
    }, 1200);
  };

  const handleSave = () => {
    if (!verified) {
      Alert.alert(
        'Verify your account first',
        'Please verify your bank account before saving your payout details.'
      );
      return;
    }
    Alert.alert('Bank details saved', 'Your payout account has been updated.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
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
          <Text style={styles.pageTitle}>Payment & Payout Details</Text>
          <Text style={styles.pageSubtitle}>
            Manage how you receive payments from CornerServe.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Earnings */}
        <View style={styles.earningsCard}>
          <Text style={styles.cardLabel}>YOUR EARNINGS</Text>
          <Text style={styles.availableLabel}>Available Balance</Text>
          <Text style={styles.availableAmount}>{earnings.available}</Text>

          <View style={styles.earningRow}>
            <Text style={styles.earningLabel}>Pending Payments</Text>
            <Text style={styles.earningValue}>{earnings.pending}</Text>
          </View>
          <View style={styles.earningRow}>
            <Text style={styles.earningLabel}>Total Earnings</Text>
            <Text style={styles.earningValue}>{earnings.total}</Text>
          </View>

          <Text style={styles.earningNote}>
            You can withdraw earnings after a job is completed, the customer's payment
            is confirmed, and platform fees are deducted.
          </Text>
        </View>

        {/* Payout account */}
        <Text style={styles.sectionTitle}>Your Payout Account</Text>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Bank Name</Text>
          <TouchableOpacity
            style={styles.dropdownField}
            activeOpacity={0.8}
            onPress={() => setBankOpen((o) => !o)}
          >
            <Text style={bank ? styles.dropdownValue : styles.dropdownPlaceholder}>
              {bank || 'Select Bank'}
            </Text>
            <Text style={styles.dropdownArrow}>{bankOpen ? '▲' : '▼'}</Text>
          </TouchableOpacity>

          {bankOpen && (
            <View style={styles.optionsList}>
              <ScrollView nestedScrollEnabled style={{ maxHeight: 220 }}>
                {banks.map((b, index) => (
                  <TouchableOpacity
                    key={b}
                    style={[styles.option, index > 0 && styles.optionDivider]}
                    onPress={() => {
                      setBank(b);
                      setBankOpen(false);
                      resetVerification();
                    }}
                  >
                    <Text style={[styles.optionText, bank === b && styles.optionTextActive]}>
                      {b}
                    </Text>
                    {bank === b && <Text style={styles.optionCheck}>✓</Text>}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
        </View>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Account Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter 10-digit number"
            placeholderTextColor="#7C8BA1"
            keyboardType="numeric"
            maxLength={10}
            value={accountNumber}
            onChangeText={(t) => {
              setAccountNumber(t.replace(/[^0-9]/g, ''));
              resetVerification();
            }}
          />
          <Text style={styles.counter}>{accountNumber.length}/10</Text>
        </View>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Account Name</Text>
          <View style={[styles.input, styles.readOnly]}>
            <Text style={accountName ? styles.readOnlyValue : styles.readOnlyPlaceholder}>
              {accountName || 'Automatically populated'}
            </Text>
          </View>
        </View>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Verification Status</Text>
          <View style={[styles.statusPill, verified ? styles.pillGreen : styles.pillOrange]}>
            <Text style={[styles.statusText, { color: verified ? GREEN : ORANGE }]}>
              {verified ? '✓ Verified' : 'Not Verified'}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.verifyButton, verifying && styles.buttonDisabled]}
          activeOpacity={0.85}
          disabled={verifying}
          onPress={handleVerify}
        >
          <Text style={styles.verifyButtonText}>
            {verifying ? 'Verifying...' : verified ? 'Verify Again' : 'Verify Bank Account'}
          </Text>
        </TouchableOpacity>

        {/* Payout information */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            Your earnings will be transferred to your verified bank account according
            to CornerServe's payout policy.
          </Text>
        </View>

        {/* Security */}
        <Text style={styles.sectionTitle}>Security</Text>
        <View style={styles.securityCard}>
          <View style={styles.securityRow}>
            <Text style={styles.securityIcon}>🔒</Text>
            <Text style={styles.securityText}>Your bank details are private.</Text>
          </View>
          <View style={styles.securityRow}>
            <Text style={styles.securityIcon}>👤</Text>
            <Text style={styles.securityText}>
              Only the account owner should have access.
            </Text>
          </View>
          <View style={styles.securityRow}>
            <Text style={styles.securityIcon}>🔁</Text>
            <Text style={styles.securityText}>
              Account changes may require additional verification.
            </Text>
          </View>
        </View>

        {/* Save */}
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.85}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save Bank Details</Text>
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
    fontSize: 20,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 13,
    color: MUTED,
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  earningsCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 26,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 12,
  },
  availableLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: MUTED,
  },
  availableAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: NAVY,
    marginTop: 2,
    marginBottom: 14,
  },
  earningRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#B8C7DD',
  },
  earningLabel: {
    fontSize: 14,
    color: '#444',
  },
  earningValue: {
    fontSize: 15,
    fontWeight: '700',
    color: NAVY,
  },
  earningNote: {
    fontSize: 12,
    color: MUTED,
    lineHeight: 18,
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 12,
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
  input: {
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: NAVY,
  },
  counter: {
    fontSize: 12,
    color: MUTED,
    textAlign: 'right',
    marginTop: 4,
  },
  readOnly: {
    justifyContent: 'center',
  },
  readOnlyPlaceholder: {
    fontSize: 15,
    color: '#7C8BA1',
  },
  readOnlyValue: {
    fontSize: 15,
    fontWeight: '700',
    color: NAVY,
  },

  dropdownField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  dropdownPlaceholder: {
    fontSize: 15,
    color: '#7C8BA1',
  },
  dropdownValue: {
    fontSize: 15,
    color: NAVY,
    fontWeight: '600',
  },
  dropdownArrow: {
    fontSize: 12,
    color: ACCENT,
  },
  optionsList: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginTop: 8,
    overflow: 'hidden',
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  optionDivider: {
    borderTopWidth: 1,
    borderTopColor: '#e1e6f0',
  },
  optionText: {
    fontSize: 15,
    color: NAVY,
  },
  optionTextActive: {
    color: ACCENT,
    fontWeight: '700',
  },
  optionCheck: {
    fontSize: 15,
    fontWeight: 'bold',
    color: ACCENT,
  },

  statusPill: {
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  pillGreen: {
    backgroundColor: '#e6f4ea',
  },
  pillOrange: {
    backgroundColor: '#fdf3d8',
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
  },

  verifyButton: {
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 20,
  },
  verifyButtonText: {
    color: NAVY,
    fontSize: 15,
    fontWeight: '600',
  },
  buttonDisabled: {
    opacity: 0.5,
  },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
  },
  noticeIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  noticeText: {
    flex: 1,
    fontSize: 13,
    color: '#444',
    lineHeight: 19,
  },

  securityCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
  },
  securityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  securityIcon: {
    fontSize: 16,
    marginRight: 12,
  },
  securityText: {
    flex: 1,
    fontSize: 13,
    color: NAVY,
    lineHeight: 19,
  },

  saveButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});