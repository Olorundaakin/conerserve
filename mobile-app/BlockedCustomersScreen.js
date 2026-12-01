import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';

// Sample content for the design, not real CornerServe data.
const initialBlocked = [
  { id: '1', name: 'Sarah Johnson', initials: 'SJ', date: '12 November 2026' },
  { id: '2', name: 'Michael Ade', initials: 'MA', date: '10 November 2026' },
  { id: '3', name: 'David James', initials: 'DJ', date: '8 November 2026' },
];

export default function BlockedCustomersScreen({ navigation }) {
  const [blocked, setBlocked] = useState(initialBlocked);

  const handleUnblock = (customer) => {
    Alert.alert(
      'Unblock Customer?',
      'This customer will be able to contact you and send service requests again.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Unblock Customer',
          onPress: () => setBlocked((prev) => prev.filter((c) => c.id !== customer.id)),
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
          <Text style={styles.pageTitle}>Blocked Customers</Text>
          <Text style={styles.pageSubtitle}>
            Manage customers you no longer want to interact with.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Information */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            Blocked customers cannot send you messages or new service requests. You
            can unblock them at any time.
          </Text>
        </View>

        {blocked.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🛡️</Text>
            <Text style={styles.emptyTitle}>No Blocked Customers</Text>
            <Text style={styles.emptyText}>Customers you block will appear here.</Text>
          </View>
        ) : (
          <>
            <Text style={styles.sectionTitle}>Blocked Customers</Text>
            {blocked.map((customer) => (
              <View key={customer.id} style={styles.card}>
                <View style={styles.cardTop}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{customer.initials}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.customerName}>{customer.name}</Text>
                    <Text style={styles.blockedDate}>Blocked on: {customer.date}</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.unblockButton}
                  activeOpacity={0.8}
                  onPress={() => handleUnblock(customer)}
                >
                  <Text style={styles.unblockText}>Unblock</Text>
                </TouchableOpacity>
              </View>
            ))}

            <Text style={styles.helperText}>
              Blocking someone does not delete your past bookings, payment records,
              messages or support history. It only limits future contact.
            </Text>
          </>
        )}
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

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#C9DBF3',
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
    color: '#33445f',
    lineHeight: 19,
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
    padding: 16,
    marginBottom: 14,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  customerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 3,
  },
  blockedDate: {
    fontSize: 13,
    color: MUTED,
  },
  unblockButton: {
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  unblockText: {
    color: NAVY,
    fontSize: 15,
    fontWeight: '600',
  },
  helperText: {
    fontSize: 12,
    color: MUTED,
    lineHeight: 18,
    marginTop: 4,
  },

  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 30,
  },
  emptyIcon: {
    fontSize: 54,
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: MUTED,
    textAlign: 'center',
    lineHeight: 20,
  },
});