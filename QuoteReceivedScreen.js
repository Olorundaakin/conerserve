import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useJourney, setQuoteStatus, formatNaira } from './journeyStore';
import { johnIdentityApproved } from './providerFlags';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const DECLINE_RED = '#DC4545';

export default function QuoteReceivedScreen({ navigation }) {
  // The request and the quote John sent for it (set on the provider's Send Quotation screen)
  const { requests } = useJourney();
  const job = requests.sarah;
  const quote = job.quote;

  // Accepting the quote confirms the booking. The Bookings screen updates to match,
  // and the job appears under Upcoming on the provider's Jobs screen.
  const handleAccept = () => {
    setQuoteStatus('john', 'accepted');
    navigation.navigate('BookingConfirmed');
  };

  const handleDecline = () => {
    Alert.alert(
      'Decline this quote?',
      'You can still request a different provider for this job.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Decline',
          style: 'destructive',
          onPress: () => {
            setQuoteStatus('john', 'declined');
            navigation.goBack();
          },
        },
      ]
    );
  };

  // The costs John filled in, skipping any he left empty
  const breakdown = quote
    ? [
        { label: 'Labour', amount: quote.labour },
        { label: 'Call-out fee', amount: quote.callOut },
        { label: 'Materials', amount: quote.materials },
        { label: 'Other charges', amount: quote.other },
      ].filter((row) => row.amount > 0)
    : [];

  return (
    <View style={styles.screen}>

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Quote Received</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* Provider card */}
        <View style={styles.providerCard}>
          <Text style={styles.providerName}>John Plumbing Services</Text>
          <Text style={styles.providerCategory}>🔧 Plumbing</Text>
          <Text style={styles.providerRating}>⭐ 4.8 · 24 reviews</Text>
          {johnIdentityApproved && (
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>✓ Verified Provider</Text>
            </View>
          )}
        </View>

        {/* Your request */}
        <Text style={styles.sectionLabel}>YOUR REQUEST</Text>
        <Text style={styles.requestText}>{job.description}</Text>
        <Text style={styles.requestMeta}>📍 {job.location}</Text>
        <Text style={styles.requestMeta}>📅 {job.date}</Text>

        {/* Quote: made to stand out */}
        {quote && (
          <View style={styles.quoteCard}>
            <Text style={styles.quoteLabel}>Provider's Quote</Text>
            <Text style={styles.quoteAmount}>{formatNaira(quote.total)}</Text>

            {breakdown.length > 0 && (
              <View style={styles.breakdown}>
                {breakdown.map((row) => (
                  <View key={row.label} style={styles.breakdownRow}>
                    <Text style={styles.breakdownLabel}>{row.label}</Text>
                    <Text style={styles.breakdownValue}>{formatNaira(row.amount)}</Text>
                  </View>
                ))}
              </View>
            )}

            {!!quote.details && (
              <Text style={styles.quoteIncludes}>{quote.details}</Text>
            )}
            <Text style={styles.quoteDisclaimer}>
              Final cost may change if additional work or materials are required.
              Any additional cost should be agreed before the work continues.
            </Text>
          </View>
        )}

        {/* Validity */}
        <Text style={styles.validityText}>Quote sent: Just now</Text>
        {quote && (
          <Text style={styles.validitySubtext}>Valid for: {quote.validity}</Text>
        )}

        {/* Actions */}
        <TouchableOpacity
          style={styles.acceptButton}
          activeOpacity={0.85}
          onPress={handleAccept}
        >
          <Text style={styles.acceptButtonText}>Accept & Continue</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Chat', { conversationId: 'john' })}
        >
          <Text style={styles.messageText}>Message Provider</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleDecline}>
          <Text style={styles.declineText}>Decline Quote</Text>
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
  topBar: {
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
  topBarTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  providerCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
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
    marginBottom: 10,
  },
  verifiedBadge: {
    backgroundColor: '#e6f4ea',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e8e3e',
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 10,
  },
  requestText: {
    fontSize: 14,
    color: '#444',
    lineHeight: 21,
    marginBottom: 10,
  },
  requestMeta: {
    fontSize: 13,
    color: '#444',
    marginBottom: 4,
  },

  quoteCard: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: ACCENT,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  quoteLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
  },
  quoteAmount: {
    fontSize: 30,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 12,
  },
  breakdown: {
    alignSelf: 'stretch',
    borderTopWidth: 1,
    borderTopColor: '#CBD5E1',
    paddingTop: 12,
    marginBottom: 12,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  breakdownLabel: {
    fontSize: 13,
    color: '#555',
  },
  breakdownValue: {
    fontSize: 13,
    fontWeight: '600',
    color: NAVY,
  },
  quoteIncludes: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  quoteDisclaimer: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 18,
  },

  validityText: {
    fontSize: 13,
    color: '#333',
    marginBottom: 2,
  },
  validitySubtext: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 26,
  },

  acceptButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  acceptButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  messageText: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: ACCENT,
    marginBottom: 16,
  },
  declineText: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: DECLINE_RED,
  },
});