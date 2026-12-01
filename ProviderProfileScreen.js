import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { findProvider } from './providers';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';

const formatNaira = (n) => '₦' + n.toLocaleString('en-NG');

// THE PUBLIC PROVIDER PROFILE: what a customer sees when they tap "View Profile".
// (The provider's own account page is a different screen: ProviderMyProfileScreen.js.)
//
// One screen for every provider. Only the information changes:
//   navigation.navigate('ProviderProfile', { providerId: 'john' })
//   navigation.navigate('ProviderProfile', { name: 'Mike Electrical Services' })
// A provider can also preview their own page the way customers see it:
//   navigation.navigate('ProviderProfile', { providerId: 'john', preview: true })
//
// It only shows public, professional information. Phone, email, identity documents and
// bank details never appear here.
export default function ProviderProfileScreen({ navigation, route }) {
  const params = route?.params ?? {};
  const preview = Boolean(params.preview);
  const provider = findProvider(params);

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Provider Profile</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Preview banner (only when a provider previews their own page) */}
        {preview && (
          <View style={styles.previewBanner}>
            <Text style={styles.previewText}>
              👁️ Preview. This is how customers see your profile.
            </Text>
          </View>
        )}

        {/* Main card */}
        <View style={styles.heroCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{provider.initials}</Text>
          </View>
          <Text style={styles.name}>{provider.name}</Text>
          <Text style={styles.category}>{provider.category}</Text>
          <Text style={styles.detail}>
            ⭐ {provider.rating} ({provider.reviewCount} reviews)
          </Text>
          <Text style={styles.detail}>
            📍 {provider.location} · {provider.distance}
          </Text>
          {provider.availableToday && (
            <View style={styles.availableRow}>
              <View style={styles.greenDot} />
              <Text style={styles.availableText}>Available Today</Text>
            </View>
          )}
        </View>

        {/* About */}
        <Text style={styles.sectionLabel}>ABOUT</Text>
        <View style={styles.whiteCard}>
          <Text style={styles.aboutText}>{provider.about}</Text>
        </View>

        {/* Services */}
        <Text style={styles.sectionLabel}>SERVICES</Text>
        <View style={styles.listCard}>
          {provider.services.map((s, index) => (
            <View key={s.name} style={[styles.serviceRow, index > 0 && styles.divider]}>
              <Text style={styles.serviceName}>{s.name}</Text>
              <Text style={styles.servicePrice}>From {formatNaira(s.price)}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.helperText}>
          These are starting prices. The final price is agreed in the provider's
          quotation before any booking is confirmed.
        </Text>

        {/* Work samples */}
        {provider.workSamples.length > 0 && (
          <>
            <Text style={styles.sectionLabel}>WORK SAMPLES</Text>
            <View style={styles.grid}>
              {provider.workSamples.map((w) => (
                <View key={w.title} style={styles.sampleCard}>
                  <View style={styles.samplePhoto}>
                    <Text style={styles.samplePhotoIcon}>📷</Text>
                  </View>
                  <View style={{ padding: 10 }}>
                    <Text style={styles.sampleTitle} numberOfLines={2}>{w.title}</Text>
                    <Text style={styles.sampleCategory}>{w.category}</Text>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}

        {/* Where and when */}
        <Text style={styles.sectionLabel}>AREAS AND HOURS</Text>
        <View style={styles.whiteCard}>
          <Text style={styles.infoLine}>📍 Serves {provider.areas.join(', ')}</Text>
          <Text style={styles.infoLine}>🚗 {provider.travel}</Text>
          <Text style={[styles.infoLine, { marginBottom: 0 }]}>🕑 {provider.hours}</Text>
        </View>

        {/* Reviews */}
        <Text style={styles.sectionLabel}>REVIEWS</Text>
        {provider.reviews.map((r) => (
          <View key={r.id} style={styles.reviewCard}>
            <View style={styles.reviewTop}>
              <Text style={styles.reviewName}>{r.name}</Text>
              <Text style={styles.reviewStars}>{'⭐'.repeat(r.stars)}</Text>
            </View>
            <Text style={styles.reviewText}>{r.text}</Text>
            <Text style={styles.reviewDate}>{r.date}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Actions */}
      <View style={styles.bottomBar}>
        {preview ? (
          <Text style={styles.previewNote}>
            Customers see the Request Service and Message buttons here.
          </Text>
        ) : (
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('RequestService', { providerId: provider.id })}
            >
              <Text style={styles.primaryButtonText}>Request Service</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Chat', { conversationId: provider.chatId })}
            >
              <Text style={styles.secondaryButtonText}>Message</Text>
            </TouchableOpacity>
          </View>
        )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 14,
  },
  backArrow: {
    fontSize: 22,
    color: '#1a1a1a',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  previewBanner: {
    backgroundColor: '#C9DBF3',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  previewText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#33445f',
    textAlign: 'center',
  },

  heroCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: NAVY,
    textAlign: 'center',
    marginBottom: 4,
  },
  category: {
    fontSize: 14,
    color: MUTED,
    marginBottom: 10,
  },
  detail: {
    fontSize: 14,
    color: '#444',
    marginBottom: 4,
    textAlign: 'center',
  },
  availableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2ecc71',
    marginRight: 6,
  },
  availableText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1e8e3e',
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 10,
  },
  whiteCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
  },
  aboutText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },

  listCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  serviceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: '#B8C7DD',
  },
  serviceName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: NAVY,
    paddingRight: 10,
  },
  servicePrice: {
    fontSize: 14,
    fontWeight: '700',
    color: ACCENT,
  },
  helperText: {
    fontSize: 12,
    color: MUTED,
    lineHeight: 18,
    marginBottom: 24,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sampleCard: {
    width: '48%',
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 14,
  },
  samplePhoto: {
    height: 90,
    backgroundColor: '#B8C7DD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  samplePhotoIcon: {
    fontSize: 24,
  },
  sampleTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: NAVY,
  },
  sampleCategory: {
    fontSize: 12,
    fontWeight: '700',
    color: ACCENT,
    marginTop: 3,
  },

  infoLine: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
    lineHeight: 20,
  },

  reviewCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  reviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  reviewName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: NAVY,
  },
  reviewStars: {
    fontSize: 12,
  },
  reviewText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 21,
    marginBottom: 6,
  },
  reviewDate: {
    fontSize: 12,
    color: MUTED,
  },

  bottomBar: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
    backgroundColor: '#EAF1FC',
    borderTopWidth: 1,
    borderTopColor: '#D3E0F3',
  },
  buttonRow: {
    flexDirection: 'row',
  },
  primaryButton: {
    flex: 1,
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
    marginRight: 10,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: NAVY,
    fontSize: 15,
    fontWeight: '600',
  },
  previewNote: {
    fontSize: 13,
    color: MUTED,
    textAlign: 'center',
    paddingVertical: 8,
  },
});