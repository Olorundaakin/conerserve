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
import { useJourney, sendRequest, canSendRequest, formatNaira } from './journeyStore';
import { useAccountMode, isOwnListing } from './accountMode';

const NAVY = '#102345';
const ACCENT = '#0754B8';

// John's active services (from his My Services list) and the areas he covers
const serviceOptions = ['Pipe Repairs', 'Sink Installation', 'Water System Repairs', 'Other Plumbing Job'];
const areaOptions = ['Alagbaka', 'Ijapo', 'FUTA Area', 'Oke Aro', 'Isikan', 'Oba-Ile', 'Araromi'];
const dayOptions = ['Today', 'Tomorrow', 'In 2 days', 'Next week'];
const timeOptions = ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM'];

// Sample saved address, the same one as on My Addresses
const savedHome = { area: 'Alagbaka', address: '12 Oba Adesida Road' };

const toNumber = (text) => {
  const digits = text.replace(/[^0-9]/g, '');
  return digits === '' ? 0 : parseInt(digits, 10);
};

export default function RequestServiceScreen({ navigation, route }) {
  // Opened from a provider's profile. Only John Plumbing Services is connected to the
  // provider side of the demo; requests to other providers just show the confirmation.
  const providerId = route?.params?.providerId;
  const providerName = route?.params?.name ?? 'John Plumbing Services';
  const isJohn = !providerId || providerId === 'john' || /john/i.test(providerName);

  const { requests } = useJourney();
  const account = useAccountMode();
  // You cannot request your own service
  const ownListing = isOwnListing(account, providerId ?? (isJohn ? 'john' : undefined));
  const openRequest = isJohn && !canSendRequest(requests.sarah);

  const [service, setService] = useState('');
  const [description, setDescription] = useState('');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [day, setDay] = useState('');
  const [time, setTime] = useState('');
  const [budget, setBudget] = useState('');

  const useSavedAddress = () => {
    setArea(savedHome.area);
    setAddress(savedHome.address);
  };

  const handleUseLocation = () => {
    // Placeholder until location permission (expo-location) is added.
    Alert.alert('Use Current Location', 'Location detection will be added later.');
  };

  const handleAddPhotos = () => {
    // Placeholder until photo upload (expo-image-picker) is added.
    Alert.alert('Add Photos', 'Photo upload will be added later.');
  };

  const handleSendRequest = () => {
    if (ownListing) {
      Alert.alert('This is your own service', "You can't request your own service as a customer.");
      return;
    }
    if (openRequest) {
      Alert.alert(
        'You already have an open request',
        'You have a request with John Plumbing Services in progress. You can follow it in My Bookings.',
        [
          { text: 'OK', style: 'cancel' },
          { text: 'View Bookings', onPress: () => navigation.navigate('Bookings') },
        ]
      );
      return;
    }
    if (!service) {
      Alert.alert('Choose a service', 'Please choose the service you need.');
      return;
    }
    if (description.trim().length < 10) {
      Alert.alert('Tell us more', 'Please describe the problem in a sentence or two.');
      return;
    }
    if (!area || address.trim() === '') {
      Alert.alert('Add your location', 'Please choose your area and enter your address.');
      return;
    }
    if (!day || !time) {
      Alert.alert('Choose a day and time', 'Please tell us when you need the service.');
      return;
    }

    if (isJohn) {
      sendRequest({
        service,
        description: description.trim(),
        location: `${area}, Akure, Ondo State`,
        address: `${address.trim()}, ${area}, Akure, Ondo State`,
        date: `${day}, ${time}`,
        budget: toNumber(budget) > 0 ? formatNaira(toNumber(budget)) : 'Not specified',
      });
    }

    Alert.alert(
      'Request Sent',
      `${providerName} will review your request and respond shortly.`,
      [{ text: 'OK', onPress: () => navigation.navigate(isJohn ? 'Bookings' : 'CustomerHome') }]
    );
  };

  const renderChips = (options, value, onSelect) => (
    <View style={styles.chipRow}>
      {options.map((opt) => {
        const active = value === opt;
        return (
          <TouchableOpacity
            key={opt}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => onSelect(opt)}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{opt}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Request Service</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        {/* Provider summary */}
        <View style={styles.providerCard}>
          <Text style={styles.providerName}>{providerName}</Text>
          {isJohn && (
            <>
              <Text style={styles.providerCategory}>🔧 Plumbing</Text>
              <Text style={styles.providerRating}>⭐ 4.8 · 24 reviews</Text>
            </>
          )}
        </View>

        {ownListing && (
          <View style={styles.noticeCard}>
            <Text style={styles.noticeIcon}>ℹ️</Text>
            <Text style={styles.noticeText}>
              This is your own listing, so you can't request it as a customer.
            </Text>
          </View>
        )}

        {openRequest && (
          <View style={styles.noticeCard}>
            <Text style={styles.noticeIcon}>ℹ️</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.noticeText}>
                You already have an open request with this provider.
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Bookings')}>
                <Text style={styles.noticeLink}>View in My Bookings →</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Service */}
        <Text style={styles.label}>Which service do you need?</Text>
        {renderChips(serviceOptions, service, setService)}

        {/* Description */}
        <Text style={styles.label}>What do you need help with?</Text>
        <TextInput
          style={styles.textArea}
          placeholder="e.g. My kitchen sink is leaking and needs to be repaired."
          placeholderTextColor="#94A3B8"
          multiline
          textAlignVertical="top"
          value={description}
          onChangeText={setDescription}
        />

        {/* Photos */}
        <Text style={styles.label}>Add Photos (Optional)</Text>
        <TouchableOpacity style={styles.uploadBox} onPress={handleAddPhotos}>
          <Text style={styles.uploadText}>＋ Add photos</Text>
        </TouchableOpacity>
        <Text style={styles.helperText}>
          Photos can help the provider understand the job.
        </Text>

        {/* Location */}
        <Text style={styles.label}>Service Location</Text>
        <View style={styles.locationRow}>
          <TouchableOpacity style={styles.locationButton} onPress={handleUseLocation}>
            <Text style={styles.locationButtonText}>📍 Current location</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.locationButton} onPress={useSavedAddress}>
            <Text style={styles.locationButtonText}>🏠 Saved address</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.fieldSubLabel}>Area</Text>
        {renderChips(areaOptions, area, setArea)}
        <Text style={styles.fieldSubLabel}>Street address</Text>
        <TextInput
          style={styles.input}
          placeholder="House number and street"
          placeholderTextColor="#94A3B8"
          value={address}
          onChangeText={setAddress}
        />
        <Text style={styles.helperText}>
          The provider only sees your area until your booking is confirmed.
        </Text>

        {/* Date & Time */}
        <Text style={styles.label}>When do you need the service?</Text>
        <Text style={styles.fieldSubLabel}>📅 Day</Text>
        {renderChips(dayOptions, day, setDay)}
        <Text style={styles.fieldSubLabel}>🕐 Time</Text>
        {renderChips(timeOptions, time, setTime)}

        {/* Budget */}
        <Text style={[styles.label, { marginTop: 6 }]}>Your Budget (Optional)</Text>
        <View style={styles.amountRow}>
          <Text style={styles.currency}>₦</Text>
          <TextInput
            style={styles.amountInput}
            placeholder="Enter amount"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            value={budget}
            onChangeText={(t) => {
              const n = toNumber(t);
              setBudget(n === 0 ? '' : n.toLocaleString('en-NG'));
            }}
          />
        </View>
        <Text style={styles.helperText}>
          Final price may vary based on the job and provider's quotation.
        </Text>

        {/* Send button */}
        <TouchableOpacity
          style={styles.sendButton}
          activeOpacity={0.85}
          onPress={handleSendRequest}
        >
          <Text style={styles.sendButtonText}>Send Request</Text>
        </TouchableOpacity>
        <Text style={styles.footerNote}>
          The provider can review your request before confirming.
        </Text>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#EAF1FC' },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
  },
  backArrow: { fontSize: 22, color: '#1a1a1a' },
  topBarTitle: { fontSize: 17, fontWeight: 'bold', color: NAVY },
  container: { paddingHorizontal: 20, paddingBottom: 40 },

  providerCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 22,
  },
  providerName: { fontSize: 17, fontWeight: 'bold', color: NAVY, marginBottom: 4 },
  providerCategory: { fontSize: 13, color: '#444', marginBottom: 4 },
  providerRating: { fontSize: 13, color: '#444' },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 22,
  },
  noticeIcon: { fontSize: 16, marginRight: 10 },
  noticeText: { fontSize: 13, color: '#444', lineHeight: 19 },
  noticeLink: { fontSize: 13, fontWeight: '600', color: ACCENT, marginTop: 6 },

  label: { fontSize: 15, fontWeight: '700', color: NAVY, marginBottom: 10 },
  fieldSubLabel: { fontSize: 13, fontWeight: '600', color: '#58677D', marginBottom: 8 },

  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 14 },
  chip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 16,
    marginRight: 10,
    marginBottom: 10,
  },
  chipActive: { backgroundColor: ACCENT, borderColor: ACCENT },
  chipText: { fontSize: 13, fontWeight: '600', color: '#555' },
  chipTextActive: { color: '#ffffff' },

  textArea: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e1e6f0',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: '#1a1a1a',
    height: 120,
    marginBottom: 22,
  },
  uploadBox: {
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 8,
  },
  uploadText: { fontSize: 14, fontWeight: '600', color: ACCENT },
  helperText: { fontSize: 12, color: '#64748B', marginBottom: 22, lineHeight: 18 },

  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e1e6f0',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#1a1a1a',
    marginBottom: 8,
  },
  locationRow: { flexDirection: 'row', marginBottom: 16 },
  locationButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: ACCENT,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 10,
  },
  locationButtonText: { fontSize: 13, fontWeight: '600', color: ACCENT },

  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e1e6f0',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  currency: { fontSize: 16, fontWeight: '600', color: NAVY, marginRight: 8 },
  amountInput: { flex: 1, fontSize: 16, color: '#1a1a1a', paddingVertical: 13 },

  sendButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
  },
  sendButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  footerNote: { fontSize: 12, color: '#64748B', textAlign: 'center' },
});