import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

const NAVY = '#102345';

const formatNaira = (n) => '₦' + Number(n).toLocaleString('en-NG');

// Row in the summary card. Hidden when the amount is 0.
function CostRow({ label, amount }) {
  if (!amount) return null;
  return (
    <View style={styles.costRow}>
      <Text style={styles.costLabel}>{label}</Text>
      <Text style={styles.costValue}>{formatNaira(amount)}</Text>
    </View>
  );
}

export default function QuotationSentScreen({ navigation, route }) {
  // Values come from the Send Quotation screen. The defaults are the sample
  // content from the design, used when this screen is opened on its own.
  const params = route?.params ?? {};
  const labour = params.labour ?? 10000;
  const callOut = params.callOut ?? 1000;
  const materials = params.materials ?? 1500;
  const other = params.other ?? 0;
  const validity = params.validity ?? '48 hours';
  const total = params.total ?? labour + callOut + materials + other;

  const goToRequests = () =>
    navigation.reset({
      index: 1,
      routes: [{ name: 'ProviderDashboard' }, { name: 'ProviderRequests' }],
    });

  const goToDashboard = () =>
    navigation.reset({ index: 0, routes: [{ name: 'ProviderDashboard' }] });

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Success section */}
        <View style={styles.successWrap}>
          <View style={styles.checkCircle}>
            <Text style={styles.checkMark}>✓</Text>
          </View>
          <Text style={styles.title}>Quotation Sent Successfully!</Text>
          <Text style={styles.subtitle}>
            Your quotation has been sent to Sarah Johnson. You'll be notified
            when the customer responds.
          </Text>
        </View>

        {/* Summary card */}
        <View style={styles.summaryCard}>
          <Text style={styles.cardLabel}>QUOTATION SUMMARY</Text>
          <Text style={styles.customerName}>Sarah Johnson</Text>
          <Text style={styles.detailText}>Service: Kitchen Sink Repair</Text>
          <Text style={styles.detailText}>📍 Akure, Ondo State</Text>

          <View style={styles.divider} />

          <CostRow label="Labour" amount={labour} />
          <CostRow label="Call-out fee" amount={callOut} />
          <CostRow label="Materials" amount={materials} />
          <CostRow label="Other charges" amount={other} />

          <View style={styles.divider} />

          <View style={styles.costRow}>
            <Text style={styles.totalLabel}>Total Quotation</Text>
            <Text style={styles.totalValue}>{formatNaira(total)}</Text>
          </View>
        </View>

        {/* Status card */}
        <View style={styles.statusCard}>
          <View style={styles.statusTitleRow}>
            <View style={styles.amberDot} />
            <Text style={styles.statusTitle}>Awaiting Customer Response</Text>
          </View>
          <Text style={styles.statusText}>
            Your quotation is waiting for the customer to review and respond.
          </Text>
          <Text style={styles.validityText}>Quotation validity: {validity}</Text>
        </View>

        {/* Buttons */}
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={goToRequests}
        >
          <Text style={styles.primaryButtonText}>View All Requests</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={goToDashboard}>
          <Text style={styles.secondaryText}>Back to Dashboard</Text>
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
    padding: 20,
    paddingTop: 80,
    paddingBottom: 40,
  },

  successWrap: {
    alignItems: 'center',
    marginBottom: 28,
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
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 10,
    paddingHorizontal: 12,
  },

  summaryCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 12,
  },
  customerName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 6,
  },
  detailText: {
    fontSize: 13,
    color: '#444',
    marginBottom: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#B8C7DD',
    marginVertical: 14,
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  costLabel: {
    fontSize: 14,
    color: '#444',
  },
  costValue: {
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: NAVY,
  },

  statusCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 28,
  },
  statusTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  amberDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#e0a100',
    marginRight: 8,
  },
  statusTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#b8860b',
  },
  statusText: {
    fontSize: 13,
    color: '#555',
    lineHeight: 19,
    marginBottom: 8,
  },
  validityText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 14,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  secondaryText: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
  },
});