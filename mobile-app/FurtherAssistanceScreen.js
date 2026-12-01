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

const reasons = [
  'The issue has not been resolved',
  'I disagree with the resolution',
  'The provider has not fulfilled the agreed action',
  'I have additional evidence',
  'Other',
];

// How to open this screen (Report Resolution does this when the user is not satisfied):
//   navigation.navigate('FurtherAssistance', {
//     ticket: 'CS-RPT-00125', issue: 'Poor Service Quality',
//     booking: 'Kitchen Sink Repair', role: 'customer' or 'provider',
//   })
//
// What the real system must do when this is submitted:
//   - attach the request to the EXISTING ticket (never create a new one)
//   - notify the support team
//   - change the ticket status to "Further Review Requested"
//   - keep all earlier updates and the resolution visible
//   - allow only authorised support staff to update the case
export default function FurtherAssistanceScreen({ navigation, route }) {
  const params = route?.params ?? {};
  const role = params.role ?? 'customer';
  const ticket = params.ticket ?? 'CS-RPT-00125';
  const issue = params.issue ?? 'Poor Service Quality';
  const booking = params.booking ?? 'Kitchen Sink Repair';

  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');

  const handleAttach = (what) => {
    // Placeholder until file picking is added (the same pickers as Add More Information).
    Alert.alert(what, 'File upload will be added later.');
  };

  const handleSubmit = () => {
    if (reason === '') {
      Alert.alert('Choose a reason', 'Please select why you are still concerned.');
      return;
    }
    if (details.trim().length < 10) {
      Alert.alert(
        'Tell us more',
        'Please explain what is still wrong or what further assistance you need.'
      );
      return;
    }
    // Shows the shared support confirmation screen.
    navigation.replace('SupportConfirmation', {
      variant: 'further',
      ticket,
      issue,
      status: 'Further Review Requested',
      submissionType: 'Request for Further Review',
      role,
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
          <Text style={styles.pageTitle}>Request Further Assistance</Text>
          <Text style={styles.pageSubtitle}>
            Tell us why the resolution did not meet your expectations.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Report summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryTop}>
            <Text style={styles.ticket}>{ticket}</Text>
            <View style={styles.chip}>
              <Text style={styles.chipText}>RESOLVED</Text>
            </View>
          </View>
          <Text style={styles.issue}>{issue}</Text>
          <Text style={styles.booking}>Booking: {booking}</Text>
        </View>

        {/* Reason */}
        <Text style={styles.sectionTitle}>Why are you still concerned?</Text>
        {reasons.map((r) => {
          const active = reason === r;
          return (
            <TouchableOpacity
              key={r}
              style={[styles.reasonRow, active && styles.reasonRowActive]}
              activeOpacity={0.8}
              onPress={() => setReason(r)}
            >
              <Text style={[styles.reasonText, active && styles.reasonTextActive]}>{r}</Text>
              <View style={[styles.radio, active && styles.radioOn]}>
                {active && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Explanation */}
        <Text style={[styles.sectionTitle, { marginTop: 14 }]}>Additional Explanation</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Please explain what is still wrong or what further assistance you need…"
          placeholderTextColor="#7C8BA1"
          multiline
          textAlignVertical="top"
          value={details}
          onChangeText={setDetails}
        />

        {/* Attachments */}
        <Text style={styles.sectionTitle}>Attach Evidence (optional)</Text>
        <View style={styles.attachRow}>
          <TouchableOpacity
            style={styles.attachButton}
            activeOpacity={0.8}
            onPress={() => handleAttach('Upload Photos')}
          >
            <Text style={styles.attachIcon}>📷</Text>
            <Text style={styles.attachText}>Upload Photos</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.attachButton}
            activeOpacity={0.8}
            onPress={() => handleAttach('Upload Documents')}
          >
            <Text style={styles.attachIcon}>📄</Text>
            <Text style={styles.attachText}>Upload Documents</Text>
          </TouchableOpacity>
        </View>

        {/* Notice */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            Your request will be added to your existing report. Your earlier updates and
            the resolution will stay available. Only CornerServe support staff can update
            the case.
          </Text>
        </View>

        {/* Actions */}
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={handleSubmit}
        >
          <Text style={styles.primaryButtonText}>Request Further Review</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>Cancel</Text>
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
    fontSize: 21,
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

  summaryCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  ticket: {
    fontSize: 14,
    fontWeight: '700',
    color: ACCENT,
  },
  chip: {
    backgroundColor: '#e6f4ea',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    color: '#1e8e3e',
  },
  issue: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  booking: {
    fontSize: 13,
    color: MUTED,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 12,
  },
  reasonRow: {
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
  reasonRowActive: {
    backgroundColor: '#ffffff',
    borderColor: ACCENT,
  },
  reasonText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
    paddingRight: 10,
  },
  reasonTextActive: {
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

  textArea: {
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 16,
    height: 130,
    fontSize: 15,
    color: NAVY,
    marginBottom: 22,
  },

  attachRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  attachButton: {
    width: '48.5%',
    backgroundColor: '#DCE7F5',
    borderWidth: 1.5,
    borderColor: '#9FB4D3',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  attachIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  attachText: {
    fontSize: 13,
    fontWeight: '700',
    color: ACCENT,
  },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#C9DBF3',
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
    color: '#33445f',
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
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '600',
    color: MUTED,
  },
});