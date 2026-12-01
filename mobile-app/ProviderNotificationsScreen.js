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
const MUTED = '#58677D';

// Alerts about the provider's real work. Promotions are kept separate below.
const pushActivity = [
  { key: 'newRequests', label: 'New Service Requests' },
  { key: 'quotationAccepted', label: 'Customer Accepts Quotation' },
  { key: 'bookingConfirmations', label: 'Booking Confirmations' },
  { key: 'bookingCancellations', label: 'Booking Cancellations' },
  { key: 'messages', label: 'Customer Messages' },
  { key: 'payments', label: 'Payment Updates' },
  { key: 'reviews', label: 'Reviews & Ratings' },
];

const emailActivity = [
  { key: 'emailBooking', label: 'Booking Updates' },
  { key: 'emailPayments', label: 'Payment Updates' },
  // Security alerts are always on, so a provider cannot miss them.
  { key: 'emailSecurity', label: 'Account & Security Alerts', locked: true },
];

const initialSettings = {
  newRequests: true,
  quotationAccepted: true,
  bookingConfirmations: true,
  bookingCancellations: true,
  messages: true,
  payments: true,
  reviews: true,
  pushPromo: false,
  emailBooking: true,
  emailPayments: true,
  emailSecurity: true,
  emailPromo: false,
  sound: true,
};

function ToggleRow({ label, value, onChange, locked, first }) {
  return (
    <View style={[styles.row, !first && styles.rowDivider]}>
      <View style={{ flex: 1, paddingRight: 10 }}>
        <Text style={styles.rowLabel}>{label}</Text>
        {locked && <Text style={styles.lockedText}>Always on for your security</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        disabled={locked}
        trackColor={{ false: '#B8C4D6', true: ACCENT }}
        thumbColor="#ffffff"
      />
    </View>
  );
}

export default function ProviderNotificationsScreen({ navigation }) {
  const [settings, setSettings] = useState(initialSettings);

  const set = (key) => (value) =>
    setSettings((prev) => ({ ...prev, [key]: value }));

  const handleSave = () => {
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
        <View style={{ flex: 1 }}>
          <Text style={styles.pageTitle}>Notifications</Text>
          <Text style={styles.pageSubtitle}>
            Stay updated on your services and business activities.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Push notifications */}
        <Text style={styles.sectionTitle}>Push Notifications</Text>
        <View style={styles.card}>
          {pushActivity.map((item, index) => (
            <ToggleRow
              key={item.key}
              label={item.label}
              value={settings[item.key]}
              onChange={set(item.key)}
              first={index === 0}
            />
          ))}

          <View style={styles.promoHeader}>
            <Text style={styles.promoHeaderText}>PROMOTIONS</Text>
          </View>
          <ToggleRow
            label="Promotional Updates"
            value={settings.pushPromo}
            onChange={set('pushPromo')}
            first
          />
        </View>

        {/* Email notifications */}
        <Text style={styles.sectionTitle}>Email Notifications</Text>
        <View style={styles.card}>
          {emailActivity.map((item, index) => (
            <ToggleRow
              key={item.key}
              label={item.label}
              value={settings[item.key]}
              onChange={set(item.key)}
              locked={item.locked}
              first={index === 0}
            />
          ))}

          <View style={styles.promoHeader}>
            <Text style={styles.promoHeaderText}>PROMOTIONS</Text>
          </View>
          <ToggleRow
            label="Promotional Emails"
            value={settings.emailPromo}
            onChange={set('emailPromo')}
            first
          />
        </View>

        {/* Sound */}
        <Text style={styles.sectionTitle}>Notification Sound</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={styles.rowLabel}>Notification Sound</Text>
              <Text style={styles.supportText}>
                Play a sound when new notifications arrive.
              </Text>
            </View>
            <Switch
              value={settings.sound}
              onValueChange={set('sound')}
              trackColor={{ false: '#B8C4D6', true: ACCENT }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        {/* Notice */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            Turning off promotions does not stop important booking, payment and
            account alerts.
          </Text>
        </View>

        {/* Save */}
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.85}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save Preferences</Text>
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
  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#B8C7DD',
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
  },
  lockedText: {
    fontSize: 12,
    color: MUTED,
    marginTop: 2,
  },
  supportText: {
    fontSize: 12,
    color: MUTED,
    marginTop: 2,
  },
  promoHeader: {
    borderTopWidth: 1,
    borderTopColor: '#B8C7DD',
    paddingTop: 14,
    paddingBottom: 2,
  },
  promoHeaderText: {
    fontSize: 11,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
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