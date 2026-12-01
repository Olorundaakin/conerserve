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

const areas = [
  'Alagbaka',
  'Ijapo',
  'FUTA Area',
  'Oke Aro',
  'Isikan',
  'Oba-Ile',
  'Araromi',
  'Other Areas',
];

const travelOptions = ['Within 5 km', 'Within 10 km', 'Within 20 km', '30 km or more'];

export default function ServiceAreasScreen({ navigation }) {
  const [state, setState] = useState('Ondo State');
  const [city, setCity] = useState('Akure');
  const [neighbourhood, setNeighbourhood] = useState('');
  // Sample starting selection for the design.
  const [selectedAreas, setSelectedAreas] = useState(['Alagbaka', 'FUTA Area']);
  const [otherAreas, setOtherAreas] = useState('');
  const [travel, setTravel] = useState('Within 10 km');

  // Providers can pick as many neighbourhoods as they serve.
  const toggleArea = (area) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  const handleUseLocation = () => {
    // Placeholder until real location access (expo-location) is added.
    Alert.alert('Use Current Location', 'Location detection will be added later.');
  };

  const handleSave = () => {
    if (selectedAreas.length === 0) {
      Alert.alert(
        'Choose at least one area',
        'Select the neighbourhoods where you offer your services.'
      );
      return;
    }
    if (travel === '') {
      Alert.alert('Travel distance needed', 'Please choose how far you are willing to travel.');
      return;
    }
    Alert.alert('Service areas saved', 'Customers in these areas can now find you.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const otherSelected = selectedAreas.includes('Other Areas');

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
          <Text style={styles.pageTitle}>Service Areas</Text>
          <Text style={styles.pageSubtitle}>
            Choose the locations where you serve customers.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Business location */}
        <Text style={styles.sectionTitle}>Your Business Location</Text>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>State</Text>
          <TextInput
            style={styles.input}
            value={state}
            onChangeText={setState}
            placeholder="Enter your state"
            placeholderTextColor="#7C8BA1"
          />
        </View>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>City</Text>
          <TextInput
            style={styles.input}
            value={city}
            onChangeText={setCity}
            placeholder="Enter your city"
            placeholderTextColor="#7C8BA1"
          />
        </View>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Area / Neighbourhood</Text>
          <TextInput
            style={styles.input}
            value={neighbourhood}
            onChangeText={setNeighbourhood}
            placeholder="Enter your area"
            placeholderTextColor="#7C8BA1"
          />
        </View>

        <TouchableOpacity
          style={styles.locationButton}
          activeOpacity={0.8}
          onPress={handleUseLocation}
        >
          <Text style={styles.locationButtonText}>📍 Use Current Location</Text>
        </TouchableOpacity>

        {/* Service coverage */}
        <Text style={styles.sectionTitle}>Where do you offer your services?</Text>
        <Text style={styles.sectionHint}>
          Select every neighbourhood you serve. {selectedAreas.length} selected.
        </Text>

        <View style={styles.chipGrid}>
          {areas.map((area) => {
            const active = selectedAreas.includes(area);
            return (
              <TouchableOpacity
                key={area}
                style={[styles.chip, active && styles.chipActive]}
                activeOpacity={0.8}
                onPress={() => toggleArea(area)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {active ? '✓ ' : ''}
                  {area}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {otherSelected && (
          <TextInput
            style={[styles.input, { marginBottom: 24 }]}
            value={otherAreas}
            onChangeText={setOtherAreas}
            placeholder="Type the other areas you serve"
            placeholderTextColor="#7C8BA1"
          />
        )}

        {/* Travel preference */}
        <Text style={styles.sectionTitle}>How far are you willing to travel?</Text>
        <View style={styles.chipGrid}>
          {travelOptions.map((opt) => {
            const active = travel === opt;
            return (
              <TouchableOpacity
                key={opt}
                style={[styles.chip, active && styles.chipActive]}
                activeOpacity={0.8}
                onPress={() => setTravel(opt)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {opt}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Save */}
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.85}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save Service Areas</Text>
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

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 12,
  },
  sectionHint: {
    fontSize: 13,
    color: MUTED,
    marginTop: -6,
    marginBottom: 12,
  },

  fieldWrap: {
    marginBottom: 14,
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

  locationButton: {
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 28,
  },
  locationButtonText: {
    color: NAVY,
    fontSize: 15,
    fontWeight: '600',
  },

  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  chip: {
    width: '48.5%',
    backgroundColor: '#DCE7F5',
    borderRadius: 24,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 10,
  },
  chipActive: {
    backgroundColor: ACCENT,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
  },
  chipTextActive: {
    color: '#ffffff',
  },

  saveButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 14,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});