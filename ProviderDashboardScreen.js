import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import {
  useJourney,
  selectRequest,
  declineRequest,
  jobTabFor,
} from './journeyStore';
import ModeSwitchButton from './ModeSwitchButton';
import ProviderSetupCard from './ProviderSetupCard';

const NAVY = '#102345';
const ACCENT = '#0754B8';

// Where each job has got to (the job's "stage" in journeyStore.js)
const stageLabels = ['Confirmed', 'On the way', 'Arrived', 'In progress'];

export default function ProviderDashboardScreen({ navigation }) {
  const [available, setAvailable] = useState(true);

  // Everything on this screen comes from journeyStore.js, so it changes as soon as a
  // request arrives, a quotation is accepted or a job moves forward.
  const { requests, requestOrder } = useJourney();
  const all = requestOrder.map((id) => requests[id]);

  const newRequests = all.filter((r) => r.status === 'new');
  const activeJobs = all.filter((r) => {
    const tab = jobTabFor(r);
    return tab === 'Upcoming' || tab === 'Active';
  });
  const completedCount = all.filter((r) => jobTabFor(r) === 'Completed').length;

  const stats = [
    { label: 'New Requests', value: String(newRequests.length) },
    { label: 'Active Jobs', value: String(activeJobs.length) },
    // 24 is sample history for the design; finished jobs are added on top
    { label: 'Completed Jobs', value: String(24 + completedCount) },
    { label: 'Average Rating', value: '4.8 ⭐' },
  ];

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

  const openJob = (job) => {
    selectRequest(job.id);
    navigation.navigate('ProviderJobDetails', { requestId: job.id });
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={styles.greeting}>Good morning, John 👋</Text>
            <Text style={styles.subtitle}>
              Here's what's happening with your services today.
            </Text>
          </View>
          <View style={styles.headerActions}>
            <ModeSwitchButton navigation={navigation} spaced />
            <TouchableOpacity
              style={styles.bellButton}
              onPress={() => navigation.navigate('ProviderNotifications')}
            >
              <Text style={styles.bellIcon}>🔔</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Shown until a new provider has finished setting up */}
        <ProviderSetupCard navigation={navigation} />

        {/* Availability card */}
        <View style={styles.availabilityCard}>
          <Text style={styles.availabilityLabel}>YOUR AVAILABILITY</Text>
          <View style={styles.availabilityRow}>
            <Text style={styles.availabilityStatus}>
              {available ? '🟢 Available for new requests' : '⚪ Not accepting new requests'}
            </Text>
            <Switch
              value={available}
              onValueChange={setAvailable}
              trackColor={{ false: '#B8C4D6', true: '#2ecc71' }}
              thumbColor="#ffffff"
            />
          </View>
          <Text style={styles.availabilityNote}>
            Let customers know when you're ready to accept new jobs.
          </Text>
        </View>

        {/* Overview */}
        <Text style={styles.sectionLabel}>OVERVIEW</Text>
        <View style={styles.statsGrid}>
          {stats.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* New requests */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>New Requests</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ProviderRequests')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {newRequests.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.emptyTitle}>No new requests right now</Text>
            <Text style={styles.emptyText}>
              New customer requests will appear here.
            </Text>
          </View>
        ) : (
          newRequests.map((request) => (
            <View key={request.id} style={styles.card}>
              <Text style={styles.cardTitle}>{request.customer}</Text>
              <Text style={styles.serviceName}>{request.service}</Text>
              <Text style={styles.detailText}>📍 {request.location}</Text>
              <Text style={styles.detailText}>🕑 {request.date}</Text>
              <Text style={styles.detailText}>💰 {request.budget}</Text>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.primaryButton}
                  activeOpacity={0.85}
                  onPress={() => openRequest(request)}
                >
                  <Text style={styles.primaryButtonText}>View Request</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.outlineButton}
                  activeOpacity={0.7}
                  onPress={() => handleDecline(request)}
                >
                  <Text style={styles.outlineButtonText}>Decline</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        {/* Active jobs */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Active Jobs</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ProviderJobs')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {activeJobs.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.emptyTitle}>No active jobs yet</Text>
            <Text style={styles.emptyText}>
              A job appears here once a customer accepts your quotation.
            </Text>
          </View>
        ) : (
          activeJobs.map((job) => (
            <View key={job.id} style={styles.card}>
              <Text style={styles.cardTitle}>{job.customer}</Text>
              <Text style={styles.serviceName}>{job.service}</Text>
              <View style={styles.statusRow}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>{stageLabels[job.stage]}</Text>
              </View>
              <Text style={styles.detailText}>📅 {job.date}</Text>

              <TouchableOpacity
                style={styles.primaryButtonFull}
                activeOpacity={0.85}
                onPress={() => openJob(job)}
              >
                <Text style={styles.primaryButtonText}>View Details</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>

      {/* Provider bottom tab bar — Home is active on this screen */}
      <View style={styles.tabBar}>
        <View style={styles.tabItem}>
          <Text style={styles.tabIconActive}>🏠</Text>
          <Text style={styles.tabLabelActive}>Home</Text>
        </View>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.replace('ProviderRequests')}>
          <Text style={styles.tabIcon}>📥</Text>
          <Text style={styles.tabLabel}>Requests</Text>
        </TouchableOpacity>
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
  container: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 30,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  subtitle: {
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

  availabilityCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },
  availabilityLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 10,
  },
  availabilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  availabilityStatus: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    paddingRight: 10,
  },
  availabilityNote: {
    fontSize: 13,
    color: '#555',
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 10,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: NAVY,
  },

  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
  },
  seeAll: {
    fontSize: 13,
    fontWeight: '600',
    color: ACCENT,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 13,
    color: '#555',
    marginBottom: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  statusDot: {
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
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: NAVY,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 19,
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 14,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 10,
  },
  primaryButtonFull: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 14,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  outlineButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  outlineButtonText: {
    color: '#555',
    fontSize: 14,
    fontWeight: '600',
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