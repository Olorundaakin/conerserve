import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useLocation, setLocation } from './customerPrefs';

const NAVY = '#102345';
const ACCENT = '#0754B8';

// The states CornerServe supports (the same list as sign up) and some cities in each
const citiesByState = {
  'Ondo State': ['Akure', 'Ondo Town', 'Owo', 'Ikare'],
  'Osun State': ['Osogbo', 'Ile-Ife', 'Ilesa'],
  'Lagos State': ['Ikeja', 'Lekki', 'Surulere', 'Yaba'],
  'Oyo State': ['Ibadan', 'Ogbomosho'],
  'Ogun State': ['Abeokuta', 'Sagamu', 'Ijebu-Ode'],
  'Ekiti State': ['Ado-Ekiti', 'Ikere'],
};
const states = Object.keys(citiesByState);

export default function ChooseLocationScreen({ navigation }) {
  const current = useLocation();
  const [state, setState] = useState(current.state);
  const [city, setCity] = useState(current.city);

  const chooseState = (s) => {
    setState(s);
    // Pick the first city of the new state so a state is never left without a city
    if (!citiesByState[s].includes(city)) setCity(citiesByState[s][0]);
  };

  const handleSave = () => {
    setLocation(city, state);
    navigation.goBack();
  };

  const handleUseLocation = () => {
    // Placeholder until location permission (expo-location) is added.
    Alert.alert('Use Current Location', 'Location detection will be added later.');
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Choose Location</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageSubtitle}>
          We show you providers who work near this place.
        </Text>

        <TouchableOpacity style={styles.locationButton} onPress={handleUseLocation}>
          <Text style={styles.locationButtonText}>📍 Use my current location</Text>
        </TouchableOpacity>

        <Text style={styles.sectionLabel}>STATE</Text>
        <View style={styles.chipRow}>
          {states.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.chip, state === s && styles.chipActive]}
              onPress={() => chooseState(s)}
            >
              <Text style={[styles.chipText, state === s && styles.chipTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionLabel}>CITY</Text>
        <View style={styles.chipRow}>
          {citiesByState[state].map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.chip, city === c && styles.chipActive]}
              onPress={() => setCity(c)}
            >
              <Text style={[styles.chipText, city === c && styles.chipTextActive]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            CornerServe is starting in Akure. In other places, you will see providers as
            soon as we arrive.
          </Text>
        </View>

        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.85} onPress={handleSave}>
          <Text style={styles.primaryButtonText}>Save Location</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#EAF1FC' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 12,
  },
  backArrow: { fontSize: 22, color: '#1a1a1a' },
  headerTitle: { fontSize: 17, fontWeight: 'bold', color: NAVY },
  container: { paddingHorizontal: 20, paddingBottom: 40 },
  pageSubtitle: { fontSize: 14, color: '#555', marginBottom: 18 },

  locationButton: {
    borderWidth: 1.5,
    borderColor: ACCENT,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 24,
  },
  locationButtonText: { fontSize: 14, fontWeight: '600', color: ACCENT },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 10,
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 14 },
  chip: {
    backgroundColor: '#DCE7F5',
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 16,
    marginRight: 10,
    marginBottom: 10,
  },
  chipActive: { backgroundColor: ACCENT },
  chipText: { fontSize: 13, fontWeight: '600', color: NAVY },
  chipTextActive: { color: '#ffffff' },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
    marginBottom: 24,
  },
  noticeIcon: { fontSize: 16, marginRight: 10 },
  noticeText: { flex: 1, fontSize: 13, color: '#444', lineHeight: 19 },

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
});