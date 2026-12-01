import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';
const GREEN = '#1e8e3e';
const ORANGE = '#b8860b';

const documents = [
  'National ID (NIN)',
  'International Passport',
  "Driver's Licence",
  "Voter's Card",
];

const benefits = [
  'Build customer confidence',
  'Strengthen your professional profile',
  'Help customers identify verified providers',
];

// The identity check goes through these stages. Only "approved" means CornerServe
// has actually reviewed the documents, so only then may a Verified Provider badge show.
// For now the screen starts at "not_submitted"; real upload and review come later.
const identityStages = {
  not_submitted: { text: 'Not Submitted', done: false },
  in_review: { text: 'Under Review', done: false },
  rejected: { text: 'Not Approved — resubmit', done: false },
  approved: { text: 'Verified', done: true },
};

export default function VerificationScreen({ navigation }) {
  const [identityStatus] = useState('not_submitted');
  const [selectedDoc, setSelectedDoc] = useState('');

  // Sample content for the design, not real CornerServe data.
  const items = [
    { label: 'Phone Number', text: 'Verified', done: true },
    { label: 'Email Address', text: 'Verified', done: true },
    {
      label: 'Identity Verification',
      text: identityStages[identityStatus].text,
      done: identityStages[identityStatus].done,
    },
    { label: 'Profile Information', text: 'Completed', done: true },
  ];

  const completed = items.filter((i) => i.done).length;

  const handleStart = () => {
    if (selectedDoc === '') {
      Alert.alert(
        'Choose a document',
        'Select the identity document you want to submit.'
      );
      return;
    }
    // Secure document upload and review status come in a later version.
    Alert.alert(
      'Verification',
      `Secure upload for your ${selectedDoc} is coming soon. Your identity is only marked as verified after CornerServe reviews your documents.`
    );
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.pageTitle}>Verification Status</Text>
          <Text style={styles.pageSubtitle}>
            Verify your identity to build customer trust.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Progress */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Your Verification Progress</Text>
          <Text style={styles.progressCount}>
            {completed} of {items.length} completed
          </Text>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${(completed / items.length) * 100}%` },
              ]}
            />
          </View>

          {items.map((item) => (
            <View key={item.label} style={styles.progressRow}>
              <View
                style={[
                  styles.statusCircle,
                  { backgroundColor: item.done ? '#2ecc71' : '#ffffff' },
                  !item.done && styles.statusCirclePending,
                ]}
              >
                <Text style={styles.statusCircleText}>{item.done ? '✓' : ''}</Text>
              </View>
              <Text style={styles.progressLabel}>{item.label}</Text>
              <Text
                style={[
                  styles.progressStatus,
                  { color: item.done ? GREEN : ORANGE },
                ]}
              >
                {item.text}
              </Text>
            </View>
          ))}
        </View>

        {/* Identity verification */}
        <View style={styles.card}>
          <Text style={styles.bigTitle}>Verify Your Identity</Text>
          <Text style={styles.description}>
            Submit a valid identity document so CornerServe can confirm your identity.
          </Text>

          <Text style={styles.subLabel}>ACCEPTED DOCUMENTS</Text>
          {documents.map((doc) => {
            const active = selectedDoc === doc;
            return (
              <TouchableOpacity
                key={doc}
                style={[styles.docRow, active && styles.docRowActive]}
                activeOpacity={0.8}
                onPress={() => setSelectedDoc(doc)}
              >
                <Text style={[styles.docText, active && styles.docTextActive]}>{doc}</Text>
                <View style={[styles.radio, active && styles.radioOn]}>
                  {active && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={handleStart}
          >
            <Text style={styles.primaryButtonText}>Start Verification</Text>
          </TouchableOpacity>
        </View>

        {/* Benefits */}
        <Text style={styles.sectionTitle}>Why Get Verified?</Text>
        <View style={styles.benefitsWrap}>
          {benefits.map((b) => (
            <View key={b} style={styles.benefitRow}>
              <Text style={styles.benefitCheck}>✓</Text>
              <Text style={styles.benefitText}>{b}</Text>
            </View>
          ))}
        </View>

        {/* Notice */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>🔒</Text>
          <Text style={styles.noticeText}>
            Your identity documents are private and will not appear on your public
            profile. Verification is subject to CornerServe's review.
          </Text>
        </View>

        {/* Continue */}
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={handleStart}
        >
          <Text style={styles.primaryButtonText}>Continue Verification</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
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

  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  progressCount: {
    fontSize: 13,
    color: MUTED,
    marginBottom: 10,
  },
  progressTrack: {
    height: 8,
    backgroundColor: '#ffffff',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressFill: {
    height: 8,
    backgroundColor: '#2ecc71',
    borderRadius: 4,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statusCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  statusCirclePending: {
    borderWidth: 2,
    borderColor: '#e0a100',
  },
  statusCircleText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  progressLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
  },
  progressStatus: {
    fontSize: 12,
    fontWeight: '700',
  },

  bigTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#444',
    lineHeight: 21,
    marginBottom: 18,
  },
  subLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 10,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  docRowActive: {
    borderColor: ACCENT,
  },
  docText: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
  },
  docTextActive: {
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

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 12,
  },
  benefitsWrap: {
    marginBottom: 20,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  benefitCheck: {
    fontSize: 16,
    fontWeight: 'bold',
    color: GREEN,
    marginRight: 12,
  },
  benefitText: {
    flex: 1,
    fontSize: 14,
    color: NAVY,
  },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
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
});