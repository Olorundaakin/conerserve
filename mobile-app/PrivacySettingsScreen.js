import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
  Linking,
} from 'react-native';
import { WEBSITE, PATHS, websiteIsSet } from './siteConfig';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';

// Contact details and identity documents stay private unless the provider chooses
// otherwise. Customers see the service area, never a private home address.
const initialSettings = {
  publicProfile: true,
  showPhone: false,
  showEmail: false,
  showLocation: true,
  locationAccess: true,
  recommendations: true,
  usageData: false,
};

function ToggleRow({ label, sub, value, onChange, disabled, first }) {
  return (
    <View style={[styles.row, !first && styles.rowDivider, disabled && styles.rowDisabled]}>
      <View style={{ flex: 1, paddingRight: 10 }}>
        <Text style={styles.rowLabel}>{label}</Text>
        {sub && <Text style={styles.rowSub}>{sub}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        disabled={disabled}
        trackColor={{ false: '#B8C4D6', true: ACCENT }}
        thumbColor="#ffffff"
      />
    </View>
  );
}

export default function PrivacySettingsScreen({ navigation }) {
  const [settings, setSettings] = useState(initialSettings);

  const set = (key, value) => setSettings((prev) => ({ ...prev, [key]: value }));

  // Turning the public profile off hides the provider from customers, so it asks first.
  const handlePublicProfile = (value) => {
    if (value) {
      set('publicProfile', true);
      return;
    }
    Alert.alert(
      'Hide your professional profile?',
      'Customers will not be able to find you or send you new requests until you turn it back on.',
      [
        { text: 'Keep It Public', style: 'cancel' },
        { text: 'Hide Profile', style: 'destructive', onPress: () => set('publicProfile', false) },
      ]
    );
  };

  // Showing a phone number or email makes it visible to every customer, so it asks first.
  const handleContact = (key, what) => (value) => {
    if (!value) {
      set(key, false);
      return;
    }
    Alert.alert(
      `Show your ${what}?`,
      `Any customer who views your profile will be able to see your ${what}.`,
      [
        { text: 'Keep It Private', style: 'cancel' },
        { text: 'Show It', onPress: () => set(key, true) },
      ]
    );
  };

  const handleLocationAccess = (value) => {
    set('locationAccess', value);
    if (value) {
      // The phone's own permission box will appear here when real location is added.
      Alert.alert(
        'Location access',
        'Your phone will ask for your permission before CornerServe can use your location.'
      );
    }
  };

  const handleDownload = () => {
    Alert.alert(
      'Download My Data',
      'We will prepare a copy of your information and send it to your email address. This will be connected when accounts are live.'
    );
  };

  const handlePrivacyPolicy = () => {
    if (!websiteIsSet()) {
      Alert.alert('Privacy Policy', 'The website link has not been set up yet.');
      return;
    }
    Linking.openURL(WEBSITE + PATHS.privacy).catch(() =>
      Alert.alert('Privacy Policy', 'Sorry, this page could not be opened.')
    );
  };

  const handleDataDeletion = () => {
    Alert.alert(
      'Request account data deletion?',
      "We will review your request and delete your personal data. Some records, such as completed bookings and payments, may be kept as required by CornerServe's data-retention policy.",
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Submit Request',
          style: 'destructive',
          // Real requests will be sent to CornerServe once accounts exist.
          onPress: () =>
            Alert.alert(
              'Request received',
              'Data deletion requests will be connected when accounts are live.'
            ),
        },
      ]
    );
  };

  const handleSave = () => {
    Alert.alert('Privacy settings saved', 'Your privacy choices have been updated.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const profileOff = !settings.publicProfile;

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.pageTitle}>Privacy Settings</Text>
          <Text style={styles.pageSubtitle}>
            Control your privacy and manage your personal information.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile visibility */}
        <Text style={styles.sectionLabel}>PROFILE VISIBILITY</Text>
        <View style={styles.card}>
          <ToggleRow
            first
            label="Public Professional Profile"
            value={settings.publicProfile}
            onChange={handlePublicProfile}
          />
          <ToggleRow
            label="Show Phone Number"
            value={settings.showPhone}
            onChange={handleContact('showPhone', 'phone number')}
            disabled={profileOff}
          />
          <ToggleRow
            label="Show Email Address"
            value={settings.showEmail}
            onChange={handleContact('showEmail', 'email address')}
            disabled={profileOff}
          />
          <ToggleRow
            label="Show Business Location"
            sub="Customers see your service area, never your private home address."
            value={settings.showLocation}
            onChange={(v) => set('showLocation', v)}
            disabled={profileOff}
          />
        </View>
        <Text style={styles.helperText}>
          {profileOff
            ? 'Your profile is hidden. Customers cannot find you until you make it public again.'
            : 'Your professional profile helps customers discover and contact you.'}
        </Text>

        {/* Personal information */}
        <Text style={styles.sectionLabel}>PERSONAL INFORMATION</Text>
        <View style={styles.card}>
          <ToggleRow
            first
            label="Allow Location Access"
            sub="Your phone asks for permission first."
            value={settings.locationAccess}
            onChange={handleLocationAccess}
          />
          <ToggleRow
            label="Allow Personalised Recommendations"
            value={settings.recommendations}
            onChange={(v) => set('recommendations', v)}
          />
          <ToggleRow
            label="Share Usage Data"
            value={settings.usageData}
            onChange={(v) => set('usageData', v)}
          />
        </View>

        {/* Data & account */}
        <Text style={[styles.sectionLabel, { marginTop: 14 }]}>DATA & ACCOUNT</Text>
        <View style={styles.card}>
          <TouchableOpacity style={styles.linkRow} activeOpacity={0.7} onPress={handleDownload}>
            <Text style={styles.linkLabel}>Download My Data</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.linkRow, styles.rowDivider]}
            activeOpacity={0.7}
            onPress={handlePrivacyPolicy}
          >
            <Text style={styles.linkLabel}>Privacy Policy</Text>
            <Text style={styles.externalArrow}>↗</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.linkRow, styles.rowDivider]}
            activeOpacity={0.7}
            onPress={handleDataDeletion}
          >
            <Text style={styles.linkLabel}>Request Account Data Deletion</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Save */}
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.85}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save Privacy Settings</Text>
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

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#B8C7DD',
  },
  rowDisabled: {
    opacity: 0.45,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
  },
  rowSub: {
    fontSize: 12,
    color: MUTED,
    marginTop: 2,
    lineHeight: 17,
  },
  helperText: {
    fontSize: 12,
    color: MUTED,
    lineHeight: 18,
    marginBottom: 20,
  },

  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  linkLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
  },
  arrow: {
    fontSize: 24,
    color: ACCENT,
  },
  externalArrow: {
    fontSize: 18,
    fontWeight: 'bold',
    color: ACCENT,
  },

  saveButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});