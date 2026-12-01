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

const NAVY = '#102345';
const ACCENT = '#0754B8';

// Each row: key, title, short description, and whether it can be turned off.
// Booking, payment and security alerts are essential, so they cannot be turned off.
const pushSettings = [
  { key: 'quotes', title: 'Quotes Received', sub: 'When a provider sends you a quotation', on: true },
  { key: 'bookings', title: 'Booking Confirmations', sub: 'When your booking is confirmed or changed', on: true },
  { key: 'progress', title: 'Provider Updates', sub: 'On the way, arrived and job completed', on: true },
  { key: 'messages', title: 'Messages', sub: 'New messages from providers', on: true },
  { key: 'payments', title: 'Payment Updates', sub: 'Receipts and payment confirmations', on: true },
  { key: 'reviews', title: 'Review Reminders', sub: 'A reminder to rate a finished job', on: true },
  { key: 'promoPush', title: 'Offers & Promotions', sub: 'Deals and news from CornerServe', on: false },
];

const emailSettings = [
  { key: 'emailBookings', title: 'Booking Updates', sub: 'Confirmations and changes to your bookings', on: true },
  { key: 'emailPayments', title: 'Payment Receipts', sub: 'A receipt after every payment', on: true },
  { key: 'security', title: 'Account & Security Alerts', sub: 'Always on to keep your account safe', on: true, locked: true },
  { key: 'promoEmail', title: 'Promotional Emails', sub: 'Offers, tips and product news', on: false },
];

const initialValues = {};
[...pushSettings, ...emailSettings].forEach((s) => {
  initialValues[s.key] = s.on;
});

function SettingRow({ item, value, onChange, last }) {
  return (
    <View style={[styles.row, !last && styles.rowDivider]}>
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Text style={styles.rowTitle}>{item.title}</Text>
        <Text style={styles.rowSub}>{item.sub}</Text>
      </View>
      <Switch
        value={value}
        disabled={!!item.locked}
        onValueChange={onChange}
        trackColor={{ false: '#B8C4D6', true: ACCENT }}
        thumbColor="#ffffff"
      />
    </View>
  );
}

export default function CustomerNotificationsScreen({ navigation }) {
  const [values, setValues] = useState(initialValues);
  const [sound, setSound] = useState(true);

  const setValue = (key, v) => setValues((prev) => ({ ...prev, [key]: v }));

  const handleSave = () => {
    // Placeholder until accounts and the backend exist.
    Alert.alert('Preferences saved', 'Your notification preferences have been updated.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageSubtitle}>Choose what CornerServe tells you about.</Text>

        {/* Push notifications */}
        <Text style={styles.sectionLabel}>PUSH NOTIFICATIONS</Text>
        <View style={styles.card}>
          {pushSettings.map((item, i) => (
            <SettingRow
              key={item.key}
              item={item}
              value={values[item.key]}
              onChange={(v) => setValue(item.key, v)}
              last={i === pushSettings.length - 1}
            />
          ))}
        </View>

        {/* Email notifications */}
        <Text style={styles.sectionLabel}>EMAIL NOTIFICATIONS</Text>
        <View style={styles.card}>
          {emailSettings.map((item, i) => (
            <SettingRow
              key={item.key}
              item={item}
              value={values[item.key]}
              onChange={(v) => setValue(item.key, v)}
              last={i === emailSettings.length - 1}
            />
          ))}
        </View>

        {/* Sound */}
        <Text style={styles.sectionLabel}>SOUND</Text>
        <View style={styles.card}>
          <SettingRow
            item={{ title: 'Notification Sound', sub: 'Play a sound for new notifications' }}
            value={sound}
            onChange={setSound}
            last
          />
        </View>

        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            Turning off offers and promotions never stops important booking, payment
            and security alerts.
          </Text>
        </View>

        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.85} onPress={handleSave}>
          <Text style={styles.primaryButtonText}>Save Preferences</Text>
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
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: '#CBD5E1' },
  rowTitle: { fontSize: 15, fontWeight: '700', color: NAVY, marginBottom: 2 },
  rowSub: { fontSize: 12, color: '#58677D', lineHeight: 17 },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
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