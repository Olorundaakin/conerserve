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

const categories = [
  'Plumbing',
  'Electrical',
  'Cleaning',
  'Technology',
  'Beauty',
  'Photography',
  'Other',
];

const durations = [
  'Under 1 hour',
  '1–2 hours',
  '2–4 hours',
  'Half a day',
  'Full day',
  'Several days',
  'Depends on the job',
];

// Keeps digits only and adds commas, so 10000 becomes 10,000.
const formatPrice = (text) => {
  const digits = text.replace(/[^0-9]/g, '');
  return digits === '' ? '' : parseInt(digits, 10).toLocaleString('en-NG');
};

// A dropdown field: tap to open the list of options, tap an option to choose it.
function Dropdown({ label, placeholder, options, value, onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TouchableOpacity
        style={styles.dropdownField}
        activeOpacity={0.8}
        onPress={() => setOpen((o) => !o)}
      >
        <Text style={value ? styles.dropdownValue : styles.dropdownPlaceholder}>
          {value || placeholder}
        </Text>
        <Text style={styles.dropdownArrow}>{open ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {open && (
        <View style={styles.optionsList}>
          {options.map((opt, index) => (
            <TouchableOpacity
              key={opt}
              style={[styles.option, index > 0 && styles.optionDivider]}
              onPress={() => {
                onChange(opt);
                setOpen(false);
              }}
            >
              <Text style={[styles.optionText, value === opt && styles.optionTextActive]}>
                {opt}
              </Text>
              {value === opt && <Text style={styles.optionCheck}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

export default function AddServiceScreen({ navigation }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('');

  const handleUpload = () => {
    // Placeholder until photo upload (expo-image-picker) is added.
    Alert.alert('Add Service Photos', 'Photo upload will be added later.');
  };

  const handleSave = () => {
    if (name.trim() === '') {
      Alert.alert('Service name needed', 'Please enter the name of your service.');
      return;
    }
    if (category === '') {
      Alert.alert('Category needed', 'Please select a category for this service.');
      return;
    }
    const priceNumber = parseInt(price.replace(/,/g, ''), 10);
    if (!priceNumber) {
      Alert.alert('Starting price needed', 'Please enter the starting price for this service.');
      return;
    }

    // Goes back to My Services, which adds the new service to its list.
    navigation.navigate('ProviderServices', {
      newService: {
        id: Date.now().toString(),
        name: name.trim(),
        category,
        price: priceNumber,
        active: true,
      },
    });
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
          <Text style={styles.pageTitle}>Add a Service</Text>
          <Text style={styles.pageSubtitle}>Tell customers what service you offer.</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Service name */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Service Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Pipe Repairs"
            placeholderTextColor="#7C8BA1"
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Category */}
        <Dropdown
          label="Service Category"
          placeholder="Select a category"
          options={categories}
          value={category}
          onChange={setCategory}
        />

        {/* Description */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Service Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Describe the service you provide..."
            placeholderTextColor="#7C8BA1"
            multiline
            textAlignVertical="top"
            value={description}
            onChangeText={setDescription}
          />
        </View>

        {/* Starting price */}
        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Starting Price (₦)</Text>
          <View style={styles.priceRow}>
            <Text style={styles.currency}>₦</Text>
            <TextInput
              style={styles.priceInput}
              placeholder="e.g. 10,000"
              placeholderTextColor="#7C8BA1"
              keyboardType="numeric"
              value={price}
              onChangeText={(t) => setPrice(formatPrice(t))}
            />
          </View>
          <Text style={styles.helperText}>
            This is the lowest price customers should expect. You can send a final
            quotation after inspecting the job.
          </Text>
        </View>

        {/* Duration */}
        <Dropdown
          label="Estimated Duration"
          placeholder="e.g. 1–2 hours"
          options={durations}
          value={duration}
          onChange={setDuration}
        />

        {/* Photos */}
        <Text style={styles.sectionTitle}>Add Service Photos</Text>
        <TouchableOpacity
          style={styles.uploadBox}
          activeOpacity={0.8}
          onPress={handleUpload}
        >
          <Text style={styles.cameraIcon}>📷</Text>
          <Text style={styles.uploadTitle}>+ Upload Photos</Text>
          <Text style={styles.uploadSub}>
            Upload photos of your previous work (optional).
          </Text>
        </TouchableOpacity>

        {/* Save */}
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.85}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save Service</Text>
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
    fontSize: 14,
    color: MUTED,
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  fieldWrap: {
    marginBottom: 18,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: NAVY,
  },
  textArea: {
    height: 110,
    paddingTop: 14,
  },

  dropdownField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  dropdownPlaceholder: {
    fontSize: 15,
    color: '#7C8BA1',
  },
  dropdownValue: {
    fontSize: 15,
    color: NAVY,
    fontWeight: '600',
  },
  dropdownArrow: {
    fontSize: 12,
    color: ACCENT,
  },
  optionsList: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginTop: 8,
    overflow: 'hidden',
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  optionDivider: {
    borderTopWidth: 1,
    borderTopColor: '#e1e6f0',
  },
  optionText: {
    fontSize: 15,
    color: NAVY,
  },
  optionTextActive: {
    color: ACCENT,
    fontWeight: '700',
  },
  optionCheck: {
    fontSize: 15,
    fontWeight: 'bold',
    color: ACCENT,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  currency: {
    fontSize: 16,
    fontWeight: '600',
    color: NAVY,
    marginRight: 8,
  },
  priceInput: {
    flex: 1,
    fontSize: 15,
    color: NAVY,
    paddingVertical: 14,
  },
  helperText: {
    fontSize: 12,
    color: MUTED,
    lineHeight: 18,
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
    marginBottom: 8,
  },
  uploadBox: {
    backgroundColor: '#DCE7F5',
    borderWidth: 1.5,
    borderColor: '#9FB4D3',
    borderStyle: 'dashed',
    borderRadius: 14,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 28,
  },
  cameraIcon: {
    fontSize: 30,
    marginBottom: 8,
  },
  uploadTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: ACCENT,
    marginBottom: 4,
  },
  uploadSub: {
    fontSize: 12,
    color: MUTED,
    textAlign: 'center',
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