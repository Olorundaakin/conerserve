import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const SECONDARY = '#58677D';

const tabs = ['All', 'Unread', 'Bookings'];

const statusColors = {
  Confirmed: '#2ecc71',
  'Awaiting Response': '#e0a100',
  Completed: SECONDARY,
};

const statusTextColors = {
  Confirmed: '#1e8e3e',
  'Awaiting Response': '#b8860b',
  Completed: SECONDARY,
};

// Sample content for the design, not real CornerServe data.
const initialConversations = [
  {
    id: '1',
    name: 'Sarah Johnson',
    initials: 'SJ',
    lastMessage: 'Are you still coming by 2 PM?',
    time: '10:35 AM',
    unread: 2,
    status: 'Confirmed',
  },
  {
    id: '2',
    name: 'Michael Ade',
    initials: 'MA',
    lastMessage: 'Thank you for the quotation.',
    time: 'Yesterday',
    unread: 0,
    status: 'Awaiting Response',
  },
  {
    id: '3',
    name: 'David James',
    initials: 'DJ',
    lastMessage: 'The repair was completed successfully.',
    time: 'Monday',
    unread: 0,
    status: 'Completed',
  },
];

// Which chat each conversation opens (the keys are in conversations.js).
const chatIds = {
  'Sarah Johnson': 'sarah',
  'Michael Ade': 'michael',
  'David James': 'david',
};

export default function ProviderMessagesScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [conversations, setConversations] = useState(initialConversations);

  const comingSoon = (title) =>
    Alert.alert(title, 'This screen is coming soon.');

  const openConversation = (conv) => {
    // Opening a conversation marks it as read.
    setConversations((prev) =>
      prev.map((c) => (c.id === conv.id ? { ...c, unread: 0 } : c))
    );
    // One chat screen is used for every conversation. Only the person, the messages,
    // the booking details and the status change (see conversations.js).
    navigation.navigate('ProviderChat', { conversationId: chatIds[conv.name] ?? 'sarah' });
  };

  const visible = conversations.filter((c) => {
    if (activeTab === 'Unread' && c.unread === 0) return false;
    // Bookings = conversations about a booked job (confirmed or completed).
    if (activeTab === 'Bookings' && c.status === 'Awaiting Response') return false;
    const q = search.trim().toLowerCase();
    if (q === '') return true;
    return (
      c.name.toLowerCase().includes(q) || c.lastMessage.toLowerCase().includes(q)
    );
  });

  return (
    <View style={styles.screen}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.pageTitle}>Messages</Text>
        <Text style={styles.pageSubtitle}>Stay connected with your customers.</Text>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search conversations..."
          placeholderTextColor="#8A97AB"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Filter tabs */}
      <View style={styles.tabsRow}>
        {tabs.map((tab) => {
          const active = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={styles.filterTab}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.filterTabText, active && styles.filterTabTextActive]}>
                {tab}
              </Text>
              <View style={[styles.indicator, active && styles.indicatorActive]} />
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {visible.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>💬</Text>
            <Text style={styles.emptyTitle}>No conversations found</Text>
            <Text style={styles.emptyText}>
              Messages from your customers will appear here.
            </Text>
          </View>
        ) : (
          <View style={styles.listWrap}>
            {visible.map((conv, index) => (
              <TouchableOpacity
                key={conv.id}
                style={[styles.row, index < visible.length - 1 && styles.rowDivider]}
                activeOpacity={0.7}
                onPress={() => openConversation(conv)}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{conv.initials}</Text>
                </View>

                <View style={styles.rowBody}>
                  <View style={styles.rowTop}>
                    <Text style={styles.name}>{conv.name}</Text>
                    <Text style={[styles.time, conv.unread > 0 && styles.timeUnread]}>
                      {conv.time}
                    </Text>
                  </View>

                  <View style={styles.rowMiddle}>
                    <Text
                      style={[styles.lastMessage, conv.unread > 0 && styles.lastMessageUnread]}
                      numberOfLines={1}
                    >
                      {conv.lastMessage}
                    </Text>
                    {conv.unread > 0 && (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>{conv.unread}</Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.statusRow}>
                    <View
                      style={[styles.statusDot, { backgroundColor: statusColors[conv.status] }]}
                    />
                    <Text style={[styles.statusText, { color: statusTextColors[conv.status] }]}>
                      {conv.status}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Provider bottom tab bar — Messages is active on this screen */}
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
        <View style={styles.tabItem}>
          <Text style={styles.tabIconActive}>💬</Text>
          <Text style={styles.tabLabelActive}>Messages</Text>
        </View>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.replace('ProviderMyProfile')}>
          <Text style={styles.tabIcon}>👤</Text>
          <Text style={styles.tabLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EAF1FC',
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 14,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    color: SECONDARY,
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginHorizontal: 20,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  searchIcon: {
    fontSize: 15,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: NAVY,
    paddingVertical: 12,
  },

  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 20,
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
  },
  filterTab: {
    alignItems: 'center',
    paddingTop: 8,
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: SECONDARY,
    paddingHorizontal: 10,
    paddingBottom: 8,
  },
  filterTabTextActive: {
    color: ACCENT,
    fontWeight: '700',
  },
  indicator: {
    height: 3,
    alignSelf: 'stretch',
    borderRadius: 2,
    backgroundColor: 'transparent',
  },
  indicatorActive: {
    backgroundColor: ACCENT,
  },

  container: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    flexGrow: 1,
  },

  listWrap: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#B8C7DD',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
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
  rowBody: {
    flex: 1,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
  },
  time: {
    fontSize: 12,
    color: SECONDARY,
  },
  timeUnread: {
    color: ACCENT,
    fontWeight: '700',
  },
  rowMiddle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  lastMessage: {
    flex: 1,
    fontSize: 14,
    color: SECONDARY,
    paddingRight: 8,
  },
  lastMessageUnread: {
    color: NAVY,
    fontWeight: '600',
  },
  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },

  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 30,
  },
  emptyIcon: {
    fontSize: 44,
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
    color: SECONDARY,
    textAlign: 'center',
    lineHeight: 20,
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