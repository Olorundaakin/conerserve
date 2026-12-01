import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import openWebPage from './openWebPage';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const DECLINE_RED = '#DC4545';

const toggles = [
  {
    key: 'location',
    title: 'Allow Location Access',
    sub: 'Find providers near you. Only used when you allow it.',
    on: true,
  },
  {
    key: 'recommendations',
    title: 'Personalised Recommendations',
    sub: 'Suggest services and providers you may like.',
    on: true,
  },
  {
    key: 'usage',
    title: 'Share Usage Data',
    sub: 'Help us improve CornerServe by sharing how you use the app.',
    on: false,
  },
];

const initialValues = {};
toggles.forEach((t) => {
  initialValues[t.key] = t.on;
});

export default function CustomerPrivacyScreen({ navigation }) {
  const [values, setValues] = useState(initialValues);

  const handleSave = () => {
    // Placeholder until accounts and the backend exist.
    Alert.alert('Privacy settings saved', 'Your privacy settings have been updated.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const handleDownload = () => {
    Alert.alert(
      'Download My Data',
      'We will prepare a copy of your information and send it to your verified email. This will be added with the account system.'
    );
  };

  const handlePolicy = () => {
    // Opens the Privacy Policy page of the CornerServe website (set in siteConfig.js)
    openWebPage('privacy');
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Settings</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageSubtitle}>Control how your information is used.</Text>

        {/* What providers see */}
        <Text style={styles.sectionLabel}>WHAT PROVIDERS CAN SEE</Text>
        <View style={styles.card}>
          <Text style={styles.seeRow}>✓  Your name and general area</Text>
          <Text style={styles.seeRow}>✓  Your exact address, only after you confirm a booking</Text>
          <Text style={styles.seeRow}>✗  Your phone number and email stay private</Text>
        </View>

        {/* Toggles */}
        <Text style={styles.sectionLabel}>LOCATION & PERSONALISATION</Text>
        <View style={styles.card}>
          {toggles.map((t, i) => (
            <View
              key={t.key}
              style={[styles.row, i < toggles.length - 1 && styles.rowDivider]}
            >
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.rowTitle}>{t.title}</Text>
                <Text style={styles.rowSub}>{t.sub}</Text>
              </View>
              <Switch
                value={values[t.key]}
                onValueChange={(v) => setValues((prev) => ({ ...prev, [t.key]: v }))}
                trackColor={{ false: '#B8C4D6', true: ACCENT }}
                thumbColor="#ffffff"
              />
            </View>
          ))}
        </View>

        {/* Data & account */}
        <Text style={styles.sectionLabel}>DATA & ACCOUNT</Text>
        <TouchableOpacity style={styles.linkRow} activeOpacity={0.7} onPress={handleDownload}>
          <Text style={styles.linkLabel}>Download My Data</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkRow} activeOpacity={0.7} onPress={handlePolicy}>
          <Text style={styles.linkLabel}>Privacy Policy</Text>
          <Text style={styles.menuArrow}>↗</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.linkRow}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('DeleteAccount')}
        >
          <Text style={[styles.linkLabel, { color: DECLINE_RED }]}>
            Request Account Data Deletion
          </Text>
          <Text style={[styles.menuArrow, { color: DECLINE_RED }]}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.85} onPress={handleSave}>
          <Text style={styles.primaryButtonText}>Save Privacy Settings</Text>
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
  pageSubtitle: { fontSize: 14, color: '#555', marginBottom: 20 },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 6,
    marginBottom: 24,
  },
  seeRow: { fontSize: 14, color: '#444', lineHeight: 20, paddingVertical: 8 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: '#CBD5E1' },
  rowTitle: { fontSize: 15, fontWeight: '700', color: NAVY, marginBottom: 2 },
  rowSub: { fontSize: 12, color: '#58677D', lineHeight: 17 },

  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  linkLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: NAVY },
  menuArrow: { fontSize: 22, color: ACCENT },

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 18,
  },
  primaryButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
});