import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';

const tabs = ['All', 'Received', 'Under Review', 'Resolved'];

const statusStyles = {
  Received: { bg: '#DCE7F5', text: ACCENT },
  'Under Review': { bg: '#fdf3d8', text: '#b8860b' },
  'Further Review Requested': { bg: '#fdf3d8', text: '#b8860b' },
  Resolved: { bg: '#e6f4ea', text: '#1e8e3e' },
};

const emptyMessages = {
  All: {
    title: 'No Reports Yet',
    text: 'Your submitted complaints and support requests will appear here.',
  },
  Received: { title: 'No Received Reports', text: 'Reports we have just received will appear here.' },
  'Under Review': { title: 'No Reports Under Review', text: 'Reports our team is looking into will appear here.' },
  Resolved: { title: 'No Resolved Reports', text: 'Reports that have been resolved will stay here.' },
};

// Sample content for the design, not real CornerServe data.
// Every report has its own unique ticket number, and resolved reports stay in the list.
const reports = [
  {
    id: '1',
    ticket: 'CS-RPT-00125',
    issue: 'Poor Service Quality',
    booking: 'Kitchen Sink Repair',
    submitted: '17 November 2026',
    status: 'Under Review',
  },
  {
    id: '2',
    ticket: 'CS-RPT-00120',
    issue: 'Payment Problem',
    booking: 'Bathroom Pipe Repair',
    submitted: '14 November 2026',
    status: 'Resolved',
  },
  {
    id: '3',
    ticket: 'CS-RPT-00115',
    issue: "Provider Didn't Show Up",
    booking: 'House Cleaning',
    submitted: '10 November 2026',
    status: 'Received',
  },
];

// How to open this screen:
//   navigation.navigate('MyReports', { role: 'customer' or 'provider' })
export default function MyReportsScreen({ navigation, route }) {
  const role = route?.params?.role ?? 'customer';
  const [activeTab, setActiveTab] = useState('All');

  // A report waiting for a further review is still being looked at, so it shows under "Under Review".
  const visible = reports.filter(
    (r) =>
      activeTab === 'All' ||
      r.status === activeTab ||
      (activeTab === 'Under Review' && r.status === 'Further Review Requested')
  );
  const empty = emptyMessages[activeTab];

  const handleDetails = (report) =>
    navigation.navigate('ReportDetails', { ticket: report.ticket, role });

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.pageTitle}>My Reports</Text>
          <Text style={styles.pageSubtitle}>Track your complaints and support requests.</Text>
        </View>
      </View>

      {/* Status tabs */}
      <View style={styles.tabsRow}>
        {tabs.map((tab) => {
          const active = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={styles.tab}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[styles.tabText, active && styles.tabTextActive]}
                numberOfLines={1}
              >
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
            <Text style={styles.emptyIcon}>🛡️</Text>
            <Text style={styles.emptyTitle}>{empty.title}</Text>
            <Text style={styles.emptyText}>{empty.text}</Text>
          </View>
        ) : (
          <>
            {visible.map((report) => {
              const chip = statusStyles[report.status] ?? statusStyles['Under Review'];
              return (
                <View key={report.id} style={styles.card}>
                  <View style={styles.cardTop}>
                    <Text style={styles.ticket}>{report.ticket}</Text>
                    <View style={[styles.chip, { backgroundColor: chip.bg }]}>
                      <Text style={[styles.chipText, { color: chip.text }]}>
                        {report.status.toUpperCase()}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.issue}>{report.issue}</Text>
                  <Text style={styles.detailText}>Booking: {report.booking}</Text>
                  <Text style={styles.detailText}>Submitted: {report.submitted}</Text>

                  <TouchableOpacity
                    style={styles.detailsButton}
                    activeOpacity={0.8}
                    onPress={() => handleDetails(report)}
                  >
                    <Text style={styles.detailsButtonText}>View Details</Text>
                  </TouchableOpacity>
                </View>
              );
            })}

            <Text style={styles.helperText}>
              Once our team starts looking into a report, it can no longer be edited.
              You can still add more information from the report's details page.
            </Text>
          </>
        )}
      </ScrollView>

      {/* Report a new problem */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('ReportProblem', { role })}
        >
          <Text style={styles.primaryButtonText}>Report a New Problem</Text>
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

  tabsRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 8,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    paddingBottom: 8,
  },
  tabTextActive: {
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
    paddingBottom: 20,
    flexGrow: 1,
  },

  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  ticket: {
    fontSize: 14,
    fontWeight: '700',
    color: ACCENT,
  },
  chip: {
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  issue: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 8,
  },
  detailText: {
    fontSize: 13,
    color: MUTED,
    marginBottom: 3,
  },
  detailsButton: {
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  detailsButtonText: {
    color: NAVY,
    fontSize: 15,
    fontWeight: '600',
  },
  helperText: {
    fontSize: 12,
    color: MUTED,
    lineHeight: 18,
    marginTop: 2,
  },

  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 30,
  },
  emptyIcon: {
    fontSize: 54,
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
    color: MUTED,
    textAlign: 'center',
    lineHeight: 20,
  },

  bottomBar: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 30,
    backgroundColor: '#EAF1FC',
    borderTopWidth: 1,
    borderTopColor: '#D3E0F3',
  },
  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});