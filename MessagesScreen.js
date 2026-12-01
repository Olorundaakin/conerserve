import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useJourney } from './journeyStore';
import { useAccountMode, isOwnListing } from './accountMode';
import SearchBar from './SearchBar';

const NAVY = '#102345';
const ACCENT = '#0754B8';

// How far John's job has got, as the customer sees it (set by the provider)
const stageLabels = [
  'Booking Confirmed',
  'Provider On The Way',
  'Provider Arrived',
  'Service In Progress',
  'Service Completed',
];

// Each conversation opens the SAME chat screen. Only the person, the messages, the
// booking details and the status change (see conversations.js).
const conversations = [
  {
    id: '1',
    chatId: 'john',
    name: 'John Plumbing Services',
    lastMessage: "Sure, I'll be available by 2 PM.",
    time: '10:42 AM',
    unread: 1,
  },
  {
    id: '2',
    chatId: 'sarahCleaning',
    name: 'Sarah Cleaning Services',
    lastMessage: 'I can send you a quote shortly.',
    time: 'Yesterday',
    unread: 0,
  },
  {
    id: '3',
    chatId: 'mikeElectrical',
    name: 'Mike Electrical Services',
    lastMessage: 'Thanks for contacting me.',
    time: 'Mon',
    unread: 0,
  },
];

export default function MessagesScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const { quotes, requests } = useJourney();
  const account = useAccountMode();

  // John's status follows the journey, so it always matches Bookings and the chat
  const johnStatus = () => {
    switch (quotes.john) {
      case 'none':
        return { text: '🟡 Awaiting Quote', color: '#b8860b' };
      case 'received':
        return { text: '🔵 Quote Received', color: ACCENT };
      case 'accepted': {
        const job = requests.sarah;
        return {
          text: `🟢 ${job.paid ? 'Paid' : stageLabels[job.stage]}`,
          color: '#1e8e3e',
        };
      }
      case 'declined':
        return { text: '⚪ Quote Declined', color: '#64748B' };
      case 'unavailable':
        return { text: '⚪ Provider Unavailable', color: '#64748B' };
      default:
        return null; // no request sent yet
    }
  };

  const text = search.trim().toLowerCase();
  const visible = conversations.filter(
    (c) =>
      !isOwnListing(account, c.chatId) &&
      (text === '' ||
      c.name.toLowerCase().includes(text) ||
      c.lastMessage.toLowerCase().includes(text))
  );

  return (
    <View style={styles.screen}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
      </View>

      {/* Search */}
      <SearchBar
        style={{ marginHorizontal: 20, marginBottom: 14 }}
        value={search}
        onChangeText={setSearch}
        placeholder="Search messages"
      />

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {visible.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>💬</Text>
            <Text style={styles.emptyTitle}>No conversations found</Text>
            <Text style={styles.emptyText}>
              Try a provider's name or a word from the message.
            </Text>
          </View>
        ) : (
          visible.map((conv) => {
            const status = conv.chatId === 'john' ? johnStatus() : null;
            return (
              <TouchableOpacity
                key={conv.id}
                style={styles.conversationCard}
                onPress={() => navigation.navigate('Chat', { conversationId: conv.chatId })}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {conv.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)}
                  </Text>
                </View>

                <View style={styles.conversationBody}>
                  <View style={styles.topRow}>
                    <Text style={styles.name}>{conv.name}</Text>
                    <Text style={styles.time}>{conv.time}</Text>
                  </View>

                  <View style={styles.bottomRow}>
                    <Text style={styles.lastMessage} numberOfLines={1}>
                      {conv.lastMessage}
                    </Text>
                    {conv.unread > 0 && (
                      <View style={styles.unreadBadge}>
                        <Text style={styles.unreadText}>{conv.unread}</Text>
                      </View>
                    )}
                  </View>

                  {status && (
                    <Text style={[styles.jobStatus, { color: status.color }]}>{status.text}</Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      {/* Bottom tab bar — Messages is active on this screen */}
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
        <View style={styles.tabItem}>
          <Text style={styles.tabIconActive}>💬</Text>
          <Text style={styles.tabLabelActive}>Messages</Text>
        </View>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('Profile')}
        >
          <Text style={styles.tabIcon}>👤</Text>
          <Text style={styles.tabLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#EAF1FC' },
  header: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 14 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: NAVY },

  searchWrap: { marginHorizontal: 20, marginBottom: 14, justifyContent: 'center' },
  searchBar: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    paddingRight: 40,
    fontSize: 14,
  },
  clearSearch: { position: 'absolute', right: 14, padding: 4 },
  clearSearchText: { fontSize: 14, color: '#64748B' },

  container: { paddingHorizontal: 20, paddingBottom: 20, flexGrow: 1 },
  conversationCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: { fontSize: 16, fontWeight: 'bold', color: '#ffffff' },
  conversationBody: { flex: 1 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  name: { fontSize: 15, fontWeight: 'bold', color: NAVY, flexShrink: 1, marginRight: 8 },
  time: { fontSize: 12, color: '#58677D' },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lastMessage: { fontSize: 13, color: '#58677D', flex: 1, marginRight: 8 },
  unreadBadge: {
    backgroundColor: ACCENT,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  unreadText: { color: '#ffffff', fontSize: 11, fontWeight: 'bold' },
  jobStatus: { fontSize: 12, fontWeight: '600', marginTop: 6 },

  emptyState: { alignItems: 'center', paddingTop: 60, paddingHorizontal: 30 },
  emptyIcon: { fontSize: 40, marginBottom: 12 },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: NAVY, marginBottom: 6 },
  emptyText: { fontSize: 14, color: '#64748B', textAlign: 'center', lineHeight: 20 },

  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: NAVY,
    paddingVertical: 10,
    paddingBottom: 20,
  },
  tabItem: { alignItems: 'center' },
  tabIcon: { fontSize: 20, marginBottom: 2, opacity: 0.5 },
  tabIconActive: { fontSize: 20, marginBottom: 2 },
  tabLabel: { fontSize: 11, color: '#7f93bd' },
  tabLabelActive: { fontSize: 11, color: '#ffffff', fontWeight: '600' },
});