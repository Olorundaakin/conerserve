import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useAccountMode } from './accountMode';
import { useJourney } from './journeyStore';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';
const DANGER = '#DC3545';

// The waiting period is a policy decision for CornerServe to make. 30 days is a
// sample. During this time the account owner can still cancel the deletion.
const WAITING_DAYS = 30;

const reasons = [
  'I no longer need CornerServe',
  "I'm taking a break",
  "I'm experiencing problems",
  "I'm switching to another platform",
  'Other',
];

const formatDate = (date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function DeleteAccountScreen({ navigation }) {
  const [reason, setReason] = useState('');
  const [reasonOpen, setReasonOpen] = useState(false);
  const [moreInfo, setMoreInfo] = useState('');
  const [understood, setUnderstood] = useState(false);

  // Password confirmation before the request is sent.
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [password, setPassword] = useState('');

  // After the request, the account is only scheduled for deletion, not deleted.
  const [scheduledFor, setScheduledFor] = useState(null);

  // What the account is (customer, provider or both) decides what the screen says, and
  // the journey data shows whether anything is still open on either side.
  const { accountType } = useAccountMode();
  const { quotes, requests, requestOrder } = useJourney();
  const isCustomer = accountType !== 'provider';
  const isProvider = accountType !== 'customer';

  // A booked job that has not been paid for yet is a commitment, so it blocks deletion
  const job = requests.sarah;
  const openJob = job.status === 'accepted' && !job.paid;
  const blockers = [];
  if (openJob && isCustomer) {
    blockers.push(
      `You have a booking in progress (${job.service}). Finish it and pay before deleting your account.`
    );
  }
  if (openJob && isProvider) {
    blockers.push(
      `You have a job in progress for ${job.customer}. Complete it and receive payment before deleting your account.`
    );
  }
  const blocked = blockers.length > 0;

  // Requests and quotations that are still waiting will simply be cancelled
  const notes = [];
  if (isCustomer && (quotes.john === 'none' || quotes.john === 'received')) {
    notes.push('Your open service request will be cancelled.');
  }
  const waitingForYou = requestOrder.filter((id) =>
    ['new', 'quoted'].includes(requests[id].status)
  ).length;
  if (isProvider && waitingForYou > 0) {
    notes.push(
      `${waitingForYou} customer ${waitingForYou === 1 ? 'request' : 'requests'} waiting for a reply will be cancelled.`
    );
  }

  const consequences = [];
  if (isProvider) {
    consequences.push(
      'Your professional profile will no longer be visible.',
      'Your listed services will be removed from discovery.',
      'You will no longer receive new service requests.'
    );
  }
  if (isCustomer) {
    consequences.push(
      'Your saved addresses, saved providers and payment methods will be removed.',
      'You will no longer be able to request or book services.'
    );
  }
  consequences.push('You will lose access to your account.');

  const warningText =
    isProvider && isCustomer
      ? 'Deleting your account will remove your access to CornerServe, including both your customer and your professional profile.'
      : isProvider
      ? 'Deleting your account will remove your access to CornerServe and your professional profile.'
      : 'Deleting your account will remove your access to CornerServe and your saved information.';

  const handleRequest = () => {
    if (!understood || blocked) return;
    setPassword('');
    setConfirmOpen(true);
  };

  const handleConfirmPassword = () => {
    if (password === '') {
      Alert.alert('Password needed', 'Please enter your password to confirm it is you.');
      return;
    }
    // The real app must check this password with the server before sending the request.
    const date = new Date();
    date.setDate(date.getDate() + WAITING_DAYS);
    setScheduledFor(date);
    setPassword('');
    setConfirmOpen(false);
  };

  const handleCancelRequest = () => {
    Alert.alert(
      'Cancel deletion request?',
      'Your account will stay active and nothing will be deleted.',
      [
        { text: 'Keep Request', style: 'cancel' },
        {
          text: 'Cancel Deletion',
          onPress: () => {
            setScheduledFor(null);
            setUnderstood(false);
            setReason('');
            setMoreInfo('');
          },
        },
      ]
    );
  };

  // The request has been sent: show the waiting period and a way to cancel.
  if (scheduledFor) {
    return (
      <View style={styles.screen}>
        <View style={styles.successWrap}>
          <View style={styles.clockCircle}>
            <Text style={styles.clockIcon}>⏳</Text>
          </View>
          <Text style={styles.successTitle}>Deletion Requested</Text>
          <Text style={styles.successText}>
            Your account is scheduled to be deleted on{' '}
            <Text style={styles.successDate}>{formatDate(scheduledFor)}</Text>.
          </Text>

          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              Until then you can change your mind and cancel the request. After that
              date your account and personal data are deleted, except records CornerServe
              must keep for legal or financial reasons.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={handleCancelRequest}
          >
            <Text style={styles.primaryButtonText}>Cancel Deletion Request</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkButton} onPress={() => navigation.goBack()}>
            <Text style={styles.linkButtonText}>Back to Account Settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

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
          <Text style={styles.pageTitle}>Delete Account</Text>
          <Text style={styles.pageSubtitle}>We're sorry to see you go.</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Warning */}
        <View style={styles.warningCard}>
          <Text style={styles.warningIcon}>⚠️</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.warningTitle}>Permanently Delete Your Account</Text>
            <Text style={styles.warningText}>{warningText}</Text>
          </View>
        </View>

        {/* Open work that blocks deletion */}
        {blocked && (
          <View style={styles.blockedCard}>
            <Text style={styles.blockedTitle}>You can't delete your account yet</Text>
            {blockers.map((b) => (
              <Text key={b} style={styles.blockedText}>
                • {b}
              </Text>
            ))}
          </View>
        )}

        {/* What happens */}
        <Text style={styles.sectionTitle}>What Happens When You Delete Your Account?</Text>
        <View style={styles.listCard}>
          {consequences.map((c) => (
            <View key={c} style={styles.listRow}>
              <Text style={styles.listCheck}>✓</Text>
              <Text style={styles.listText}>{c}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.helperText}>
          Some records, such as completed bookings and payments, may be kept where the
          law or financial rules require it. After you request deletion there is a
          waiting period of {WAITING_DAYS} days, and you can cancel during it.
        </Text>

        {/* Outstanding activities */}
        <View style={styles.beforeCard}>
          <Text style={styles.beforeTitle}>Before You Continue</Text>
          <Text style={styles.beforeText}>
            Please resolve outstanding bookings, payments, disputes and support cases
            before requesting account deletion.
          </Text>
          {notes.map((n) => (
            <Text key={n} style={[styles.beforeText, { marginTop: 8 }]}>
              • {n}
            </Text>
          ))}
        </View>

        {/* Reason */}
        <Text style={styles.sectionTitle}>Why are you leaving?</Text>
        <TouchableOpacity
          style={styles.dropdownField}
          activeOpacity={0.8}
          onPress={() => setReasonOpen((o) => !o)}
        >
          <Text style={reason ? styles.dropdownValue : styles.dropdownPlaceholder}>
            {reason || 'Select a reason'}
          </Text>
          <Text style={styles.dropdownArrow}>{reasonOpen ? '▲' : '▼'}</Text>
        </TouchableOpacity>
        {reasonOpen && (
          <View style={styles.optionsList}>
            {reasons.map((r, index) => (
              <TouchableOpacity
                key={r}
                style={[styles.option, index > 0 && styles.optionDivider]}
                onPress={() => {
                  setReason(r);
                  setReasonOpen(false);
                }}
              >
                <Text style={[styles.optionText, reason === r && styles.optionTextActive]}>
                  {r}
                </Text>
                {reason === r && <Text style={styles.optionCheck}>✓</Text>}
              </TouchableOpacity>
            ))}
          </View>
        )}
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Tell us more (optional)"
          placeholderTextColor="#7C8BA1"
          multiline
          textAlignVertical="top"
          value={moreInfo}
          onChangeText={setMoreInfo}
        />

        {/* Confirmation */}
        <TouchableOpacity
          style={styles.checkRow}
          activeOpacity={0.7}
          onPress={() => setUnderstood((v) => !v)}
        >
          <View style={[styles.checkbox, understood && styles.checkboxOn]}>
            {understood && <Text style={styles.checkMark}>✓</Text>}
          </View>
          <Text style={styles.checkText}>
            I understand that deleting my account is a serious action.
          </Text>
        </TouchableOpacity>

        {/* Request */}
        <TouchableOpacity
          style={[styles.dangerButton, (!understood || blocked) && styles.buttonDisabled]}
          activeOpacity={0.85}
          disabled={!understood || blocked}
          onPress={handleRequest}
        >
          <Text style={styles.dangerButtonText}>Request Account Deletion</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Password confirmation */}
      <Modal
        visible={confirmOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Confirm it's you</Text>
            <Text style={styles.modalText}>
              Enter your password to request the deletion of your account.
            </Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Enter your password"
              placeholderTextColor="#7C8BA1"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              style={styles.dangerButton}
              activeOpacity={0.85}
              onPress={handleConfirmPassword}
            >
              <Text style={styles.dangerButtonText}>Confirm Deletion Request</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => setConfirmOpen(false)}
            >
              <Text style={styles.linkButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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

  warningCard: {
    flexDirection: 'row',
    backgroundColor: '#FDECEC',
    borderWidth: 1,
    borderColor: '#F3B9BE',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  warningIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#B02A37',
    marginBottom: 4,
  },
  warningText: {
    fontSize: 14,
    color: '#5c2b30',
    lineHeight: 20,
  },

  blockedCard: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: DANGER,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  blockedTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#B02A37',
    marginBottom: 6,
  },
  blockedText: {
    fontSize: 13,
    color: '#5c2b30',
    lineHeight: 19,
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 12,
  },
  listCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 6,
  },
  listCheck: {
    width: 24,
    fontSize: 15,
    fontWeight: 'bold',
    color: DANGER,
  },
  listText: {
    flex: 1,
    fontSize: 14,
    color: NAVY,
    lineHeight: 20,
  },
  helperText: {
    fontSize: 12,
    color: MUTED,
    lineHeight: 18,
    marginBottom: 22,
  },

  beforeCard: {
    backgroundColor: '#fdf3d8',
    borderRadius: 14,
    padding: 16,
    marginBottom: 26,
  },
  beforeTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#7a5b00',
    marginBottom: 4,
  },
  beforeText: {
    fontSize: 13,
    color: '#6b5200',
    lineHeight: 19,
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
  input: {
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: NAVY,
    marginTop: 12,
  },
  textArea: {
    height: 96,
    marginBottom: 22,
  },

  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#9FB4D3',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkboxOn: {
    backgroundColor: DANGER,
    borderColor: DANGER,
  },
  checkMark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  checkText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
    lineHeight: 20,
  },

  dangerButton: {
    backgroundColor: DANGER,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  dangerButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  buttonDisabled: {
    opacity: 0.45,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(16,35,69,0.55)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 22,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 6,
  },
  modalText: {
    fontSize: 14,
    color: MUTED,
    lineHeight: 20,
    marginBottom: 16,
  },
  modalInput: {
    backgroundColor: '#EAF1FC',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: NAVY,
    marginBottom: 16,
  },

  successWrap: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 110,
    alignItems: 'center',
  },
  clockCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#fdf3d8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  clockIcon: {
    fontSize: 34,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 8,
  },
  successText: {
    fontSize: 15,
    color: MUTED,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
  },
  successDate: {
    fontWeight: '700',
    color: NAVY,
  },
  infoCard: {
    alignSelf: 'stretch',
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    padding: 16,
    marginBottom: 26,
  },
  infoText: {
    fontSize: 13,
    color: '#33445f',
    lineHeight: 19,
  },
  primaryButton: {
    alignSelf: 'stretch',
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  linkButton: {
    alignItems: 'center',
    paddingVertical: 14,
  },
  linkButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: ACCENT,
  },
});