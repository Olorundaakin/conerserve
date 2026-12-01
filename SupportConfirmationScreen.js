import React from 'react';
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
const GREEN = '#1e8e3e';

// One confirmation screen for everything a user sends to CornerServe support.
// It replaces the old "Report Submitted" and "Information Submitted" screens.
//
//   variant 'report'  : a new report was submitted
//   variant 'info'    : extra information was added to an existing report
//   variant 'further' : a request for further review of a resolved report
//
// How to open it (replace the form screen with it so back does not return to the form):
//   navigation.replace('SupportConfirmation', {
//     variant: 'report' | 'info' | 'further',
//     role: 'customer' | 'provider',
//     ticket: 'CS-RPT-00125',        (created by CornerServe, never typed by the user)
//     issue: 'Poor Service Quality',
//     bookingRef: 'CS-2026-00125',   (optional, only for new reports)
//     status: 'Received',            (optional, each variant has a default)
//     submissionType: '...',         (optional, only for info and further)
//     isSafety: true or false,       (optional, only for new reports)
//   })
// Information is always added to the EXISTING ticket. No new ticket is created for
// 'info' or 'further'. No resolution time is promised.
const variants = {
  report: {
    title: 'Report Submitted!',
    subtitle:
      'Your report has been successfully submitted. Our support team will review it and keep you updated.',
    cardLabel: 'YOUR REPORT DETAILS',
    defaultStatus: 'Received',
    steps: [
      { title: 'Report Received', text: 'CornerServe has received your complaint.', state: 'done' },
      { title: 'Under Review', text: 'Our support team investigates the issue.', state: 'todo' },
      { title: 'Resolution', text: "You'll receive an update on the outcome.", state: 'todo' },
    ],
  },
  info: {
    title: 'Information Submitted!',
    subtitle:
      'Your additional information has been successfully added to your existing report. Our support team will review it.',
    cardLabel: 'SUBMISSION SUMMARY',
    defaultStatus: 'Under Review',
    steps: [
      { title: 'Information Received', state: 'done' },
      { title: 'Support Team Review', state: 'current' },
      { title: 'Report Resolution', state: 'todo' },
    ],
  },
  further: {
    title: 'Request Submitted!',
    subtitle:
      'Your request has been added to your existing report. Our support team will take another look at it.',
    cardLabel: 'REQUEST SUMMARY',
    defaultStatus: 'Further Review Requested',
    steps: [
      { title: 'Request Received', state: 'done' },
      { title: 'Support Team Review', state: 'current' },
      { title: 'Report Resolution', state: 'todo' },
    ],
  },
};

const chipStyles = {
  Received: { bg: '#C9DBF3', text: ACCENT },
  'Under Review': { bg: '#fdf3d8', text: '#b8860b' },
  'Further Review Requested': { bg: '#fdf3d8', text: '#b8860b' },
};

