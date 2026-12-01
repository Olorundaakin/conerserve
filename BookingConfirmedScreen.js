import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useJourney, formatNaira } from './journeyStore';

const NAVY = '#102345';
const DECLINE_RED = '#DC4545';

export default function BookingConfirmedScreen({ navigation }) {
  // The booking is the request John quoted for, with the amount he quoted
  // (set on the provider's Send Quotation screen).
  const { requests } = useJourney();
  const job = requests.sarah;
  const amount = job.quote ? formatNaira(job.quote.total) : '—';

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* Success section */}
        <View style={styles.successCircle}>
          <Text style={styles.successIcon}>✓</Text>
        </View>
        <Text style={styles.successTitle}>Booking Confirmed!</Text>
        <Text style={styles.successSubtitle}>
          Your service has been booked successfully.
        </Text>

        {/* Booking details card */}
        <View style={styles.card}>
          <Text style={styles.providerName}>John Plumbing Services</Text>
          <Text style={styles.providerCategory}>🔧 Plumbing</Text>
          <Text style={styles.providerRating}>⭐ 4.8 · 24 reviews</Text>

          <View style={styles.divider} />

          <Text style={styles.detailRow}>📅 {job.date}</Text>
          <Text style={styles.detailRow}>📍 {job.location}</Text>
          <Text style={styles.detailRow}>💰 {amount}</Text>

          <View style={styles.statusBadge}>
            <View style={styles.greenDot} />
            <Text style={styles.statusText}>Confirmed</Text>
          </View>
        </View>

        {/* Service details */}
        <Text style={styles.label}>Service</Text>
        <Text style={styles.serviceText}>{job.service}</Text>

        <View style={styles.paymentRow}>
          <Text style={styles.paymentLabel}>Quote:</Text>
          <Text style={styles.paymentValue}>{amount}</Text>
        </View>
        <View style={styles.paymentRow}>
          <Text style={styles.paymentLabel}>Payment:</Text>
          <Text style={styles.paymentValuePending}>To be paid</Text>
        </View>

        {/* Actions */}
        <TouchableOpacity
          style={styles.messageButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Chat', { conversationId: 'john' })}
        >
          <Text style={styles.messageButtonText}>Message Provider</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.viewBookingButton}
          onPress={() => navigation.navigate('BookingDetails')}
        >
          <Text style={styles.viewBookingText}>View Booking</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.cancelText}>Cancel Booking</Text>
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
  container: {
    paddingHorizontal: 24,
    paddingTop: 70,
    paddingBottom: 40,
    alignItems: 'center',
  },
  successCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#2ecc71',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  successIcon: {
    fontSize: 34,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  successTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    width: '100%',
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 20,
    marginBottom: 28,
  },
  providerName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  providerCategory: {
    fontSize: 13,
    color: '#444',
    marginBottom: 4,
  },
  providerRating: {
    fontSize: 13,
    color: '#444',
  },
  divider: {
    height: 1,
    backgroundColor: '#CBD5E1',
    marginVertical: 14,
  },
  detailRow: {
    fontSize: 14,
    color: '#444',
    marginBottom: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6f4ea',
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginTop: 8,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2ecc71',
    marginRight: 6,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e8e3e',
  },
  label: {
    width: '100%',
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 8,
  },
  serviceText: {
    width: '100%',
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  paymentRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  paymentLabel: {
    fontSize: 14,
    color: '#555',
  },
  paymentValue: {
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
  },
  paymentValuePending: {
    fontSize: 14,
    fontWeight: '600',
    color: '#b8860b',
  },
  messageButton: {
    width: '100%',
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 26,
    marginBottom: 14,
  },
  messageButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  viewBookingButton: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  viewBookingText: {
    color: NAVY,
    fontSize: 15,
    fontWeight: '600',
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: DECLINE_RED,
  },
});