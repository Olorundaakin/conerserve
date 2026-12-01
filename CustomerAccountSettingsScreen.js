import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const DECLINE_RED = '#DC4545';

// These open screens that already exist (Change Password, Login & Security and Delete
// Account are shared with the provider side), plus the customer's own privacy screen.
const securityItems = [
  { icon: '🔑', label: 'Change Password', route: 'ChangePassword' },
  { icon: '🛡️', label: 'Login & Security', route: 'LoginSecurity' },
  { icon: '🔒', label: 'Privacy Settings', route: 'CustomerPrivacy' },
];

export default function CustomerAccountSettingsScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account Settings</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageSubtitle}>
          Manage your password, privacy and account security.
        </Text>

        <Text style={styles.sectionLabel}>PRIVACY & SECURITY</Text>
        {securityItems.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.menuRow}
            activeOpacity={0.7}
            onPress={() => navigation.navigate(item.route)}
          >
            <View style={styles.menuIconWrap}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
            </View>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionLabel, { marginTop: 14 }]}>ACCOUNT ACTIONS</Text>
        <TouchableOpacity
          style={styles.menuRow}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('DeleteAccount')}
        >
          <View style={[styles.menuIconWrap, { backgroundColor: '#FBE4E4' }]}>
            <Text style={styles.menuIcon}>🗑️</Text>
          </View>
          <Text style={[styles.menuLabel, { color: DECLINE_RED }]}>Delete Account</Text>
          <Text style={[styles.menuArrow, { color: DECLINE_RED }]}>›</Text>
        </TouchableOpacity>
        <Text style={styles.deleteNote}>
          Deleting your account is not immediate. You will be asked to confirm and can
          cancel during the waiting period.
        </Text>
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
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EAF1FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuIcon: { fontSize: 17 },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: NAVY },
  menuArrow: { fontSize: 24, color: ACCENT, marginLeft: 8 },
  deleteNote: { fontSize: 12, color: '#64748B', lineHeight: 18, marginTop: 4 },
});