const formatDate = (date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function SupportConfirmationScreen({ navigation, route }) {
  const params = route?.params ?? {};
  const variant = variants[params.variant] ? params.variant : 'report';
  const config = variants[variant];
  const role = params.role ?? 'customer';
  const ticket = params.ticket ?? 'CS-RPT-00125';
  const issue = params.issue ?? 'Poor Service Quality';
  const status = params.status ?? config.defaultStatus;
  const chip = chipStyles[status] ?? chipStyles['Under Review'];
  const isNewReport = variant === 'report';

  const goHome = () =>
    navigation.reset({
      index: 0,
      routes: [{ name: role === 'provider' ? 'ProviderDashboard' : 'CustomerHome' }],
    });

  // A new report goes to the list. Extra information and further-review requests go
  // back to Report Details & Updates (Screen 49) for the same ticket.
  const handleViewReport = () =>
    isNewReport
      ? navigation.navigate('MyReports', { role })
      : navigation.navigate('ReportDetails', { ticket, role });

  const handleSecondary = () =>
    isNewReport ? goHome() : navigation.navigate('MyReports', { role });

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Success */}
        <View style={styles.successWrap}>
          <View style={styles.checkCircle}>
            <Text style={styles.checkMark}>✓</Text>
          </View>
          <Text style={styles.title}>{config.title}</Text>
          <Text style={styles.subtitle}>{config.subtitle}</Text>
        </View>

        {/* Details */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>{config.cardLabel}</Text>

          <View style={styles.row}>
            <Text style={styles.key}>Ticket Number</Text>
            <Text style={styles.ticketValue}>{ticket}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.key}>Issue</Text>
            <Text style={styles.value}>{issue}</Text>
          </View>
          {isNewReport && params.bookingRef ? (
            <View style={styles.row}>
              <Text style={styles.key}>Booking Reference</Text>
              <Text style={styles.value}>{params.bookingRef}</Text>
            </View>
          ) : null}
          {!isNewReport && (
            <View style={styles.row}>
              <Text style={styles.key}>Submission Type</Text>
              <Text style={styles.value}>{params.submissionType ?? 'Additional Evidence'}</Text>
            </View>
          )}
          <View style={styles.row}>
            <Text style={styles.key}>Date Submitted</Text>
            <Text style={styles.value}>{formatDate(new Date())}</Text>
          </View>
          <View style={[styles.row, { marginBottom: 0 }]}>
            <Text style={styles.key}>Status</Text>
            <View style={[styles.chip, { backgroundColor: chip.bg }]}>
              <Text style={[styles.chipText, { color: chip.text }]}>{status.toUpperCase()}</Text>
            </View>
          </View>
        </View>

        {isNewReport && params.isSafety && (
          <View style={styles.priorityCard}>
            <Text style={styles.priorityText}>
              Because this is a safety concern, our team will review it first. If you are
              in immediate danger, contact the emergency services.
            </Text>
          </View>
        )}

        {/* What happens next */}
        <Text style={styles.sectionLabel}>WHAT HAPPENS NEXT?</Text>
        <View style={styles.stepsCard}>
          {config.steps.map((step, index) => {
            const done = step.state === 'done';
            const current = step.state === 'current';
            return (
              <View key={step.title} style={styles.stepRow}>
                <View style={styles.stepLeft}>
                  <View
                    style={[
                      styles.stepDot,
                      done && styles.stepDotDone,
                      current && styles.stepDotCurrent,
                    ]}
                  >
                    {done && <Text style={styles.stepDotText}>✓</Text>}
                    {current && <View style={styles.stepInner} />}
                  </View>
                  {index < config.steps.length - 1 && (
                    <View style={[styles.stepLine, done && styles.stepLineDone]} />
                  )}
                </View>
                <View style={{ flex: 1, paddingBottom: index < config.steps.length - 1 ? 14 : 0 }}>
                  <Text
                    style={[
                      styles.stepLabel,
                      done && styles.stepLabelDone,
                      current && styles.stepLabelCurrent,
                    ]}
                  >
                    {step.title}
                  </Text>
                  {step.text && <Text style={styles.stepText}>{step.text}</Text>}
                </View>
              </View>
            );
          })}
        </View>

        {/* Buttons */}
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={handleViewReport}
        >
          <Text style={styles.primaryButtonText}>View My Report</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkButton} onPress={handleSecondary}>
          <Text style={styles.linkButtonText}>
            {isNewReport ? 'Back to Home' : 'Back to My Reports'}
          </Text>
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
    paddingHorizontal: 20,
    paddingTop: 80,
    paddingBottom: 40,
  },

  successWrap: {
    alignItems: 'center',
    marginBottom: 26,
  },
  checkCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#2ecc71',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  checkMark: {
    color: '#ffffff',
    fontSize: 38,
    fontWeight: '700',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: MUTED,
    textAlign: 'center',
    lineHeight: 21,
    paddingHorizontal: 12,
  },

  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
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

  priorityCard: {
    backgroundColor: '#fdf3d8',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  priorityText: {
    fontSize: 13,
    color: '#7a5b00',
    lineHeight: 19,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 10,
  },
  stepsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 28,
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
    flex: 1,
    minHeight: 18,
    backgroundColor: '#B8C4D6',
    marginTop: 2,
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
    color: GREEN,
    fontWeight: '700',
  },
  stepLabelCurrent: {
    color: ACCENT,
    fontWeight: '700',
  },
  stepText: {
    fontSize: 13,
    color: MUTED,
    marginTop: 2,
    lineHeight: 18,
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