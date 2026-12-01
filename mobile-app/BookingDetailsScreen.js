import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useJourney, customerTrackerStep, formatNaira } from './journeyStore';
import { johnIdentityApproved } from './providerFlags';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const GREEN = '#2ecc71';
const DECLINE_RED = '#DC4545';

const stepLabels = [
  'Request Sent',
  'Quote Received',
  'Booking Confirmed',
  'Provider On The Way',
  'Service In Progress',
  'Service Completed',
];

// The headline for each stage of the job (the stage is set by the provider).
const statusInfo = [
  { title: 'Service Confirmed', sub: 'Your provider has confirmed this booking.' },
  { title: 'Provider On The Way', sub: 'Your provider is on the way to your location.' },
  { title: 'Provider Has Arrived', sub: 'Your provider has arrived at your location.' },
  { title: 'Service In Progress', sub: 'Your provider is working on this service.' },
  {
    title: 'Service Completed',
    sub: 'Your provider has marked this job as completed. Please confirm to continue.',
  },
];

export default function BookingDetailsScreen({ navigation }) {
  // The job and how far along it is, as set by the provider (journeyStore.js)
  const { requests } = useJourney();
  const job = requests.sarah;
  const stage = job.stage;
  const amount = job.quote ? formatNaira(job.quote.total) : '—';

  // done = steps already finished, current = the next step to happen
  const step = customerTrackerStep(stage);
  const progressSteps = stepLabels.map((label, index) => ({
    label,
    done: index <= step,
    current: index === step + 1,
  }));

  const handleMoreOptions = () => {
    Alert.alert('More Options', null, [
      {
        text: 'Report a Problem',
        onPress: () =>
          navigation.navigate('ReportProblem', {
            role: 'customer',
            bookingRef: 'CS-2026-00125',
            date: '14 November 2026',
            status: 'Confirmed',
            service: job.service,
            party: 'John Plumbing Services',
          }),
      },
      { text: 'Get Help', onPress: () => {} },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleCancelBooking = () => {
    Alert.alert(
      'Cancel this booking?',
      'John Plumbing Services will be notified.',
      [
        { text: 'Keep Booking', style: 'cancel' },
        { text: 'Cancel Booking', style: 'destructive', onPress: () => navigation.goBack() },
      ]
    );
  };

  return (
    <View style={styles.screen}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Booking Details</Text>
        <TouchableOpacity onPress={handleMoreOptions}>
          <Text style={styles.moreIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* Status card */}
        <View style={styles.statusCard}>
          <View style={styles.statusTitleRow}>
            <View style={styles.statusDot} />
            <Text style={styles.statusTitle}>{statusInfo[stage].title}</Text>
          </View>
          <Text style={styles.statusSub}>{statusInfo[stage].sub}</Text>
        </View>

        {/* Provider information */}
        <Text style={styles.sectionLabel}>PROVIDER INFORMATION</Text>
        <View style={styles.card}>
          <Text style={styles.providerName}>John Plumbing Services</Text>
          <Text style={styles.providerCategory}>🔧 Plumbing</Text>
          <Text style={styles.providerRating}>⭐ 4.8 · 24 reviews</Text>
          {johnIdentityApproved && (
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>✓ Verified Provider</Text>
            </View>
          )}
          <TouchableOpacity onPress={() => navigation.navigate('Chat')}>
            <Text style={styles.messageLink}>Message Provider →</Text>
          </TouchableOpacity>
        </View>

        {/* Service information */}
        <Text style={styles.sectionLabel}>SERVICE INFORMATION</Text>
        <View style={styles.card}>
          <Text style={styles.jobTitle}>{job.service}</Text>
          <Text style={styles.detailText}>📅 {job.date}</Text>
          <Text style={styles.detailText}>📍 {job.location}</Text>
          <Text style={styles.detailText}>💰 {amount}</Text>
        </View>

        {/* Service progress */}
        <Text style={styles.sectionLabel}>SERVICE PROGRESS</Text>
        <View style={styles.progressCard}>
          {progressSteps.map((s, index) => (
            <View key={s.label} style={styles.progressRow}>
              <View style={styles.progressLeft}>
                <View
                  style={[
                    styles.progressDot,
                    s.done && styles.progressDotDone,
                    s.current && styles.progressDotCurrent,
                  ]}
                >
                  <Text style={styles.progressDotText}>{s.done ? '✓' : ''}</Text>
                </View>
                {index < progressSteps.length - 1 && (
                  <View
                    style={[
                      styles.progressLine,
                      index < step && styles.progressLineDone,
                    ]}
                  />
                )}
              </View>
              <Text
                style={[
                  styles.progressLabel,
                  s.done && styles.progressLabelDone,
                  s.current && styles.progressLabelCurrent,
                ]}
              >
                {s.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Payment */}
        <Text style={styles.sectionLabel}>PAYMENT</Text>
        <View style={styles.card}>
          <Text style={styles.paymentAmount}>{amount}</Text>
          <View style={styles.paymentStatusRow}>
            <Text style={styles.paymentStatusLabel}>Payment Status:</Text>
            <Text style={job.paid ? styles.paymentStatusPaid : styles.paymentStatusPending}>
              {job.paid ? '🟢 Paid' : '🟡 Pending'}
            </Text>
          </View>
          <Text style={styles.paymentNote}>
            Payment will be completed according to the selected payment method.
          </Text>
        </View>

        {/* Bottom actions */}
        {stage === 4 && !job.paid && (
          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ServiceCompleted')}
          >
            <Text style={styles.primaryButtonText}>Confirm Service Completed</Text>
          </TouchableOpacity>
        )}

        {job.paid && !job.review && (
          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ReviewRating')}
          >
            <Text style={styles.primaryButtonText}>Leave a Review</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={stage === 4 || job.paid ? styles.secondaryButton : styles.primaryButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Chat')}
        >
          <Text
            style={stage === 4 || job.paid ? styles.secondaryButtonText : styles.primaryButtonText}
          >
            Message Provider
          </Text>
        </TouchableOpacity>

        {stage === 0 && (
          <TouchableOpacity onPress={handleCancelBooking}>
            <Text style={styles.cancelText}>Cancel Booking</Text>
          </TouchableOpacity>
        )}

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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
  },
  backArrow: {
    fontSize: 22,
    color: '#1a1a1a',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
  },
  moreIcon: {
    fontSize: 20,
    color: '#1a1a1a',
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  statusCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },
  statusTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: GREEN,
    marginRight: 10,
  },
  statusTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
  },
  statusSub: {
    fontSize: 13,
    color: '#444',
    lineHeight: 19,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 24,
  },
  providerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  providerCategory: {
    fontSize: 13,
    color: '#555',
    marginBottom: 4,
  },
  providerRating: {
    fontSize: 13,
    color: '#555',
    marginBottom: 10,
  },
  verifiedBadge: {
    backgroundColor: '#e6f4ea',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e8e3e',
  },
  messageLink: {
    fontSize: 14,
    fontWeight: '600',
    color: ACCENT,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 10,
  },
  detailText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 6,
  },

  progressCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 24,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  progressLeft: {
    alignItems: 'center',
    width: 26,
  },
  progressDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#ccc',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressDotDone: {
    backgroundColor: GREEN,
    borderColor: GREEN,
  },
  progressDotCurrent: {
    borderColor: ACCENT,
    borderWidth: 3,
  },
  progressDotText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressLine: {
    width: 2,
    height: 30,
    backgroundColor: '#ccc',
  },
  progressLineDone: {
    backgroundColor: GREEN,
  },
  progressLabel: {
    fontSize: 14,
    color: '#999',
    marginLeft: 12,
    marginTop: 2,
  },
  progressLabelDone: {
    color: '#1a1a1a',
    fontWeight: '600',
  },
  progressLabelCurrent: {
    color: ACCENT,
    fontWeight: '700',
  },

  paymentAmount: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 10,
  },
  paymentStatusRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  paymentStatusLabel: {
    fontSize: 13,
    color: '#555',
    marginRight: 6,
  },
  paymentStatusPending: {
    fontSize: 13,
    fontWeight: '700',
    color: '#b8860b',
  },
  paymentStatusPaid: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e8e3e',
  },
  paymentNote: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 18,
  },

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  secondaryButtonText: {
    color: NAVY,
    fontSize: 15,
    fontWeight: '600',
  },
  cancelText: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: DECLINE_RED,
  },
});