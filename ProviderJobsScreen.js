import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useJourney, selectRequest, jobTabFor, formatNaira } from './journeyStore';

const NAVY = '#102345';
const ACCENT = '#0754B8';

const tabs = ['Upcoming', 'Active', 'Completed', 'Cancelled'];

const emptyMessages = {
  Upcoming: {
    icon: '📅',
    title: 'No Upcoming Jobs',
    text: 'Your confirmed customer bookings will appear here.',
    showButton: true,
  },
  Active: {
    icon: '🛠️',
    title: 'No Active Jobs',
    text: 'Jobs you have started will appear here.',
  },
  Completed: {
    icon: '✅',
    title: 'No Completed Jobs',
    text: 'Jobs you have finished will appear here.',
  },
  Cancelled: {
    icon: '🚫',
    title: 'No Cancelled Jobs',
    text: 'Cancelled bookings will appear here.',
  },
};

// The label on each job card, by how far the job has got (the job's "stage").
const stageLabels = [
  'Confirmed',
  'Provider on the way',
  'Provider arrived',
  'Service in progress',
  'Completed',
];

export default function ProviderJobsScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('Upcoming');

  // A job only exists once the customer has accepted the quotation (status
  // 'accepted' in journeyStore.js). Which tab it sits in depends on its stage.
  const { requests, requestOrder } = useJourney();

  const jobs = requestOrder
    .map((id) => requests[id])
    .filter((r) => jobTabFor(r) === activeTab);
  const empty = emptyMessages[activeTab];

  const openJob = (job) => {
    selectRequest(job.id);
    navigation.navigate('ProviderJobDetails', { requestId: job.id });
  };

  return (
    <View style={styles.screen}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.pageTitle}>My Jobs</Text>
        <Text style={styles.pageSubtitle}>
          Keep track of your bookings and ongoing services.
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
        {jobs.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>{empty.icon}</Text>
            <Text style={styles.emptyTitle}>{empty.title}</Text>
            <Text style={styles.emptyText}>{empty.text}</Text>
            {empty.showButton && (
              <TouchableOpacity
                style={styles.emptyButton}
                activeOpacity={0.85}
                onPress={() => navigation.replace('ProviderRequests')}
              >
                <Text style={styles.emptyButtonText}>Explore Requests</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          jobs.map((job) => (
            <View key={job.id} style={styles.card}>
              <Text style={styles.customerName}>{job.customer}</Text>
              <Text style={styles.serviceName}>{job.service}</Text>

              <Text style={styles.detailText}>📍 {job.location}</Text>
              <Text style={styles.detailText}>📅 {job.date}</Text>
              <Text style={styles.detailText}>
                💰 Agreed amount: {job.quote ? formatNaira(job.quote.total) : '—'}
              </Text>

              <View style={styles.statusRow}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>{stageLabels[job.stage]}</Text>
              </View>

              <TouchableOpacity
                style={styles.primaryButton}
                activeOpacity={0.85}
                onPress={() => openJob(job)}
              >
                <Text style={styles.primaryButtonText}>View Details</Text>
              </TouchableOpacity>

              {job.conversationId && (
                <TouchableOpacity
                  style={styles.secondaryButton}
                  activeOpacity={0.7}
                  onPress={() =>
                    navigation.navigate('ProviderChat', {
                      conversationId: job.conversationId,
                    })
                  }
                >
                  <Text style={styles.secondaryButtonText}>Message Customer</Text>
                </TouchableOpacity>
              )}
            </View>
          ))
        )}
      </ScrollView>

      {/* Provider bottom tab bar — Jobs is active on this screen */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('ProviderDashboard')}
        >
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={styles.tabLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('ProviderRequests')}
        >
          <Text style={styles.tabIcon}>📥</Text>
          <Text style={styles.tabLabel}>Requests</Text>
        </TouchableOpacity>
        <View style={styles.tabItem}>
          <Text style={styles.tabIconActive}>🛠️</Text>
          <Text style={styles.tabLabelActive}>Jobs</Text>
        </View>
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
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 14,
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
  secondaryButton: {
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  secondaryButtonText: {
    color: NAVY,
    fontSize: 15,
    fontWeight: '600',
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
  emptyButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 13,
    paddingHorizontal: 28,
    marginTop: 22,
  },
  emptyButtonText: {
    color: '#ffffff',
    fontSize: 15,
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