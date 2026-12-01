import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useJourney, markPaid, formatNaira } from './journeyStore';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const DECLINE_RED = '#DC4545';

export default function ServiceCompletedScreen({ navigation }) {
  const [method, setMethod] = useState('card');

  // The job and the amount John quoted (set on the provider's Send Quotation screen)
  const { requests } = useJourney();
  const job = requests.sarah;
  const amount = job.quote ? formatNaira(job.quote.total) : '—';

  const handlePay = () => {
    // Placeholder until the real payment system is built.
    // Marking it as paid updates Booking Details and the provider's Job Details.
    markPaid(job.id);
    navigation.navigate('ReviewRating');
  };

  const handleReport = () => {
    navigation.navigate('ReportProblem', {
      role: 'customer',
      bookingRef: 'CS-2026-00125',
      date: '14 November 2026',
      status: 'Completed',
      service: job.service,
      party: 'John Plumbing Services',
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Success section */}
      <View style={styles.successWrap}>
        <View style={styles.checkCircle}>
          <Text style={styles.checkMark}>✓</Text>
        </View>
        <Text style={styles.title}>Service Completed</Text>
        <Text style={styles.subtitle}>
          John Plumbing Services has marked this service as completed.
        </Text>
      </View>

      {/* Service summary */}
      <View style={styles.summaryCard}>
        <Text style={styles.providerName}>John Plumbing Services</Text>
        <Text style={styles.category}>🔧 Plumbing</Text>
        <View style={styles.divider} />
        <Text style={styles.serviceName}>{job.service}</Text>
        <Text style={styles.detail}>📅 {job.date}</Text>
        <Text style={styles.detail}>📍 {job.location}</Text>
      </View>

      {/* Payment section */}
      <Text style={styles.sectionTitle}>PAYMENT</Text>
      <View style={styles.card}>
        <Text style={styles.amountLabel}>Amount Due</Text>
        <Text style={styles.amount}>{amount}</Text>
        <Text style={styles.status}>Payment Status: 🟡 Pending</Text>
        <Text style={styles.note}>
          Review the service details before completing your payment.
        </Text>
      </View>

      {/* Payment method */}
      <Text style={styles.sectionTitle}>PAYMENT METHOD</Text>

      <TouchableOpacity
        activeOpacity={0.8}
        style={[styles.methodCard, method === 'card' && styles.methodSelected]}
        onPress={() => setMethod('card')}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.methodTitle}>💳 Card</Text>
          <Text style={styles.methodSub}>
            Visa, Mastercard or other supported cards
          </Text>
        </View>
        <View style={[styles.radio, method === 'card' && styles.radioOn]}>
          {method === 'card' && <View style={styles.radioDot} />}
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.methodCard,
          method === 'transfer' && styles.methodSelected,
        ]}
        onPress={() => setMethod('transfer')}
      >
        <View style={{ flex: 1 }}>
          <Text style={styles.methodTitle}>🏦 Bank Transfer</Text>
        </View>
        <View style={[styles.radio, method === 'transfer' && styles.radioOn]}>
          {method === 'transfer' && <View style={styles.radioDot} />}
        </View>
      </TouchableOpacity>

      {/* Main button */}
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.payButton}
        onPress={handlePay}
      >
        <Text style={styles.payText}>{job.quote ? `Pay ${amount}` : 'Pay'}</Text>
      </TouchableOpacity>
      <Text style={styles.secure}>Secure payment through CornerServe.</Text>

      {/* Dispute / help */}
      <View style={styles.helpWrap}>
        <Text style={styles.helpText}>Having a problem with this service?</Text>
        <TouchableOpacity onPress={handleReport}>
          <Text style={styles.reportText}>Report a Problem</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF1FC',
  },
  content: { padding: 20, paddingTop: 55, paddingBottom: 40 },

  successWrap: { alignItems: 'center', marginTop: 24, marginBottom: 24 },
  checkCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#2ecc71',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  checkMark: { color: '#fff', fontSize: 36, fontWeight: '700' },
  title: { fontSize: 24, fontWeight: '700', color: NAVY },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 20,
  },

  summaryCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 24,
  },
  providerName: { fontSize: 17, fontWeight: 'bold', color: NAVY },
  category: { fontSize: 14, color: '#444', marginTop: 4 },
  divider: { height: 1, backgroundColor: '#CBD5E1', marginVertical: 12 },
  serviceName: { fontSize: 16, fontWeight: '600', color: NAVY },
  detail: { fontSize: 14, color: '#444', marginTop: 6 },

  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 10,
  },
  amountLabel: { fontSize: 14, color: '#64748B', textAlign: 'center' },
  amount: {
    fontSize: 36,
    fontWeight: '700',
    color: NAVY,
    textAlign: 'center',
    marginVertical: 6,
  },
  status: {
    fontSize: 14,
    fontWeight: '500',
    color: NAVY,
    textAlign: 'center',
  },
  note: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 10,
  },

  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
  },
  methodSelected: { borderColor: ACCENT },
  methodTitle: { fontSize: 16, fontWeight: '600', color: NAVY },
  methodSub: { fontSize: 13, color: '#64748B', marginTop: 4 },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: { borderColor: ACCENT },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: ACCENT,
  },

  payButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  payText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  secure: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 10,
  },

  helpWrap: { alignItems: 'center', marginTop: 28 },
  helpText: { fontSize: 13, color: '#64748B' },
  reportText: {
    fontSize: 14,
    fontWeight: '600',
    color: DECLINE_RED,
    marginTop: 6,
  },
});