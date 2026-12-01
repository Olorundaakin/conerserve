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
const GREEN = '#1e8e3e';

// Sample content for the design, not real CornerServe data.
// Locations are approximate (city level), never exact.
const initialSessions = [
  { id: '1', device: 'iPhone 14', icon: '📱', location: 'Lagos, Nigeria', last: 'Active Now', current: true },
  { id: '2', device: 'Windows PC', icon: '💻', location: 'Akure, Nigeria', last: 'Yesterday', current: false },
  { id: '3', device: 'Android Device', icon: '📱', location: 'Lagos, Nigeria', last: '3 days ago', current: false },
];

// Shown after "View All Sessions".
const olderSessions = [
  { id: '4', device: 'Windows PC', icon: '💻', location: 'Ibadan, Nigeria', last: '2 weeks ago', current: false },
  { id: '5', device: 'iPad', icon: '📱', location: 'Lagos, Nigeria', last: '1 month ago', current: false },
];

export default function LoginSecurityScreen({ navigation }) {
  const [twoFactor, setTwoFactor] = useState(false);
  const [twoFactorMethod, setTwoFactorMethod] = useState('');
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [sessions, setSessions] = useState(initialSessions);
  const [showAll, setShowAll] = useState(false);
  // Ids of older sessions the provider has already logged out.
  const [removed, setRemoved] = useState([]);

  const shownSessions = showAll ? [...sessions, ...olderSessions.filter((o) => !removed.includes(o.id))] : sessions;
  const otherCount = shownSessions.filter((s) => !s.current).length;

  const handleTwoFactor = (value) => {
    if (!value) {
      Alert.alert(
        'Turn off two-factor authentication?',
        'Your account will be less protected. Anyone with your password could log in.',
        [
          { text: 'Keep It On', style: 'cancel' },
          {
            text: 'Turn Off',
            style: 'destructive',
            onPress: () => {
              setTwoFactor(false);
              setTwoFactorMethod('');
            },
          },
        ]
      );
      return;
    }
    // The provider chooses how to verify: an authenticator app or a code sent to
    // their verified email or phone. Real setup will be connected when accounts exist.
    Alert.alert('Choose a verification method', 'How would you like to confirm it is you when you log in?', [
      {
        text: 'Authenticator App',
        onPress: () => {
          setTwoFactor(true);
          setTwoFactorMethod('Authenticator app');
        },
      },
      {
        text: 'Code to my verified phone or email',
        onPress: () => {
          setTwoFactor(true);
          setTwoFactorMethod('Verified phone or email code');
        },
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const logOutSession = (session) => {
    Alert.alert(
      'Log out of this device?',
      `${session.device} (${session.location}) will be logged out of your account.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            if (olderSessions.some((o) => o.id === session.id)) {
              setRemoved((prev) => [...prev, session.id]);
            } else {
              setSessions((prev) => prev.filter((s) => s.id !== session.id));
            }
          },
        },
      ]
    );
  };

  const handleLogOutOthers = () => {
    if (otherCount === 0) {
      Alert.alert('No other devices', 'You are only logged in on this device.');
      return;
    }
    Alert.alert(
      'Log out of all other devices?',
      `You will be logged out on ${otherCount} other ${otherCount === 1 ? 'device' : 'devices'}. This device stays logged in.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out Others',
          style: 'destructive',
          onPress: () => {
            setSessions((prev) => prev.filter((s) => s.current));
            setRemoved(olderSessions.map((o) => o.id));
          },
        },
      ]
    );
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.pageTitle}>Login & Security</Text>
          <Text style={styles.pageSubtitle}>Manage your account access and security.</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Account security */}
        <Text style={styles.sectionLabel}>ACCOUNT SECURITY</Text>
        <View style={styles.card}>
          <View style={styles.toggleRow}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={styles.rowLabel}>Two-Factor Authentication (2FA)</Text>
              <Text style={styles.rowSub}>
                Add an extra layer of protection to your account.
              </Text>
              {twoFactor && twoFactorMethod !== '' && (
                <Text style={styles.methodText}>Method: {twoFactorMethod}</Text>
              )}
            </View>
            <Switch
              value={twoFactor}
              onValueChange={handleTwoFactor}
              trackColor={{ false: '#B8C4D6', true: ACCENT }}
              thumbColor="#ffffff"
            />
          </View>

          <View style={[styles.toggleRow, styles.rowDivider]}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={styles.rowLabel}>Login Notifications</Text>
              <Text style={styles.rowSub}>
                Get notified when your account is accessed from a new device.
              </Text>
            </View>
            <Switch
              value={loginAlerts}
              onValueChange={setLoginAlerts}
              trackColor={{ false: '#B8C4D6', true: ACCENT }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        {/* Login activity */}
        <Text style={styles.sectionLabel}>RECENT LOGIN ACTIVITY</Text>
        <View style={styles.card}>
          {shownSessions.map((s, index) => (
            <View key={s.id} style={[styles.sessionRow, index > 0 && styles.rowDivider]}>
              <View style={styles.deviceIconWrap}>
                <Text style={styles.deviceIcon}>{s.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.deviceName}>{s.device}</Text>
                <Text style={styles.deviceLocation}>{s.location}</Text>
                <Text style={[styles.deviceLast, s.last === 'Active Now' && styles.deviceActive]}>
                  {s.last === 'Active Now' ? '● Active Now' : s.last}
                </Text>
              </View>
              {s.current ? (
                <Text style={styles.thisDevice}>This device</Text>
              ) : (
                <TouchableOpacity onPress={() => logOutSession(s)}>
                  <Text style={styles.logOutLink}>Log out</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>
        <Text style={styles.helperText}>
          Locations are approximate. If you don't recognise a device, log it out and
          change your password.
        </Text>

        {/* Manage devices */}
        <Text style={styles.sectionLabel}>MANAGE DEVICES</Text>
        <TouchableOpacity
          style={styles.outlineButton}
          activeOpacity={0.8}
          onPress={() => setShowAll((v) => !v)}
        >
          <Text style={styles.outlineButtonText}>
            {showAll ? 'Show Fewer Sessions' : 'View All Sessions'}
          </Text>
        </TouchableOpacity>

        {/* Security actions */}
        <Text style={[styles.sectionLabel, { marginTop: 24 }]}>SECURITY ACTIONS</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.linkRow}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('ChangePassword')}
          >
            <Text style={styles.linkLabel}>Change Password</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.linkRow, styles.rowDivider]}
            activeOpacity={0.7}
            onPress={() =>
              Alert.alert('Forgot Password', 'Password reset will be connected when accounts are live.')
            }
          >
            <Text style={styles.linkLabel}>Forgot Password</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.linkRow, styles.rowDivider]}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('ReportProblem', { role: 'provider', kind: 'security' })}
          >
            <Text style={styles.linkLabel}>Report Suspicious Activity</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Log out others */}
        <TouchableOpacity
          style={[styles.primaryButton, otherCount === 0 && styles.buttonDisabled]}
          activeOpacity={0.85}
          onPress={handleLogOutOthers}
        >
          <Text style={styles.primaryButtonText}>Log Out of All Other Devices</Text>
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
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#B8C7DD',
  },

  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
  },
  rowSub: {
    fontSize: 12,
    color: MUTED,
    marginTop: 3,
    lineHeight: 17,
  },
  methodText: {
    fontSize: 12,
    fontWeight: '700',
    color: GREEN,
    marginTop: 4,
  },

  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  deviceIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  deviceIcon: {
    fontSize: 18,
  },
  deviceName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: NAVY,
  },
  deviceLocation: {
    fontSize: 13,
    color: MUTED,
    marginTop: 2,
  },
  deviceLast: {
    fontSize: 12,
    fontWeight: '600',
    color: MUTED,
    marginTop: 2,
  },
  deviceActive: {
    color: GREEN,
    fontWeight: '700',
  },
  thisDevice: {
    fontSize: 12,
    fontWeight: '700',
    color: ACCENT,
  },
  logOutLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#DC4545',
  },
  helperText: {
    fontSize: 12,
    color: MUTED,
    lineHeight: 18,
    marginBottom: 22,
  },

  outlineButton: {
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  outlineButtonText: {
    color: NAVY,
    fontSize: 15,
    fontWeight: '600',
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

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 14,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});