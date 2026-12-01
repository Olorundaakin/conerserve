import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useJourney, jobTabFor, formatNaira } from './journeyStore';

const NAVY = '#102345';
const ACCENT = '#0754B8';

const tabs = ['Upcoming', 'Active', 'Completed', 'Cancelled'];

// What the customer sees on John's card while the job moves along on the provider's side.
const stageLabels = [
  'Confirmed',
  'Provider On The Way',
  'Provider Arrived',
  'Service In Progress',
  'Service Completed',
];

export default function BookingsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('Upcoming');

  // John's card is driven by the provider's side (journeyStore.js):
  //   none -> received (quote sent) -> accepted (booking confirmed, then the job's stage)
  //   or declined (customer said no) / unavailable (John said no)
  const { quotes, requests } = useJourney();
  const johnStatus = quotes.john;
  const job = requests.sarah; // the request John is working on
  const quote = job.quote;

  // Which tab John's card sits in
  let johnTab = 'Upcoming';
  if (johnStatus === 'accepted') johnTab = jobTabFor(job) ?? 'Upcoming';
  if (johnStatus === 'declined' || johnStatus === 'unavailable') johnTab = 'Cancelled';

  const johnViews = {
    none: { label: 'Awaiting Quote', dot: '#e0a100', color: '#b8860b' },
    received: { label: 'Quote Received', dot: ACCENT, color: ACCENT },
    accepted: {
      label: job.paid ? 'Paid' : stageLabels[job.stage],
      dot: '#2ecc71',
      color: '#1e8e3e',
    },
    declined: { label: 'Quote Declined', dot: '#94A3B8', color: '#64748B' },
    unavailable: { label: 'Provider Unavailable', dot: '#94A3B8', color: '#64748B' },
  };
  const johnView = johnViews[johnStatus] ?? johnViews.none;

  const canMessageJohn =
    johnStatus === 'none' || johnStatus === 'received' || johnStatus === 'accepted';

  const showJohn = johnStatus !== 'idle' && johnTab === activeTab;
  const showSarah = activeTab === 'Upcoming';
  const hasAnything = showJohn || showSarah;

  return (
    <View style={styles.screen}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.pageTitle}>My Bookings</Text>
        <Text style={styles.pageSubtitle}>
          Keep track of your services and appointments.
        </Text>
      </View>

      {/* Status tabs */}
      <View style={styles.tabsRow}>
        {tabs.map((tab) => {
          const active = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={styles.statusTab}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.statusTabText, active && styles.statusTabTextActive]}>
                {tab}
              </Text>
              <View style={[styles.indicator, active && styles.indicatorActive]} />
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* John: one card for every stage of the job */}
        {showJohn && (
          <View style={styles.card}>
            <Text style={styles.providerName}>John Plumbing Services</Text>
            <Text style={styles.providerCategory}>🔧 Plumbing</Text>
            <View style={styles.statusRow}>
              <View style={[styles.dot, { backgroundColor: johnView.dot }]} />
              <Text style={[styles.statusText, { color: johnView.color }]}>
                {johnView.label}
              </Text>
            </View>

            <View style={styles.divider} />

            <Text style={styles.jobTitle}>{job.service}</Text>
            <Text style={styles.detailText}>📅 {job.date}</Text>
            <Text style={styles.detailText}>📍 {job.location}</Text>

            {johnStatus === 'none' && (
              <Text style={styles.waitingText}>Waiting for John to send a quote</Text>
            )}
            {(johnStatus === 'received' || johnStatus === 'declined') && quote && (
              <Text style={styles.priceText}>Quote: {formatNaira(quote.total)}</Text>
            )}
            {johnStatus === 'accepted' && quote && (
              <Text style={styles.priceText}>{formatNaira(quote.total)}</Text>
            )}

            {canMessageJohn && (
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={() => navigation.navigate('Chat', { conversationId: 'john' })}
                >
                  <Text style={styles.secondaryButtonText}>Message</Text>
                </TouchableOpacity>
                {johnStatus === 'received' && (
                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => navigation.navigate('QuoteReceived')}
                  >
                    <Text style={styles.primaryButtonText}>View Quote</Text>
                  </TouchableOpacity>
                )}
                {johnStatus === 'accepted' && (
                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => navigation.navigate('BookingDetails')}
                  >
                    <Text style={styles.primaryButtonText}>View Details</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        )}

        {/* Sarah's booking (a separate provider, still a static example) */}
        {showSarah && (
          <View style={styles.card}>
            <Text style={styles.providerName}>Sarah Cleaning Services</Text>
            <Text style={styles.providerCategory}>🧹 Cleaning</Text>
            <View style={styles.statusRow}>
              <View style={[styles.dot, { backgroundColor: '#e0a100' }]} />
              <Text style={[styles.statusText, { color: '#b8860b' }]}>Awaiting Confirmation</Text>
            </View>

            <View style={styles.divider} />

            <Text style={styles.jobTitle}>House Cleaning</Text>
            <Text style={styles.detailText}>📅 Tomorrow, 10:00 AM</Text>
            <Text style={styles.detailText}>📍 Akure, Ondo State</Text>
            <Text style={styles.priceText}>From ₦8,000</Text>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => navigation.navigate('Chat', { conversationId: 'sarahCleaning' })}
              >
                <Text style={styles.secondaryButtonText}>Message</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() =>
                  Alert.alert('Booking Details', 'Full details for this booking coming soon.')
                }
              >
                <Text style={styles.primaryButtonText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {!hasAnything && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyText}>No {activeTab.toLowerCase()} bookings yet</Text>
          </View>
        )}

      </ScrollView>

      {/* Bottom tab bar — Bookings is active on this screen */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.replace('CustomerHome')}
        >
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.replace('Explore')}
        >
          <Text style={styles.navIcon}>🔍</Text>
          <Text style={styles.navLabel}>Explore</Text>
        </TouchableOpacity>
        <View style={styles.navItem}>
          <Text style={styles.navIconActive}>📋</Text>
          <Text style={styles.navLabelActive}>Bookings</Text>
        </View>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.replace('Messages')}
        >
          <Text style={styles.navIcon}>💬</Text>
          <Text style={styles.navLabel}>Messages</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.replace('Profile')}
        >
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EAF1FC',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#555',
  },

  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 20,
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
  },
  statusTab: {
    alignItems: 'center',
    paddingTop: 8,
  },
  statusTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    paddingHorizontal: 4,
    paddingBottom: 8,
  },
  statusTabTextActive: {
    color: ACCENT,
    fontWeight: '700',
  },
  indicator: {
    height: 3,
    alignSelf: 'stretch',
    borderRadius: 2,
    backgroundColor: 'transparent',
  },
  indicatorActive: {
    backgroundColor: ACCENT,
  },

  container: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 24,
    flexGrow: 1,
  },

  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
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
    marginBottom: 8,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#CBD5E1',
    marginVertical: 14,
  },
  jobTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 13,
    color: '#444',
    marginBottom: 4,
  },
  priceText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
    marginTop: 6,
    marginBottom: 16,
  },
  waitingText: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 6,
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
  },

  emptyState: {
    alignItems: 'center',
    paddingTop: 70,
  },
  emptyIcon: {
    fontSize: 44,
    marginBottom: 14,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
  },

  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: NAVY,
    paddingVertical: 10,
    paddingBottom: 20,
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 20,
    marginBottom: 2,
    opacity: 0.5,
  },
  navIconActive: {
    fontSize: 20,
    marginBottom: 2,
  },
  navLabel: {
    fontSize: 11,
    color: '#7f93bd',
  },
  navLabelActive: {
    fontSize: 11,
    color: '#ffffff',
    fontWeight: '600',
  },
});