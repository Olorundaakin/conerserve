import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Linking,
} from 'react-native';
import { WEBSITE, PATHS, websiteIsSet } from './siteConfig';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';
const GREEN = '#1e8e3e';

const statusStyles = {
  Received: { bg: '#C9DBF3', text: ACCENT },
  'Under Review': { bg: '#fdf3d8', text: '#b8860b' },
  'Further Review Requested': { bg: '#fdf3d8', text: '#b8860b' },
  Resolved: { bg: '#e6f4ea', text: GREEN },
};

// Sample content for the design, not real CornerServe data.
// In the real app each report, its complaint, evidence and updates come from the
// support system. Every update has a date and a time.
const sampleReports = {
  'CS-RPT-00125': {
    ticket: 'CS-RPT-00125',
    issue: 'Poor Service Quality',
    booking: 'Kitchen Sink Repair',
    party: 'John Plumbing Services',
    submitted: '17 November 2026',
    status: 'Under Review',
    complaint:
      "I wasn't satisfied with the quality of the repair. The sink started leaking again shortly after the service was completed.",
    evidence: 2,
    updates: [
      {
        id: 'u1',
        text: "Hello, we've received your complaint and are currently reviewing the details. We'll notify you when there's an update.",
        when: '17 November 2026 · 10:42 AM',
      },
    ],
  },
  'CS-RPT-00120': {
    ticket: 'CS-RPT-00120',
    issue: 'Payment Problem',
    booking: 'Bathroom Pipe Repair',
    party: 'John Plumbing Services',
    submitted: '14 November 2026',
    status: 'Resolved',
    complaint:
      'I was charged twice for the same job. The second payment was taken a few minutes after the first.',
    evidence: 1,
    updates: [
      {
        id: 'u1',
        text: "Hello, we've received your complaint and are checking your payment records.",
        when: '14 November 2026 · 3:15 PM',
      },
      {
        id: 'u2',
        text: 'We reviewed your payment and the duplicate charge has been corrected. Please contact us if you have any questions.',
        when: '16 November 2026 · 11:05 AM',
      },
    ],
  },
  'CS-RPT-00115': {
    ticket: 'CS-RPT-00115',
    issue: "Provider Didn't Show Up",
    booking: 'House Cleaning',
    party: 'Sarah Cleaning Services',
    submitted: '10 November 2026',
    status: 'Received',
    complaint:
      'The provider did not arrive at the agreed time and did not reply to my messages.',
    evidence: 0,
    updates: [],
  },
};

const stageLabels = [
  'Report Received',
  'Assigned to Support Team',
  'Under Review',
  'Resolution Pending',
];

// How many steps are finished for each status.
const stepsDone = { Received: 1, 'Under Review': 2, 'Further Review Requested': 2, Resolved: 4 };

