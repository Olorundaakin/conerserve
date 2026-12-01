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

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';

const pricingModels = [
  { key: 'fixed', label: 'Fixed Price', meaning: 'You charge a set amount.' },
  { key: 'starting', label: 'Starting From', meaning: 'Your service begins at a particular price.' },
  { key: 'quote', label: 'Request a Quote', meaning: 'Customers must request a quotation.' },
];

// Sample content for the design, not real CornerServe data.
const initialServices = [
  { id: '1', name: 'Pipe Repairs', price: 10000 },
  { id: '2', name: 'Sink Installation', price: 15000 },
  { id: '3', name: 'Water System Repairs', price: 20000 },
  { id: '4', name: 'Bathroom Installation', price: 25000 },
];

const chargeTypes = [
  { key: 'callOut', label: 'Call-out Fee' },
  { key: 'inspection', label: 'Inspection Fee' },
  { key: 'emergency', label: 'Emergency Service Fee' },
  { key: 'labour', label: 'Additional Labour Charges' },
];

const formatNaira = (n) => '₦' + n.toLocaleString('en-NG');

// Keeps digits only and adds commas, so 10000 becomes 10,000.
const formatAmount = (text) => {
  const digits = text.replace(/[^0-9]/g, '');
  return digits === '' ? '' : parseInt(digits, 10).toLocaleString('en-NG');
};

