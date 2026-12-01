import React, { useState } from 'react';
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

const customerIssues = [
  "Provider didn't show up",
  'Poor service quality',
  'Payment problem',
  'Incorrect quotation or extra charges',
  'Inappropriate behaviour',
  'Safety concern',
  'Other',
];

const providerIssues = [
  "Customer didn't show up",
  'Customer could not be reached',
  'Payment problem',
  'Price dispute or extra charges requested',
  'Inappropriate behaviour',
  'Safety concern',
  'Other',
];

// Used when the screen is opened with kind: 'security' (Report Suspicious Activity).
const securityIssues = [
  'Someone logged in without my permission',
  'I received a verification code I did not ask for',
  'I see activity on my account that I do not recognise',
  'My phone or device was lost or stolen',
  'Something else',
];

// A reference number the user can quote when following up.
// Real ticket numbers will come from the support system.
const makeTicketRef = () =>
  'CS-RPT-' + String(Math.floor(1 + Math.random() * 99999)).padStart(5, '0');

const initialsOf = (name) =>
  String(name || '?')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

// How to open this screen:
//   navigation.navigate('ReportProblem', {
//     role: 'customer' or 'provider',
//     bookingRef: 'CS-2026-00125',   (optional: attached to the report automatically)
//     service: 'Kitchen Sink Repair',
//     party: 'John Plumbing Services',   (the other person in the booking)
//     date: '14 November 2026',
//     status: 'Completed',
//   })
// With no booking, it works as a general "Report a Problem" form.
// With kind: 'security', it works as "Report Suspicious Activity".
export default function ReportProblemScreen({ navigation, route }) {
  const params = route?.params ?? {};
  const role = params.role ?? 'customer';
  const isSecurity = params.kind === 'security';
  const hasBooking = Boolean(params.bookingRef) && !isSecurity;
  // A report can also be about a request that has no booking yet (for example a
  // rude customer request), so the card shows when we know who it is about.
  const hasContext = (Boolean(params.bookingRef) || Boolean(params.party)) && !isSecurity;
  const issues = isSecurity
    ? securityIssues
    : role === 'provider'
    ? providerIssues
    : customerIssues;

  // "Report User" in a chat opens this screen with "Inappropriate behaviour" already chosen.
  const [issue, setIssue] = useState(params.presetIssue ?? '');
  const [details, setDetails] = useState('');
  const [relatedRef, setRelatedRef] = useState('');

  const isSafety = issue === 'Safety concern';

  const handleUpload = () => {
    // Placeholder until photo and document upload (expo-image-picker) is added.
    Alert.alert('Attach Evidence', 'Photo, screenshot and document upload will be added later.');
  };

  const handleSubmit = () => {
    if (issue === '') {
      Alert.alert('Choose a problem type', 'Please select what went wrong.');
      return;
    }
    if (details.trim().length < 10) {
      Alert.alert(
        'Tell us more',
        'Please describe what happened so our team can help you.'
      );
      return;
    }
    // Real submission will create a support ticket linked to the booking.
    // Safety concerns will be marked as priority.
    // The ticket number is created by CornerServe, never typed by the user.
    navigation.replace('SupportConfirmation', {
      variant: 'report',
      role,
      ticket: makeTicketRef(),
      issue,
      bookingRef: hasBooking ? params.bookingRef : relatedRef.trim() || undefined,
      isSafety,
    });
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
          <Text style={styles.pageTitle}>
            {isSecurity ? 'Report Suspicious Activity' : 'Report a Problem'}
          </Text>
          <Text style={styles.pageSubtitle}>
            {isSecurity
              ? 'Tell us what you noticed and we will help protect your account.'
              : 'Tell us what went wrong. Our support team is here to help.'}
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Booking information: the booking is attached automatically */}
        {hasContext ? (
          <>
            <Text style={styles.sectionLabel}>
              {hasBooking ? 'BOOKING INFORMATION' : 'REQUEST INFORMATION'}
            </Text>
            <View style={styles.bookingCard}>
              <View style={styles.bookingTop}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{initialsOf(params.party)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  {params.party && <Text style={styles.bookingParty}>{params.party}</Text>}
                  {params.service && <Text style={styles.bookingService}>{params.service}</Text>}
                  {params.date && <Text style={styles.bookingDate}>{params.date}</Text>}
                </View>
              </View>

              {hasBooking && (
                <>
                  <View style={styles.bookingDivider} />
                  <View style={styles.bookingRow}>
                    <Text style={styles.bookingKey}>Reference</Text>
                    <Text style={styles.bookingRef}>{params.bookingRef}</Text>
                  </View>
                  <View style={styles.bookingRow}>
                    <Text style={styles.bookingKey}>Status</Text>
                    <Text style={styles.bookingStatus}>● {params.status ?? 'Completed'}</Text>
                  </View>
                </>
              )}
              <Text style={styles.bookingNote}>
                {hasBooking
                  ? 'This booking is attached to your report automatically.'
                  : 'This request is attached to your report automatically.'}
              </Text>
            </View>
          </>
        ) : isSecurity ? null : (
          <View style={styles.fieldWrap}>
            <Text style={styles.fieldLabel}>Booking Reference (optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. CS-2026-00125"
              placeholderTextColor="#7C8BA1"
              autoCapitalize="characters"
              value={relatedRef}
              onChangeText={setRelatedRef}
            />
          </View>
        )}

        {/* Problem type */}
        <Text style={styles.sectionLabel}>
          {isSecurity ? 'WHAT DID YOU NOTICE?' : "WHAT'S THE PROBLEM?"}
        </Text>
        {issues.map((item) => {
          const active = issue === item;
          return (
            <TouchableOpacity
              key={item}
              style={[styles.issueRow, active && styles.issueRowActive]}
              activeOpacity={0.8}
              onPress={() => setIssue(item)}
            >
              <Text style={[styles.issueText, active && styles.issueTextActive]}>
                {item}
              </Text>
              <View style={[styles.radio, active && styles.radioOn]}>
                {active && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Safety notice */}
        {isSafety && (
          <View style={styles.safetyCard}>
            <Text style={styles.safetyText}>
              Safety concerns get priority attention. If you are in immediate danger,
              contact the emergency services first, then send this report.
            </Text>
          </View>
        )}

        {/* Details */}
        <Text style={[styles.sectionLabel, { marginTop: 14 }]}>DESCRIBE THE PROBLEM</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Explain what happened..."
          placeholderTextColor="#7C8BA1"
          multiline
          textAlignVertical="top"
          value={details}
          onChangeText={setDetails}
        />

        {/* Evidence */}
        <Text style={styles.sectionLabel}>ATTACH EVIDENCE</Text>
        <TouchableOpacity
          style={styles.uploadBox}
          activeOpacity={0.8}
          onPress={handleUpload}
        >
          <Text style={styles.uploadIcon}>📎</Text>
          <Text style={styles.uploadTitle}>+ Upload Photos / Screenshots</Text>
          <Text style={styles.uploadSub}>
            Add photos or screenshots. Supporting documents are optional.
          </Text>
        </TouchableOpacity>

        {/* Report vs review */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            A report asks CornerServe to investigate a problem. If you only want to
            share your experience, leave a review instead. You will get updates about
            your report in your notifications.
          </Text>
        </View>

        {/* Submit */}
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={handleSubmit}
        >
          <Text style={styles.primaryButtonText}>Submit Report</Text>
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
    lineHeight: 20,
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 10,
  },

  bookingCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  bookingTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bookingParty: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 2,
  },
  bookingService: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  bookingDate: {
    fontSize: 13,
    color: MUTED,
    marginTop: 2,
  },
  bookingDivider: {
    height: 1,
    backgroundColor: '#B8C7DD',
    marginVertical: 14,
  },
  bookingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  bookingKey: {
    fontSize: 13,
    color: MUTED,
  },
  bookingRef: {
    fontSize: 13,
    fontWeight: '700',
    color: ACCENT,
  },
  bookingStatus: {
    fontSize: 13,
    fontWeight: '700',
    color: GREEN,
  },
  bookingNote: {
    fontSize: 12,
    color: MUTED,
    marginTop: 8,
  },

  fieldWrap: {
    marginBottom: 24,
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
  textArea: {
    height: 130,
    paddingTop: 14,
    marginBottom: 22,
  },

  issueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  issueRowActive: {
    borderColor: ACCENT,
    backgroundColor: '#ffffff',
  },
  issueText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
    paddingRight: 10,
  },
  issueTextActive: {
    color: ACCENT,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#B8C4D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: {
    borderColor: ACCENT,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: ACCENT,
  },

  safetyCard: {
    backgroundColor: '#fdf3d8',
    borderRadius: 12,
    padding: 14,
    marginTop: 4,
  },
  safetyText: {
    fontSize: 13,
    color: '#7a5b00',
    lineHeight: 19,
  },

  uploadBox: {
    backgroundColor: '#DCE7F5',
    borderWidth: 1.5,
    borderColor: '#9FB4D3',
    borderStyle: 'dashed',
    borderRadius: 14,
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  uploadIcon: {
    fontSize: 28,
    marginBottom: 6,
  },
  uploadTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: ACCENT,
    marginBottom: 4,
  },
  uploadSub: {
    fontSize: 12,
    color: MUTED,
    textAlign: 'center',
  },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 22,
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

  primaryButton: {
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

  successWrap: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 110,
    alignItems: 'center',
  },
  checkCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#2ecc71',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  checkMark: {
    color: '#ffffff',
    fontSize: 38,
    fontWeight: '700',
  },
  successTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 8,
  },
  successText: {
    fontSize: 14,
    color: MUTED,
    textAlign: 'center',
    lineHeight: 21,
    paddingHorizontal: 16,
    marginBottom: 26,
  },
  refCard: {
    alignSelf: 'stretch',
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  refLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 8,
  },
  refValue: {
    fontSize: 26,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 6,
  },
  refBooking: {
    fontSize: 13,
    fontWeight: '600',
    color: ACCENT,
    marginBottom: 8,
  },
  refHint: {
    fontSize: 12,
    color: MUTED,
    textAlign: 'center',
  },
  priorityCard: {
    alignSelf: 'stretch',
    backgroundColor: '#fdf3d8',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  priorityText: {
    fontSize: 13,
    color: '#7a5b00',
    textAlign: 'center',
    lineHeight: 19,
  },
});