// How to open this screen (My Reports does this):
//   navigation.navigate('ReportDetails', { ticket: 'CS-RPT-00125', role: 'customer' })
export default function ReportDetailsScreen({ navigation, route }) {
  const params = route?.params ?? {};
  const role = params.role ?? 'customer';
  const report = sampleReports[params.ticket] ?? sampleReports['CS-RPT-00125'];

  const done = stepsDone[report.status] ?? 2;
  const resolved = report.status === 'Resolved';
  const chip = statusStyles[report.status] ?? statusStyles['Under Review'];

  // Extra information is added to this same ticket, never as a new complaint.
  const handleAddInfo = () =>
    navigation.navigate('AddReportInfo', {
      ticket: report.ticket,
      issue: report.issue,
      status: report.status,
      role,
    });

  const handleContact = () => {
    if (!websiteIsSet()) {
      Alert.alert('Contact Support', 'The website link has not been set up yet.');
      return;
    }
    Linking.openURL(WEBSITE + PATHS.help).catch(() =>
      Alert.alert('Contact Support', 'Sorry, this page could not be opened.')
    );
  };

  const handleMenu = () => {
    Alert.alert(report.ticket, null, [
      ...(resolved ? [] : [{ text: 'Add More Information', onPress: handleAddInfo }]),
      { text: 'Contact Support', onPress: handleContact },
      { text: 'Close', style: 'cancel' },
    ]);
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Report Details</Text>
        <TouchableOpacity onPress={handleMenu}>
          <Text style={styles.moreIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryTop}>
            <Text style={styles.ticket}>{report.ticket}</Text>
            <View style={[styles.chip, { backgroundColor: chip.bg }]}>
              <Text style={[styles.chipText, { color: chip.text }]}>
                {report.status.toUpperCase()}
              </Text>
            </View>
          </View>

          <Text style={styles.issue}>{report.issue}</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryKey}>Booking</Text>
            <Text style={styles.summaryValue}>{report.booking}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryKey}>{role === 'provider' ? 'Customer' : 'Provider'}</Text>
            <Text style={styles.summaryValue}>{report.party}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryKey}>Submitted</Text>
            <Text style={styles.summaryValue}>{report.submitted}</Text>
          </View>
        </View>

        {/* Complaint */}
        <Text style={styles.sectionLabel}>YOUR COMPLAINT</Text>
        <View style={styles.whiteCard}>
          <Text style={styles.complaintText}>{report.complaint}</Text>
        </View>

        {/* Evidence */}
        <Text style={styles.sectionLabel}>ATTACHED EVIDENCE</Text>
        {report.evidence === 0 ? (
          <Text style={styles.emptyNote}>No photos or screenshots were attached.</Text>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.gallery}
          >
            {Array.from({ length: report.evidence }).map((_, i) => (
              <View key={i} style={styles.photoBox}>
                <Text style={styles.photoIcon}>🖼️</Text>
                <Text style={styles.photoText}>Photo {i + 1}</Text>
              </View>
            ))}
          </ScrollView>
        )}

        {/* Progress */}
        <Text style={styles.sectionLabel}>INVESTIGATION PROGRESS</Text>
        <View style={styles.whiteCard}>
          {stageLabels.map((label, index) => {
            const isDone = index < done;
            const isCurrent = !resolved && index === done;
            const text = resolved && index === 3 ? 'Resolved' : label;
            return (
              <View key={label} style={styles.stepRow}>
                <View style={styles.stepLeft}>
                  <View
                    style={[
                      styles.stepDot,
                      isDone && styles.stepDotDone,
                      isCurrent && styles.stepDotCurrent,
                    ]}
                  >
                    <Text style={styles.stepDotText}>{isDone ? '✓' : ''}</Text>
                    {isCurrent && <View style={styles.stepInner} />}
                  </View>
                  {index < stageLabels.length - 1 && (
                    <View style={[styles.stepLine, isDone && styles.stepLineDone]} />
                  )}
                </View>
                <Text
                  style={[
                    styles.stepLabel,
                    isDone && styles.stepLabelDone,
                    isCurrent && styles.stepLabelCurrent,
                  ]}
                >
                  {text}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Support updates */}
        <Text style={styles.sectionLabel}>SUPPORT TEAM UPDATES</Text>
        {report.updates.length === 0 ? (
          <Text style={styles.emptyNote}>
            No updates yet. We will post updates here as soon as our team has looked at
            your report.
          </Text>
        ) : (
          report.updates.map((u) => (
            <View key={u.id} style={styles.updateCard}>
              <Text style={styles.updateFrom}>CornerServe Support</Text>
              <Text style={styles.updateText}>{u.text}</Text>
              <Text style={styles.updateDate}>{u.when}</Text>
            </View>
          ))
        )}

        {/* Add more information */}
        {resolved ? (
          <>
            <View style={styles.resolvedNote}>
              <Text style={styles.resolvedNoteText}>
                This report has been resolved. If something is still wrong, contact support
                and quote {report.ticket}.
              </Text>
            </View>
            <TouchableOpacity
              style={styles.outlineButton}
              activeOpacity={0.8}
              onPress={() =>
                navigation.navigate('ReportResolution', { ticket: report.ticket, role })
              }
            >
              <Text style={styles.outlineButtonText}>View Resolution</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.outlineButton}
            activeOpacity={0.8}
            onPress={handleAddInfo}
          >
            <Text style={styles.outlineButtonText}>Add More Information</Text>
          </TouchableOpacity>
        )}

        {/* Contact support */}
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={handleContact}
        >
          <Text style={styles.primaryButtonText}>Contact Support</Text>
        </TouchableOpacity>

        <Text style={styles.privacyNote}>
          🔒 Only you and the CornerServe support team can see this report.
        </Text>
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
    fontSize: 22,
    color: '#1a1a1a',
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  summaryCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },
  summaryTop: {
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
    fontSize: 19,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  summaryKey: {
    fontSize: 13,
    color: MUTED,
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '700',
    color: NAVY,
    flexShrink: 1,
    textAlign: 'right',
    marginLeft: 12,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 10,
  },
  whiteCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
  },
  complaintText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
  emptyNote: {
    fontSize: 13,
    color: MUTED,
    lineHeight: 19,
    marginBottom: 24,
  },

  gallery: {
    marginBottom: 24,
    flexGrow: 0,
  },
  photoBox: {
    width: 130,
    height: 110,
    backgroundColor: '#CBD5E1',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  photoIcon: {
    fontSize: 26,
    marginBottom: 4,
  },
  photoText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },

  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepLeft: {
    alignItems: 'center',
    width: 28,
    marginRight: 12,
  },
  stepDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#B8C4D6',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotDone: {
    backgroundColor: '#2ecc71',
    borderColor: '#2ecc71',
  },
  stepDotCurrent: {
    borderColor: ACCENT,
  },
  stepInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: ACCENT,
  },
  stepDotText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  stepLine: {
    width: 2,
    height: 26,
    backgroundColor: '#B8C4D6',
  },
  stepLineDone: {
    backgroundColor: '#2ecc71',
  },
  stepLabel: {
    fontSize: 15,
    color: '#7C8BA1',
    marginTop: 2,
  },
  stepLabelDone: {
    color: NAVY,
    fontWeight: '600',
  },
  stepLabelCurrent: {
    color: ACCENT,
    fontWeight: '700',
  },

  updateCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  updateFrom: {
    fontSize: 13,
    fontWeight: '700',
    color: ACCENT,
    marginBottom: 6,
  },
  updateText: {
    fontSize: 14,
    color: NAVY,
    lineHeight: 21,
    marginBottom: 8,
  },
  updateDate: {
    fontSize: 12,
    color: MUTED,
  },

  outlineButton: {
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 14,
  },
  outlineButtonText: {
    color: NAVY,
    fontSize: 15,
    fontWeight: '600',
  },
  resolvedNote: {
    backgroundColor: '#e6f4ea',
    borderRadius: 12,
    padding: 14,
    marginTop: 12,
    marginBottom: 14,
  },
  resolvedNoteText: {
    fontSize: 13,
    color: '#1d5c33',
    lineHeight: 19,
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
  privacyNote: {
    fontSize: 12,
    color: MUTED,
    textAlign: 'center',
    marginTop: 16,
  },
});