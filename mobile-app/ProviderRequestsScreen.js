import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  useJourney,
  selectRequest,
  declineRequest,
  requestTabFor,
  formatNaira,
} from './journeyStore';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const DECLINE_RED = '#DC4545';

const tabs = ['New', 'Quoted', 'Booked', 'Declined'];

const emptyMessages = {
  New: {
    icon: '📭',
    title: 'No New Requests Yet',
    text: 'New customer requests will appear here when someone needs your services.',
  },
  Quoted: {
    icon: '💬',
    title: 'No Quoted Requests',
    text: 'Requests you have sent a quotation for will appear here.',
  },
  Booked: {
    icon: '📅',
    title: 'No Booked Requests',
    text: 'Requests that customers have accepted will appear here.',
  },
  Declined: {
    icon: '🚫',
    title: 'No Declined Requests',
    text: 'Requests you decline will appear here.',
  },
};

export default function ProviderRequestsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('New');

  // The requests live in journeyStore.js, so they stay in sync with the
  // Send Quotation, Jobs and Job Details screens (and the customer's screens).
  const { requests, requestOrder } = useJourney();

  const handleDecline = (request) => {
    Alert.alert(
      'Decline this request?',
      `${request.customer} will be notified that you are unavailable.`,
      [
        { text: 'Keep Request', style: 'cancel' },
        {
          text: 'Decline',
          style: 'destructive',
          onPress: () => declineRequest(request.id),
        },
      ]
    );
  };

  const openRequest = (request) => {
    selectRequest(request.id);
    navigation.navigate('ProviderRequestDetails', { requestId: request.id });
  };

  const openJob = (request) => {
    selectRequest(request.id);
    navigation.navigate('ProviderJobDetails', { requestId: request.id });
  };

  const visible = requestOrder
    .map((id) => requests[id])
    .filter((r) => requestTabFor(r) === activeTab);
  const empty = emptyMessages[activeTab];

  return (
    <View style={styles.screen}>

      {/* Header */}
      <View style={styles.headerRow}>
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text style={styles.pageTitle}>Service Requests</Text>
          <Text style={styles.pageSubtitle}>
            Manage requests from customers looking for your services.
          </Text>
        </View>
        <TouchableOpacity
          style={styles.bellButton}
          onPress={() => navigation.navigate('ProviderNotifications')}
        >
          <Text style={styles.bellIcon}>🔔</Text>
        </TouchableOpacity>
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
        {visible.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>{empty.icon}</Text>
            <Text style={styles.emptyTitle}>{empty.title}</Text>
            <Text style={styles.emptyText}>{empty.text}</Text>
          </View>
        ) : (
          visible.map((request) => (
            <View key={request.id} style={styles.card}>
              <Text style={styles.customerName}>{request.customer}</Text>
              <Text style={styles.serviceName}>{request.service}</Text>

              <Text style={styles.detailText}>📍 {request.location}</Text>
              <Text style={styles.detailText}>📅 {request.date}</Text>
              <Text style={styles.detailText}>💰 Budget: {request.budget}</Text>

              <Text style={styles.receivedText}>Received {request.received}</Text>

              {/* New: the provider still has to answer */}
              {request.status === 'new' && (
                <>
                  <TouchableOpacity
                    style={styles.primaryButton}
                    activeOpacity={0.85}
                    onPress={() => openRequest(request)}
                  >
                    <Text style={styles.primaryButtonText}>View Request</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.declineButton}
                    onPress={() => handleDecline(request)}
                  >
                    <Text style={styles.declineText}>Decline</Text>
                  </TouchableOpacity>
                </>
              )}

              {/* Quoted: waiting for the customer */}
              {request.status === 'quoted' && request.quote && (
                <View style={styles.quotedBox}>
                  <Text style={styles.quotedAmount}>
                    Quotation sent: {formatNaira(request.quote.total)}
                  </Text>
                  <Text style={styles.quotedSub}>
                    Awaiting customer response · valid for {request.quote.validity}
                  </Text>
                </View>
              )}

              {/* Booked: the customer accepted, so it is now a job */}
              {request.status === 'accepted' && (
                <>
                  <Text style={styles.bookedBadge}>
                    ✓ Booked{request.quote ? ` · ${formatNaira(request.quote.total)}` : ''}
                  </Text>
                  <TouchableOpacity
                    style={styles.primaryButton}
                    activeOpacity={0.85}
                    onPress={() => openJob(request)}
                  >
                    <Text style={styles.primaryButtonText}>View Job</Text>
                  </TouchableOpacity>
                </>
              )}

              {/* Declined: by the provider, or the customer declined the quotation */}
              {request.status === 'declined' && (
                <Text style={styles.declinedBadge}>Declined</Text>
              )}
              {request.status === 'quote_declined' && (
                <Text style={styles.declinedBadge}>Customer declined the quotation</Text>
              )}
            </View>
          ))
        )}
      </ScrollView>

      {/* Provider bottom tab bar — Requests is active on this screen */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('ProviderDashboard')}
        >
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={styles.tabLabel}>Home</Text>
        </TouchableOpacity>
        <View style={styles.tabItem}>
          <Text style={styles.tabIconActive}>📥</Text>
          <Text style={styles.tabLabelActive}>Requests</Text>
        </View>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.replace('ProviderJobs')}>
          <Text style={styles.tabIcon}>🛠️</Text>
          <Text style={styles.tabLabel}>Jobs</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.replace('ProviderMessages')}>
          <Text style={styles.tabIcon}>💬</Text>
          <Text style={styles.tabLabel}>Messages</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.replace('ProviderMyProfile')}>
          <Text style={styles.tabIcon}>👤</Text>
          <Text style={styles.tabLabel}>Profile</Text>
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

  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
  bellButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellIcon: {
    fontSize: 20,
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
    paddingHorizontal: 6,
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
  customerName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  serviceName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 10,
  },
  detailText: {
    fontSize: 13,
    color: '#444',
    marginBottom: 4,
  },
  receivedText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 8,
    marginBottom: 14,
  },
  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  declineButton: {
    alignItems: 'center',
    paddingTop: 14,
    paddingBottom: 2,
  },
  declineText: {
    fontSize: 14,
    fontWeight: '600',
    color: DECLINE_RED,
  },
  declinedBadge: {
    fontSize: 13,
    fontWeight: '700',
    color: DECLINE_RED,
  },

  quotedBox: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 12,
  },
  quotedAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: NAVY,
    marginBottom: 3,
  },
  quotedSub: {
    fontSize: 12,
    color: '#64748B',
  },
  bookedBadge: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e8e3e',
    marginBottom: 12,
  },

  emptyState: {
    alignItems: 'center',
    paddingTop: 70,
    paddingHorizontal: 30,
  },
  emptyIcon: {
    fontSize: 44,
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },

  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: NAVY,
    paddingVertical: 10,
    paddingBottom: 20,
  },
  tabItem: {
    alignItems: 'center',
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 2,
    opacity: 0.5,
  },
  tabIconActive: {
    fontSize: 20,
    marginBottom: 2,
  },
  tabLabel: {
    fontSize: 11,
    color: '#7f93bd',
  },
  tabLabelActive: {
    fontSize: 11,
    color: '#ffffff',
    fontWeight: '600',
  },
});