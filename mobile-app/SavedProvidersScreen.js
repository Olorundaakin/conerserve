import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useAccountMode, isOwnListing } from './accountMode';

const NAVY = '#102345';
const ACCENT = '#0754B8';

// Sample content for the design, not real CornerServe data.
// The id is used to open the provider's public profile and the chat, so it should match
// the ids in providers.js and conversations.js.
const sampleSaved = [
  {
    id: 'john',
    name: 'John Plumbing Services',
    category: '🔧 Plumbing',
    rating: '4.8',
    reviews: 24,
    distance: '1.2 km',
    available: true,
    price: 'From ₦10,000',
  },
  {
    id: 'sarahCleaning',
    name: 'Sarah Cleaning Services',
    category: '🧹 Cleaning',
    rating: '4.7',
    reviews: 18,
    distance: '2.4 km',
    available: true,
    price: 'From ₦8,000',
  },
];

export default function SavedProvidersScreen({ navigation }) {
  const account = useAccountMode();
  // Your own listing is never in your saved providers
  const [saved, setSaved] = useState(() =>
    sampleSaved.filter((p) => !isOwnListing(account, p.id))
  );

  const handleRemove = (provider) => {
    Alert.alert('Remove from saved?', `${provider.name} will be removed from your saved providers.`, [
      { text: 'Keep', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => setSaved((prev) => prev.filter((p) => p.id !== provider.id)),
      },
    ]);
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saved Providers</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageSubtitle}>
          {saved.length === 0
            ? 'Providers you save will appear here.'
            : `${saved.length} saved ${saved.length === 1 ? 'provider' : 'providers'} you can book again quickly.`}
        </Text>

        {saved.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🤍</Text>
            <Text style={styles.emptyTitle}>No Saved Providers</Text>
            <Text style={styles.emptyText}>
              Tap the heart on a provider's profile to save them here for next time.
            </Text>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('Explore')}
            >
              <Text style={styles.primaryButtonText}>Explore Providers</Text>
            </TouchableOpacity>
          </View>
        ) : (
          saved.map((p) => (
            <View key={p.id} style={styles.card}>
              <View style={styles.cardTop}>
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <Text style={styles.providerName}>{p.name}</Text>
                  <Text style={styles.category}>{p.category}</Text>
                </View>
                <TouchableOpacity
                  style={styles.heartButton}
                  onPress={() => handleRemove(p)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Text style={styles.heart}>❤️</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.detailText}>
                ⭐ {p.rating} ({p.reviews} reviews) · 📍 {p.distance}
              </Text>
              <View style={styles.availRow}>
                <View
                  style={[styles.dot, { backgroundColor: p.available ? '#2ecc71' : '#94A3B8' }]}
                />
                <Text
                  style={[styles.availText, { color: p.available ? '#1e8e3e' : '#64748B' }]}
                >
                  {p.available ? 'Available' : 'Unavailable'}
                </Text>
              </View>
              <Text style={styles.priceText}>{p.price}</Text>

              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={() => navigation.navigate('Chat', { conversationId: p.id })}
                >
                  <Text style={styles.secondaryButtonText}>Message</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.cardPrimaryButton}
                  activeOpacity={0.85}
                  onPress={() =>
                    navigation.navigate('ProviderProfile', { providerId: p.id, name: p.name })
                  }
                >
                  <Text style={styles.primaryButtonText}>View Profile</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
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
  container: { paddingHorizontal: 20, paddingBottom: 40, flexGrow: 1 },
  pageSubtitle: { fontSize: 14, color: '#555', marginBottom: 18 },

  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  providerName: { fontSize: 17, fontWeight: 'bold', color: NAVY, marginBottom: 4 },
  category: { fontSize: 13, color: '#444' },
  heartButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: { fontSize: 17 },
  detailText: { fontSize: 13, color: '#444', marginBottom: 6 },
  availRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  availText: { fontSize: 13, fontWeight: '700' },
  priceText: { fontSize: 16, fontWeight: 'bold', color: NAVY, marginTop: 4, marginBottom: 16 },

  buttonRow: { flexDirection: 'row' },
  secondaryButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginRight: 10,
  },
  secondaryButtonText: { fontSize: 15, fontWeight: '600', color: NAVY },
  cardPrimaryButton: {
    flex: 1,
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 28,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#ffffff', fontSize: 15, fontWeight: '600' },

  emptyState: { alignItems: 'center', paddingTop: 70, paddingHorizontal: 30 },
  emptyIcon: { fontSize: 44, marginBottom: 14 },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', color: NAVY, marginBottom: 8 },
  emptyText: { fontSize: 14, color: '#64748B', textAlign: 'center', lineHeight: 20, marginBottom: 22 },
});