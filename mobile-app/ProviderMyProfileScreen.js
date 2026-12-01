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
const MUTED = '#58677D';

// Sample content for the design, not real CornerServe data.
// The Verified Provider badge may only show once CornerServe has reviewed and
// approved the provider's identity documents. Change to true only for that case.
const identityApproved = false;

const stats = [
  { value: '24', label: 'Completed Jobs' },
  { value: '24', label: 'Customer Reviews' },
];

const businessItems = [
  { icon: '🛠️', label: 'My Services', route: 'ProviderServices' },
  { icon: '📍', label: 'Service Areas', route: 'ServiceAreas' },
  { icon: '🕑', label: 'Availability & Working Hours', route: 'Availability' },
  { icon: '🖼️', label: 'Portfolio / Work Samples', route: 'Portfolio' },
  { icon: '💰', label: 'Pricing & Charges', route: 'Pricing' },
  {
    icon: '✅',
    label: 'Verification Status',
    route: 'Verification',
    tag: identityApproved ? 'Verified' : 'Not verified',
    tagColor: identityApproved ? '#1e8e3e' : '#b8860b',
  },
];

const accountItems = [
  { icon: '👤', label: 'Personal Information', route: 'ProviderPersonalInfo' },
  { icon: '💳', label: 'Payment & Payout Details', route: 'Payout' },
  { icon: '🔔', label: 'Notifications', route: 'ProviderNotifications' },
  { icon: '❓', label: 'Help & Support', web: 'help' },
  { icon: '📄', label: 'Terms & Conditions', web: 'terms' },
  { icon: '🔒', label: 'Privacy Policy', web: 'privacy' },
];

export default function ProviderMyProfileScreen({ navigation }) {

  const comingSoon = (title) =>
    Alert.alert(title, 'This screen is coming soon.');

  const handleSettings = () => {
    navigation.navigate('ProviderAccountSettings');
  };

  const renderMenu = (items) => (
    <View style={styles.menuCard}>
      {items.map((item, index) => (
        <TouchableOpacity
          key={item.label}
          style={[styles.menuRow, index > 0 && styles.menuDivider]}
          activeOpacity={0.7}
          onPress={() => {
            if (item.route) navigation.navigate(item.route);
            else if (item.web) openWebPage(item.web);
            else comingSoon(item.label);
          }}
        >
          <View style={styles.menuIconWrap}>
            <Text style={styles.menuIcon}>{item.icon}</Text>
          </View>
          <Text style={styles.menuLabel}>{item.label}</Text>
          {item.tag && (
            <Text style={[styles.menuTag, item.tagColor && { color: item.tagColor }]}>
              {item.tag}
            </Text>
          )}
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
        <View style={styles.headerRow}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={styles.pageTitle}>My Professional Profile</Text>
            <Text style={styles.pageSubtitle}>
              Manage your business information and professional presence.
            </Text>
          </View>
          <TouchableOpacity style={styles.settingsButton} onPress={handleSettings}>
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Provider card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JP</Text>
          </View>
          <Text style={styles.businessName}>John Plumbing Services</Text>
          <Text style={styles.businessType}>Plumbing & Maintenance</Text>
          <Text style={styles.detailText}>⭐ 4.8 (24 reviews)</Text>
          <Text style={styles.detailText}>📍 Akure, Ondo State</Text>

          {identityApproved && (
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>✓ Verified Provider</Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.editButton}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('ProviderEditProfile')}
          >
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() =>
              navigation.navigate('ProviderProfile', { providerId: 'john', preview: true })
            }
          >
            <Text style={styles.previewLink}>Preview how customers see you →</Text>
          </TouchableOpacity>
        </View>

        {/* Performance */}
        <Text style={styles.sectionLabel}>BUSINESS OVERVIEW</Text>
        <View style={styles.statsRow}>
          {stats.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
        <View style={styles.ratingCard}>
          <Text style={styles.statValue}>4.8 ⭐</Text>
          <Text style={styles.statLabel}>Average Rating</Text>
        </View>

        {/* Offer to add the Customer role (only shown to provider-only accounts) */}
        <AddRoleCard navigation={navigation} role="customer" />

        {/* Manage business */}
        <Text style={styles.sectionLabel}>MANAGE BUSINESS</Text>
        {renderMenu(businessItems)}

        {/* Account (private) */}
        <Text style={styles.sectionLabel}>ACCOUNT</Text>
        <Text style={styles.privateNote}>
          Only you can see this section. It is never shown to customers.
        </Text>
        {renderMenu(accountItems)}
      </ScrollView>

      {/* Provider bottom tab bar — Profile is active on this screen */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('ProviderDashboard')}
        >
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={styles.tabLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('ProviderRequests')}
        >
          <Text style={styles.tabIcon}>📥</Text>
          <Text style={styles.tabLabel}>Requests</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('ProviderJobs')}
        >
          <Text style={styles.tabIcon}>🛠️</Text>
          <Text style={styles.tabLabel}>Jobs</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('ProviderMessages')}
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

  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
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
  settingsButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIcon: {
    fontSize: 20,
  },

  profileCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 22,
    alignItems: 'center',
    marginBottom: 26,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  businessName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
    textAlign: 'center',
  },
  businessType: {
    fontSize: 14,
    color: MUTED,
    marginBottom: 10,
  },
  detailText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 4,
  },
  verifiedBadge: {
    backgroundColor: '#e6f4ea',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 14,
    marginTop: 8,
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e8e3e',
  },
  editButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 36,
    marginTop: 18,
  },
  editButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  previewLink: {
    fontSize: 13,
    fontWeight: '600',
    color: ACCENT,
    marginTop: 14,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 14,
  },
  ratingCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 14,
    marginBottom: 26,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: NAVY,
  },

  privateNote: {
    fontSize: 12,
    color: MUTED,
    marginTop: -4,
    marginBottom: 10,
  },
  menuCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 26,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  menuDivider: {
    borderTopWidth: 1,
    borderTopColor: '#B8C7DD',
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#ffffff',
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
  menuTag: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e8e3e',
    marginRight: 6,
  },
  menuArrow: {
    fontSize: 24,
    color: ACCENT,
    marginLeft: 6,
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