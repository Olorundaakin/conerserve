import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import AddRoleCard from './AddRoleCard';
import openWebPage from './openWebPage';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const LOGOUT_RED = '#DC4545';

const accountItems = [
  { icon: '👤', label: 'Personal Information', route: 'CustomerPersonalInfo' },
  { icon: '📍', label: 'My Addresses', route: 'MyAddresses' },
  { icon: '📋', label: 'My Bookings', route: 'Bookings' },
  { icon: '❤️', label: 'Saved Providers', route: 'SavedProviders' },
  { icon: '💳', label: 'Payment Methods', route: 'PaymentMethods' },
  { icon: '🔔', label: 'Notifications', route: 'CustomerNotifications' },
  { icon: '⚙️', label: 'Account Settings', route: 'CustomerAccountSettings' },
];


const supportItems = [
  { icon: '❓', label: 'Help & Support', web: 'customerHelp' },
  { icon: '🎫', label: 'My Reports', route: 'MyReports' },
  { icon: '⚠️', label: 'Report a Problem', route: 'ReportProblem' },
  { icon: '📄', label: 'Terms & Conditions', web: 'terms' },
  { icon: '🔒', label: 'Privacy Policy', web: 'privacy' },
];

export default function ProfileScreen({ navigation }) {

  const handleItemPress = (item) => {
    if (item.route) {
      navigation.navigate(item.route);
      return;
    }
    // These open a page of the CornerServe website (set in siteConfig.js)
    if (item.web) {
      openWebPage(item.web);
      return;
    }
    // Placeholder until these screens are built.
    Alert.alert(item.label, 'This screen is coming soon.');
  };

  const handleLogout = () => {
    Alert.alert('Log out?', 'You will need to log in again to use CornerServe.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () =>
          navigation.reset({ index: 0, routes: [{ name: 'Login' }] }),
      },
    ]);
  };

  const renderMenu = (items) => (
    <View>
      {items.map((item) => (
        <TouchableOpacity
          key={item.label}
          style={styles.menuRow}
          activeOpacity={0.7}
          onPress={() => handleItemPress(item)}
        >
          <View style={styles.menuIconWrap}>
            <Text style={styles.menuIcon}>{item.icon}</Text>
          </View>
          <Text style={styles.menuLabel}>{item.label}</Text>
          <Text style={styles.menuArrow}>{item.web ? '↗' : '›'}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Text style={styles.pageTitle}>My Profile</Text>
        <Text style={styles.pageSubtitle}>
          Manage your personal information and account.
        </Text>

        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
          <Text style={styles.name}>Sarah</Text>
          <Text style={styles.contact}>Sarah@email.com</Text>
          <Text style={styles.contact}>+234 800 000 0000</Text>

          <TouchableOpacity
            style={styles.editButton}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('CustomerPersonalInfo')}

          >
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Offer to add the Provider role (only shown to customer-only accounts) */}
        <AddRoleCard navigation={navigation} role="provider" />

        {/* Account */}
        <Text style={styles.sectionLabel}>ACCOUNT</Text>
        {renderMenu(accountItems)}

        {/* Support */}
        <Text style={styles.sectionLabel}>SUPPORT</Text>
        {renderMenu(supportItems)}

        {/* Log out */}
        <TouchableOpacity
          style={styles.logoutButton}
          activeOpacity={0.7}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>↪  Log Out</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom tab bar — Profile is active on this screen */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('CustomerHome')}
        >
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={styles.tabLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('Explore')}
        >
          <Text style={styles.tabIcon}>🔍</Text>
          <Text style={styles.tabLabel}>Explore</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('Bookings')}
        >
          <Text style={styles.tabIcon}>📋</Text>
          <Text style={styles.tabLabel}>Bookings</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('Messages')}
        >
          <Text style={styles.tabIcon}>💬</Text>
          <Text style={styles.tabLabel}>Messages</Text>
        </TouchableOpacity>
        <View style={styles.tabItem}>
          <Text style={styles.tabIconActive}>👤</Text>
          <Text style={styles.tabLabelActive}>Profile</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EAF1FC',
  },
  container: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 30,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
  },

  profileCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 22,
    alignItems: 'center',
    marginBottom: 26,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 6,
  },
  contact: {
    fontSize: 14,
    color: '#555',
    marginBottom: 2,
  },
  editButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginTop: 16,
  },
  editButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },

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
  menuIcon: {
    fontSize: 17,
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
  },
  menuArrow: {
    fontSize: 24,
    color: ACCENT,
    marginLeft: 8,
  },

  logoutButton: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 18,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: LOGOUT_RED,
  },

  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: NAVY,
    paddingVertical: 10,
    paddingBottom: 20,
  },
  tabItem: {
    alignItems: 'center',
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 2,
    opacity: 0.5,
  },
  tabIconActive: {
    fontSize: 20,
    marginBottom: 2,
  },
  tabLabel: {
    fontSize: 11,
    color: '#7f93bd',
  },
  tabLabelActive: {
    fontSize: 11,
    color: '#ffffff',
    fontWeight: '600',
  },
});