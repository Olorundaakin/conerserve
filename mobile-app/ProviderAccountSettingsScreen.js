import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import openWebPage from './openWebPage';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';
const RED = '#DC4545';


export default function ProviderAccountSettingsScreen({ navigation }) {

  const handleLogout = () => {
    Alert.alert('Log out?', 'You will need to log in again to use CornerServe.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () => navigation.reset({ index: 0, routes: [{ name: 'Login' }] }),
      },
    ]);
  };

  const accountItems = [
    {
      icon: '👤',
      label: 'Personal Information',
      sub: 'Edit name, email and phone number',
      onPress: () => navigation.navigate('ProviderPersonalInfo'),
    },
    {
      icon: '🔐',
      label: 'Change Password',
      sub: 'Update account password',
      onPress: () => navigation.navigate('ChangePassword'),
    },
    {
      icon: '🏦',
      label: 'Payment & Payout Details',
      sub: 'Manage bank details',
      onPress: () => navigation.navigate('Payout'),
    },
    {
      icon: '🔔',
      label: 'Notifications',
      sub: 'Manage notification preferences',
      onPress: () => navigation.navigate('ProviderNotifications'),
    },
    {
      icon: '🎫',
      label: 'My Reports',
      sub: 'Track your complaints and support requests',
      onPress: () => navigation.navigate('MyReports', { role: 'provider' }),
    },
  ];

  const privacyItems = [
    { icon: '🛡️', label: 'Privacy Settings', onPress: () => navigation.navigate('PrivacySettings') },
    { icon: '🔒', label: 'Login & Security', onPress: () => navigation.navigate('LoginSecurity') },
    { icon: '🚫', label: 'Blocked Customers', onPress: () => navigation.navigate('BlockedCustomers') },
    { icon: '🗑️', label: 'Delete Account', danger: true, onPress: () => navigation.navigate('DeleteAccount') },
  ];

  // These open pages on the CornerServe website. The website address and the page names
  // are set in siteConfig.js, and openWebPage.js does the opening.
  const supportItems = [
    { icon: '❓', label: 'Help & Support', onPress: () => openWebPage('help') },
    { icon: '📄', label: 'Terms & Conditions', onPress: () => openWebPage('terms') },
    { icon: '🔏', label: 'Privacy Policy', onPress: () => openWebPage('privacy') },
    { icon: 'ℹ️', label: 'About CornerServe', onPress: () => openWebPage('about') },
  ];

  const renderMenu = (items, external) => (
    <View style={styles.card}>
      {items.map((item, index) => (
        <TouchableOpacity
          key={item.label}
          style={[styles.row, index > 0 && styles.rowDivider]}
          activeOpacity={0.7}
          onPress={item.onPress}
        >
          <View style={styles.iconWrap}>
            <Text style={styles.icon}>{item.icon}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.label, item.danger && styles.labelDanger]}>
              {item.label}
            </Text>
            {item.sub && <Text style={styles.sub}>{item.sub}</Text>}
          </View>
          <Text style={external ? styles.externalArrow : styles.arrow}>
            {external ? '↗' : '›'}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.pageTitle}>Account Settings</Text>
          <Text style={styles.pageSubtitle}>Manage your account and preferences.</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>ACCOUNT MANAGEMENT</Text>
        {renderMenu(accountItems, false)}

        <Text style={styles.sectionLabel}>PRIVACY & SECURITY</Text>
        {renderMenu(privacyItems, false)}

        <Text style={styles.sectionLabel}>SUPPORT & INFORMATION</Text>
        {renderMenu(supportItems, true)}

        {/* Log out */}
        <TouchableOpacity
          style={styles.logoutButton}
          activeOpacity={0.7}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>↪  Log Out</Text>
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
    overflow: 'hidden',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  rowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#B8C7DD',
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  icon: {
    fontSize: 17,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
  },
  labelDanger: {
    color: RED,
  },
  sub: {
    fontSize: 12,
    color: MUTED,
    marginTop: 2,
  },
  arrow: {
    fontSize: 24,
    color: ACCENT,
    marginLeft: 8,
  },
  externalArrow: {
    fontSize: 18,
    fontWeight: 'bold',
    color: ACCENT,
    marginLeft: 8,
  },

  logoutButton: {
    alignItems: 'center',
    paddingVertical: 14,
    marginTop: 4,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: RED,
  },
});