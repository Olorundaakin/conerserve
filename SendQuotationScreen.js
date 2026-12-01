import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useJourney, sendQuotation } from './journeyStore';

const NAVY = '#102345';
const ACCENT = '#0754B8';

const validityOptions = ['24 hours', '48 hours', '72 hours'];

// Keeps digits only, so "10,000" and "₦10000" both become 10000.
const toNumber = (text) => {
  const digits = text.replace(/[^0-9]/g, '');
  return digits === '' ? 0 : parseInt(digits, 10);
};

const formatNaira = (n) => '₦' + n.toLocaleString('en-NG');

function AmountField({ label, value, onChange }) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputRow}>
        <Text style={styles.currency}>₦</Text>
        <TextInput
          style={styles.amountInput}
          placeholder="0.00"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
          value={value}
          onChangeText={(t) => {
            const n = toNumber(t);
            onChange(t.replace(/[^0-9]/g, '') === '' ? '' : n.toLocaleString('en-NG'));
          }}
        />
      </View>
    </View>
  );
}

export default function SendQuotationScreen({ navigation, route }) {
  // Which request is this quotation for? Use the id passed in, or the one the
  // provider last opened.
  const { requests, selectedRequestId } = useJourney();
  const requestId = route?.params?.requestId ?? selectedRequestId;
  const request = requests[requestId];

  const [labour, setLabour] = useState('');
  const [callOut, setCallOut] = useState('');
  const [materials, setMaterials] = useState('');
  const [other, setOther] = useState('');
  const [details, setDetails] = useState('');
  const [validity, setValidity] = useState('24 hours');

  const total =
    toNumber(labour) + toNumber(callOut) + toNumber(materials) + toNumber(other);

  const handleSend = () => {
    if (total === 0) {
      Alert.alert('Add your price', 'Please enter at least one amount before sending.');
      return;
    }

    const quote = {
      labour: toNumber(labour),
      callOut: toNumber(callOut),
      materials: toNumber(materials),
      other: toNumber(other),
      total,
      validity,
      details,
    };

    // Save it: the request moves to "Quoted" here, and the customer's
    // Bookings screen shows "Quote Received" with this amount.
    sendQuotation(requestId, quote);

    navigation.replace('QuotationSent', quote);
  };

  const handleDraft = () => {
    Alert.alert('Draft saved', 'You can finish this quotation later.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Send Quotation</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageSubtitle}>
          Provide your estimated cost for this service.
        </Text>

        {/* Request summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.customerName}>{request.customer}</Text>
          <Text style={styles.serviceName}>{request.service}</Text>
          <Text style={styles.detailText}>📍 {request.location}</Text>
          <Text style={styles.detailText}>📅 Preferred date: {request.date}</Text>
        </View>

        {/* Quotation breakdown */}
        <Text style={styles.sectionLabel}>YOUR QUOTATION</Text>
        <AmountField label="Labour Cost" value={labour} onChange={setLabour} />
        <AmountField label="Call-out Fee" value={callOut} onChange={setCallOut} />
        <AmountField label="Materials Cost" value={materials} onChange={setMaterials} />
        <AmountField label="Other Charges" value={other} onChange={setOther} />

        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total Quotation</Text>
          <Text style={styles.totalAmount}>{formatNaira(total)}</Text>
        </View>

        {/* Details */}
        <Text style={styles.sectionLabel}>QUOTATION DETAILS</Text>
        <TextInput
          style={styles.detailsInput}
          placeholder="Explain what is included in your quotation. Mention any important details the customer should know."
          placeholderTextColor="#94A3B8"
          multiline
          textAlignVertical="top"
          value={details}
          onChangeText={setDetails}
        />

        {/* Validity */}
        <Text style={styles.sectionLabel}>QUOTATION VALID UNTIL</Text>
        <View style={styles.validityRow}>
          {validityOptions.map((opt) => {
            const active = validity === opt;
            return (
              <TouchableOpacity
                key={opt}
                style={[styles.validityChip, active && styles.validityChipActive]}
                onPress={() => setValidity(opt)}
              >
                <Text style={[styles.validityText, active && styles.validityTextActive]}>
                  {opt}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Notice */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            Any additional costs outside this quotation must be discussed with and
            approved by the customer before proceeding.
          </Text>
        </View>

        {/* Buttons */}
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={handleSend}
        >
          <Text style={styles.primaryButtonText}>Send Quotation</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.draftButton} onPress={handleDraft}>
          <Text style={styles.draftText}>Save as Draft</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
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
    paddingBottom: 12,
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
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 18,
  },

  summaryCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
  },
  customerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 2,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 13,
    color: '#444',
    marginBottom: 3,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 12,
  },
  fieldWrap: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
    marginBottom: 6,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e1e6f0',
    borderRadius: 12,
    paddingHorizontal: 14,
  },
  currency: {
    fontSize: 16,
    fontWeight: '600',
    color: NAVY,
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 16,
    color: '#1a1a1a',
    paddingVertical: 13,
  },

  totalCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 26,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#555',
  },
  totalAmount: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
  },

  detailsInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e1e6f0',
    borderRadius: 12,
    padding: 14,
    height: 120,
    fontSize: 14,
    color: '#1a1a1a',
    marginBottom: 26,
  },

  validityRow: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  validityChip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 16,
    marginRight: 10,
  },
  validityChipActive: {
    backgroundColor: ACCENT,
    borderColor: ACCENT,
  },
  validityText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
  },
  validityTextActive: {
    color: '#ffffff',
  },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
  },
  noticeIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  noticeText: {
    flex: 1,
    fontSize: 13,
    color: '#444',
    lineHeight: 19,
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
  draftButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  draftText: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
  },
});