import React, { useState } from 'react';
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

// Sample content for the design, not real CornerServe data.
// Only the CornerServe support team can mark a report as resolved. A report is never
// closed automatically just because the provider replied.
const sampleReports = {
  'CS-RPT-00125': {
    ticket: 'CS-RPT-00125',
    issue: 'Poor Service Quality',
    booking: 'Kitchen Sink Repair',
    party: 'John Plumbing Services',
    submitted: '17 November 2026',
    summary:
      'After reviewing your complaint and the evidence provided, our support team has contacted the service provider and addressed the reported issue.',
    resolvedOn: '19 November 2026 · 2:20 PM',
  },
  'CS-RPT-00120': {
    ticket: 'CS-RPT-00120',
    issue: 'Payment Problem',
    booking: 'Bathroom Pipe Repair',
    party: 'John Plumbing Services',
    submitted: '14 November 2026',
    summary:
      'After reviewing your payment records, our support team has corrected the duplicate charge on your booking.',
    resolvedOn: '16 November 2026 · 11:05 AM',
  },
};

const timeline = [
  'Report Submitted',
  'Investigation Started',
  'Evidence Reviewed',
  'Resolution Provided',
];

// How to open this screen (Report Details does this for resolved reports):
//   navigation.navigate('ReportResolution', { ticket: 'CS-RPT-00125', role })
export default function ReportResolutionScreen({ navigation, route }) {
  const params = route?.params ?? {};
  const role = params.role ?? 'customer';
  const report = sampleReports[params.ticket] ?? sampleReports['CS-RPT-00125'];

  // 'yes', 'no' or '' (not answered yet)
  const [satisfied, setSatisfied] = useState('');

  // This adds to the same ticket. It never creates a new complaint.
  const handleFurther = () =>
    navigation.navigate('FurtherAssistance', {
      ticket: report.ticket,
      issue: report.issue,
      booking: report.booking,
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

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.pageTitle}>Report Resolution</Text>
          <Text style={styles.pageSubtitle}>Here's the outcome of your support request.</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Status */}
        <View style={styles.statusCard}>
          <View style={styles.checkCircle}>
            <Text style={styles.checkMark}>✓</Text>
          </View>
          <Text style={styles.statusTitle}>Report Reviewed</Text>
          <View style={styles.chip}>
            <Text style={styles.chipText}>RESOLVED</Text>
          </View>
          <Text style={styles.statusText}>
            Our support team has completed the review of your complaint.
          </Text>
        </View>

        {/* Ticket details */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>TICKET DETAILS</Text>
          <View style={styles.row}>
            <Text style={styles.key}>Ticket Number</Text>
            <Text style={styles.ticketValue}>{report.ticket}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.key}>Issue</Text>
            <Text style={styles.value}>{report.issue}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.key}>Booking</Text>
            <Text style={styles.value}>{report.booking}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.key}>{role === 'provider' ? 'Customer' : 'Provider'}</Text>
            <Text style={styles.value}>{report.party}</Text>
          </View>
          <View style={[styles.row, { marginBottom: 0 }]}>
            <Text style={styles.key}>Date Submitted</Text>
            <Text style={styles.value}>{report.submitted}</Text>
          </View>
        </View>

        {/* Resolution summary */}
        <Text style={styles.sectionLabel}>RESOLUTION SUMMARY</Text>
        <View style={styles.whiteCard}>
          <Text style={styles.summaryText}>{report.summary}</Text>
          <Text style={styles.resolvedBy}>
            Resolved by CornerServe Support · {report.resolvedOn}
          </Text>
        </View>

        {/* Timeline */}
        <Text style={styles.sectionLabel}>RESOLUTION TIMELINE</Text>
        <View style={styles.whiteCard}>
          {timeline.map((label, index) => (
            <View key={label} style={styles.stepRow}>
              <View style={styles.stepLeft}>
                <View style={styles.stepDot}>
                  <Text style={styles.stepDotText}>✓</Text>
                </View>
                {index < timeline.length - 1 && <View style={styles.stepLine} />}
              </View>
              <Text style={styles.stepLabel}>{label}</Text>
            </View>
          ))}
          <TouchableOpacity
            onPress={() => navigation.navigate('ReportDetails', { ticket: report.ticket, role })}
          >
            <Text style={styles.historyLink}>View full investigation history →</Text>
          </TouchableOpacity>
        </View>

        {/* Satisfaction */}
        <Text style={styles.sectionLabel}>WAS THIS RESOLUTION HELPFUL?</Text>
        <Text style={styles.question}>Are you satisfied with this resolution?</Text>

        <TouchableOpacity
          style={[styles.choice, satisfied === 'yes' && styles.choiceActive]}
          activeOpacity={0.8}
          onPress={() => setSatisfied('yes')}
        >
          <Text style={styles.choiceEmoji}>😊</Text>
          <Text style={[styles.choiceText, satisfied === 'yes' && styles.choiceTextActive]}>
            Yes, I'm satisfied
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.choice, satisfied === 'no' && styles.choiceActive]}
          activeOpacity={0.8}
          onPress={() => setSatisfied('no')}
        >
          <Text style={styles.choiceEmoji}>😕</Text>
          <Text style={[styles.choiceText, satisfied === 'no' && styles.choiceTextActive]}>
            No, I still need help
          </Text>
        </TouchableOpacity>

        {satisfied === 'yes' && (
          <Text style={styles.thanks}>Thank you for letting us know.</Text>
        )}

        {satisfied === 'no' && (
          <View style={styles.furtherCard}>
            <Text style={styles.furtherText}>
              We're sorry this didn't fully solve the problem. You can ask our team to
              look at it again.
            </Text>
            <TouchableOpacity
              style={styles.furtherButton}
              activeOpacity={0.85}
              onPress={handleFurther}
            >
              <Text style={styles.furtherButtonText}>Request Further Assistance</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Buttons */}
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('MyReports', { role })}
        >
          <Text style={styles.primaryButtonText}>Back to My Reports</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkButton} onPress={handleContact}>
          <Text style={styles.linkButtonText}>Contact Support</Text>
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
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  statusCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    marginBottom: 20,
  },
  checkCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2ecc71',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  checkMark: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '700',
  },
  statusTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 8,
  },
  chip: {
    backgroundColor: '#e6f4ea',
    borderRadius: 14,
    paddingVertical: 5,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
    color: GREEN,
  },
  statusText: {
    fontSize: 14,
    color: '#444',
    textAlign: 'center',
    lineHeight: 21,
  },

  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  key: {
    fontSize: 13,
    color: MUTED,
  },
  ticketValue: {
    fontSize: 14,
    fontWeight: '700',
    color: ACCENT,
  },
  value: {
    fontSize: 14,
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
  summaryText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
    marginBottom: 10,
  },
  resolvedBy: {
    fontSize: 12,
    color: MUTED,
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
    backgroundColor: '#2ecc71',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  stepLine: {
    width: 2,
    height: 26,
    backgroundColor: '#2ecc71',
  },
  stepLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
    marginTop: 2,
  },
  historyLink: {
    fontSize: 13,
    fontWeight: '700',
    color: ACCENT,
    marginTop: 14,
  },

  question: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
    marginBottom: 12,
  },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  choiceActive: {
    backgroundColor: '#ffffff',
    borderColor: ACCENT,
  },
  choiceEmoji: {
    fontSize: 22,
    marginRight: 12,
  },
  choiceText: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
  },
  choiceTextActive: {
    color: ACCENT,
  },
  thanks: {
    fontSize: 14,
    fontWeight: '600',
    color: GREEN,
    marginTop: 4,
    marginBottom: 4,
  },
  furtherCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    padding: 16,
    marginTop: 4,
  },
  furtherText: {
    fontSize: 13,
    color: '#444',
    lineHeight: 19,
    marginBottom: 12,
  },
  furtherButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  furtherButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  linkButton: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  linkButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: ACCENT,
  },
});