export default function PricingScreen({ navigation }) {
  const [model, setModel] = useState('starting');
  const [services, setServices] = useState(initialServices);

  // Which service's price is being edited, and the text in its box.
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');

  // Every additional charge is optional: an amount and a description.
  const [charges, setCharges] = useState({
    callOut: { amount: '1,000', description: '' },
    inspection: { amount: '', description: '' },
    emergency: { amount: '', description: '' },
    labour: { amount: '', description: '' },
  });

  const startEdit = (service) => {
    setEditingId(service.id);
    setEditValue(service.price.toLocaleString('en-NG'));
  };

  const savePrice = () => {
    const value = parseInt(editValue.replace(/,/g, ''), 10);
    if (!value) {
      Alert.alert('Price needed', 'Please enter a price greater than zero.');
      return;
    }
    setServices((prev) =>
      prev.map((s) => (s.id === editingId ? { ...s, price: value } : s))
    );
    setEditingId(null);
  };

  const updateCharge = (key, field, value) => {
    setCharges((prev) => ({ ...prev, [key]: { ...prev[key], [field]: value } }));
  };

  const priceLine = (service) => {
    if (model === 'fixed') return 'Fixed price ' + formatNaira(service.price);
    if (model === 'starting') return 'Starting from ' + formatNaira(service.price);
    return 'Customers request a quote';
  };

  const handleSave = () => {
    Alert.alert('Pricing saved', 'Your pricing has been updated.', [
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
        <View style={{ flex: 1 }}>
          <Text style={styles.pageTitle}>Pricing & Charges</Text>
          <Text style={styles.pageSubtitle}>
            Set your prices and help customers understand your charges.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Pricing model */}
        <Text style={styles.sectionTitle}>Pricing Model</Text>
        <View style={styles.modelCard}>
          {pricingModels.map((m) => {
            const active = model === m.key;
            return (
              <TouchableOpacity
                key={m.key}
                style={[styles.modelOption, active && styles.modelOptionActive]}
                activeOpacity={0.8}
                onPress={() => setModel(m.key)}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[styles.modelLabel, active && styles.modelLabelActive]}>
                    {m.label}
                  </Text>
                  <Text style={[styles.modelMeaning, active && styles.modelMeaningActive]}>
                    {m.meaning}
                  </Text>
                </View>
                {active && <Text style={styles.modelCheck}>✓</Text>}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Service pricing */}
        <Text style={styles.sectionTitle}>Your Services</Text>
        <View style={styles.listCard}>
          {services.map((service, index) => {
            const editing = editingId === service.id;
            return (
              <View key={service.id} style={[styles.serviceBlock, index > 0 && styles.divider]}>
                <View style={styles.serviceRow}>
                  <View style={{ flex: 1, paddingRight: 10 }}>
                    <Text style={styles.serviceName}>{service.name}</Text>
                    {!editing && <Text style={styles.servicePrice}>{priceLine(service)}</Text>}
                  </View>
                  {!editing && model !== 'quote' && (
                    <TouchableOpacity onPress={() => startEdit(service)}>
                      <Text style={styles.editLink}>Edit Price</Text>
                    </TouchableOpacity>
                  )}
                </View>

                {editing && (
                  <View style={styles.editRow}>
                    <View style={styles.amountRow}>
                      <Text style={styles.currency}>₦</Text>
                      <TextInput
                        style={styles.amountInput}
                        keyboardType="numeric"
                        value={editValue}
                        onChangeText={(t) => setEditValue(formatAmount(t))}
                        autoFocus
                      />
                    </View>
                    <TouchableOpacity style={styles.saveSmall} onPress={savePrice}>
                      <Text style={styles.saveSmallText}>Save</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setEditingId(null)}>
                      <Text style={styles.cancelLink}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })}
        </View>
        <Text style={styles.helperText}>
          {model === 'quote'
            ? 'Customers will ask for a quotation instead of seeing a price.'
            : 'This is a guide for customers. The amount you finally agree on comes from your quotation once the customer accepts it.'}
        </Text>

        {/* Additional charges */}
        <Text style={styles.sectionTitle}>Additional Charges</Text>
        {chargeTypes.map((c) => (
          <View key={c.key} style={styles.chargeCard}>
            <Text style={styles.chargeLabel}>{c.label}</Text>
            <View style={styles.amountRowFull}>
              <Text style={styles.currency}>₦</Text>
              <TextInput
                style={styles.amountInput}
                placeholder="Optional"
                placeholderTextColor="#7C8BA1"
                keyboardType="numeric"
                value={charges[c.key].amount}
                onChangeText={(t) => updateCharge(c.key, 'amount', formatAmount(t))}
              />
            </View>
            <TextInput
              style={styles.descInput}
              placeholder="Describe this charge (optional)"
              placeholderTextColor="#7C8BA1"
              value={charges[c.key].description}
              onChangeText={(t) => updateCharge(c.key, 'description', t)}
            />
          </View>
        ))}

        {/* Notice */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            Final prices may vary depending on the nature of the job. Any additional
            charges must be agreed upon with the customer before work continues.
          </Text>
        </View>

        {/* Save */}
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.85}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save Pricing</Text>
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
    fontSize: 13,
    color: MUTED,
    lineHeight: 19,
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 12,
  },

  modelCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 10,
    marginBottom: 26,
  },
  modelOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginVertical: 4,
  },
  modelOptionActive: {
    backgroundColor: ACCENT,
  },
  modelLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: NAVY,
    marginBottom: 2,
  },
  modelLabelActive: {
    color: '#ffffff',
  },
  modelMeaning: {
    fontSize: 12,
    color: MUTED,
  },
  modelMeaningActive: {
    color: '#DCE7F5',
  },
  modelCheck: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginLeft: 10,
  },

  listCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 10,
  },
  serviceBlock: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: '#B8C7DD',
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 2,
  },
  servicePrice: {
    fontSize: 13,
    color: MUTED,
  },
  editLink: {
    fontSize: 14,
    fontWeight: '700',
    color: ACCENT,
  },
  editRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  amountRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginRight: 10,
  },
  currency: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
    marginRight: 6,
  },
  amountInput: {
    flex: 1,
    fontSize: 15,
    color: NAVY,
    paddingVertical: 10,
  },
  saveSmall: {
    backgroundColor: NAVY,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 10,
  },
  saveSmallText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
  cancelLink: {
    fontSize: 13,
    fontWeight: '600',
    color: MUTED,
  },
  helperText: {
    fontSize: 12,
    color: MUTED,
    lineHeight: 18,
    marginBottom: 26,
  },

  chargeCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  chargeLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: NAVY,
    marginBottom: 10,
  },
  amountRowFull: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  descInput: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 13,
    color: NAVY,
  },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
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

  saveButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});