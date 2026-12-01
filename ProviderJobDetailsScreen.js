import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useJourney, setJobStage, formatNaira } from './journeyStore';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const GREEN = '#2ecc71';

// Sample content for the design, not real CornerServe data.
const phoneVerified = true;

const steps = [
  'Booking Confirmed',
  'Provider On The Way',
  'Provider Arrived',
  'Service In Progress',
  'Service Completed',
];

// The action button for each stage (stage = index of the last finished step).
const actionLabels = [
  'Start Journey',
  "I've Arrived",
  'Start Service',
  'Mark as Completed',
];

const statusText = [
  { title: 'Booking Confirmed', sub: 'This service has been booked successfully.' },
  { title: 'Provider On The Way', sub: 'The customer knows you are on your way.' },
  { title: 'Provider Arrived', sub: 'You have arrived at the customer\'s location.' },
  { title: 'Service In Progress', sub: 'You are currently working on this job.' },
  { title: 'Service Completed', sub: 'The customer has been notified to confirm completion.' },
];

const getInitials = (name) =>
  name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export default function ProviderJobDetailsScreen({ navigation, route }) {
  // Which job is this? Use the id passed in, or the one the provider last opened.
  const { requests, selectedRequestId } = useJourney();
  const requestId = route?.params?.requestId ?? selectedRequestId;
  const job = requests[requestId];

  // A request only becomes a confirmed job after the customer accepts the quotation.
  const confirmed = job.status === 'accepted';

  // The job's progress lives in journeyStore.js, so the Jobs screen and the
  // customer's tracker always agree with this screen.
  // 0 = only "Booking Confirmed" is done. 4 = every step is done.
  const stage = job.stage;
  const finished = stage === 4;

  const handleMoreOptions = () => {
    Alert.alert('More Options', null, [
      {
        text: 'Report a Problem',
        onPress: () =>
          navigation.navigate('ReportProblem', {
            role: 'provider',
            bookingRef: 'CS-2026-00125',
            date: '14 November 2026',
            status: 'Confirmed',
            service: job.service,
            party: job.customer,
          }),
      },
      { text: 'Get Help', onPress: () => {} },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleAction = () => {
    if (stage === 3) {
      Alert.alert(
        'Mark as completed?',
        'The customer will be notified and asked to confirm completion before payment.',
        [
          { text: 'Not Yet', style: 'cancel' },
          { text: 'Mark as Completed', onPress: () => setJobStage(job.id, 4) },
        ]
      );
      return;
    }
    setJobStage(job.id, stage + 1);
  };

  // What the status card says. Before the customer accepts, there is no job yet.
  const status = confirmed
    ? statusText[stage]
    : {
        title: 'Awaiting Customer',
        sub: 'This becomes a confirmed job once the customer accepts your quotation.',
      };

  return (
    <View style={styles.screen}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Job Details</Text>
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
            <View style={[styles.statusDot, !confirmed && styles.statusDotWaiting]} />
            <Text style={styles.statusTitle}>{status.title}</Text>
          </View>
          <Text style={styles.statusSub}>{status.sub}</Text>
        </View>

        {/* Customer information */}
        <Text style={styles.sectionLabel}>CUSTOMER INFORMATION</Text>
        <View style={styles.card}>
          <View style={styles.customerRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getInitials(job.customer)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.customerName}>{job.customer}</Text>
              <Text style={styles.customerLocation}>📍 {job.location}</Text>
              {phoneVerified && (
                <View style={styles.verifiedBadge}>
                  <Text style={styles.verifiedText}>✓ Phone Verified</Text>
                </View>
              )}
            </View>
          </View>
          {job.conversationId && (
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('ProviderChat', {
                  conversationId: job.conversationId,
                })
              }
            >
              <Text style={styles.primaryButtonText}>Message Customer</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Service information */}
        <Text style={styles.sectionLabel}>SERVICE INFORMATION</Text>
        <View style={styles.card}>
          <Text style={styles.serviceName}>{job.service}</Text>
          <Text style={styles.detailText}>📅 Scheduled: {job.date}</Text>
          <Text style={styles.detailText}>
            📍 {confirmed && job.address ? job.address : job.location}
          </Text>
          <Text style={styles.detailText}>
            💰 {confirmed ? 'Agreed amount' : 'Your quotation'}:{' '}
            {job.quote ? formatNaira(job.quote.total) : 'Not sent yet'}
          </Text>
        </View>

        {/* Job progress (only once the job is confirmed) */}
        {confirmed && (
          <>
            <Text style={styles.sectionLabel}>JOB PROGRESS</Text>
            <View style={styles.progressCard}>
              {steps.map((label, index) => {
                const done = index <= stage;
                const current = index === stage + 1;
                return (
                  <View key={label} style={styles.progressRow}>
                    <View style={styles.progressLeft}>
                      <View
                        style={[
                          styles.progressDot,
                          done && styles.progressDotDone,
                          current && styles.progressDotCurrent,
                        ]}
                      >
                        <Text style={styles.progressDotText}>{done ? '✓' : ''}</Text>
                      </View>
                      {index < steps.length - 1 && (
                        <View
                          style={[
                            styles.progressLine,
                            index < stage && styles.progressLineDone,
                          ]}
                        />
                      )}
                    </View>
                    <Text
                      style={[
                        styles.progressLabel,
                        done && styles.progressLabelDone,
                        current && styles.progressLabelCurrent,
                      ]}
                    >
                      {label}
                    </Text>
                  </View>
                );
              })}
            </View>

            {/* Action button: one at a time, changes with the job's progress */}
            {finished ? (
              <View style={styles.doneCard}>
                <Text style={styles.doneTitle}>
                  {job.paid ? '✓ Paid' : '✓ Marked as Completed'}
                </Text>
                <Text style={styles.doneText}>
                  {job.paid
                    ? 'The customer has confirmed completion and paid for this job.'
                    : 'Waiting for the customer to confirm completion.'}
                </Text>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.primaryButton}
                activeOpacity={0.85}
                onPress={handleAction}
              >
                <Text style={styles.primaryButtonText}>{actionLabels[stage]}</Text>
              </TouchableOpacity>
            )}
          </>
        )}

        {/* Notice */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            Once you mark a service as completed, the customer will be notified
            and asked to confirm completion before proceeding with payment.
          </Text>
        </View>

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
  statusDotWaiting: {
    backgroundColor: '#F5A623',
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
  customerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 19,
    fontWeight: 'bold',
  },
  customerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 3,
  },
  customerLocation: {
    fontSize: 13,
    color: '#555',
  },
  verifiedBadge: {
    backgroundColor: '#e6f4ea',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
    marginTop: 7,
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e8e3e',
  },
  serviceName: {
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

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 18,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  doneCard: {
    backgroundColor: '#e6f4ea',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 18,
  },
  doneTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e8e3e',
    marginBottom: 4,
  },
  doneText: {
    fontSize: 13,
    color: '#444',
    textAlign: 'center',
  },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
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