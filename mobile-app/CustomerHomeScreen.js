import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { providers } from './providers';
import { useLocation } from './customerPrefs';
import ModeSwitchButton from './ModeSwitchButton';
import SearchBar from './SearchBar';
import { useAccountMode, isOwnListing } from './accountMode';

const NAVY = '#102345';
const ACCENT = '#0754B8';

const services = ['Plumbing', 'Electrical', 'Cleaning', 'Barber'];

const startingPrice = (p) => Math.min(...p.services.map((s) => s.price));

export default function CustomerHomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const { city, state } = useLocation();
  const account = useAccountMode();

  // The two nearest providers in the chosen city
  const nearby = Object.values(providers)
    .filter(
      (p) =>
        p.location.toLowerCase().startsWith(city.toLowerCase()) &&
        !isOwnListing(account, p.id)
    )
    .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
    .slice(0, 2);

  // Providers that match what is being typed, shown straight away under the search bar
  const text = query.trim().toLowerCase();
  const matches =
    text === ''
      ? []
      : Object.values(providers).filter(
          (p) =>
            p.location.toLowerCase().startsWith(city.toLowerCase()) &&
            !isOwnListing(account, p.id) &&
            (p.name.toLowerCase().includes(text) ||
              p.category.toLowerCase().includes(text) ||
              p.services.some((s) => s.name.toLowerCase().includes(text)))
        );

  // Tabs use replace, so Explore opens in place of Home like the tab bar does
  const openExplore = (params) => navigation.replace('Explore', params);

  const handleSearch = () => {
    if (query.trim() !== '') openExplore({ query: query.trim() });
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.headerRow}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={styles.greeting}>👋 Good morning, Sarah</Text>
            <Text style={styles.greetingSubtitle}>What service do you need today?</Text>
          </View>
          <ModeSwitchButton navigation={navigation} />
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationText}>📍 {city}, {state}</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ChooseLocation')}>
            <Text style={styles.linkText}>Change</Text>
          </TouchableOpacity>
        </View>

        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search for a service..."
          onSubmit={handleSearch}
          onFilterPress={() => openExplore({ openFilters: true })}
        />

        {text !== '' ? (
          <View>
            <Text style={styles.sectionTitle}>Results for "{query.trim()}"</Text>

            {matches.length === 0 ? (
              <View style={styles.providerCard}>
                <Text style={styles.emptyTitle}>No providers found</Text>
                <Text style={styles.emptyText}>
                  {city !== 'Akure'
                    ? `There are no providers in ${city} yet. Choose Akure to see who's available.`
                    : 'Try a different name or service.'}
                </Text>
              </View>
            ) : (
              <>
                {matches.slice(0, 5).map((p) => (
                  <TouchableOpacity
                    key={p.id}
                    style={styles.resultRow}
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('ProviderProfile', { providerId: p.id })}
                  >
                    <View style={styles.resultAvatar}>
                      <Text style={styles.resultAvatarText}>{p.initials}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.resultName}>{p.name}</Text>
                      <Text style={styles.resultSub}>
                        {p.category} · ⭐ {p.rating} · {p.distance}
                      </Text>
                    </View>
                    <Text style={styles.resultArrow}>›</Text>
                  </TouchableOpacity>
                ))}
              </>
            )}

            <TouchableOpacity onPress={handleSearch}>
              <Text style={styles.searchAllLink}>See all results in Explore →</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Popular Services</Text>
          <TouchableOpacity onPress={() => openExplore({ showAll: true })}>
            <Text style={styles.linkText}>See All</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.chipsRow}>
          {services.map((service) => (
            <TouchableOpacity
              key={service}
              style={styles.chip}
              activeOpacity={0.85}
              onPress={() => openExplore({ category: service })}
            >
              <Text style={styles.chipText} numberOfLines={1}>{service}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Nearby Service Providers</Text>

        {nearby.length === 0 ? (
          <View style={styles.providerCard}>
            <Text style={styles.emptyTitle}>We're starting in Akure</Text>
            <Text style={styles.emptyText}>
              There are no providers in {city} yet. Choose Akure to see who's available.
            </Text>
          </View>
        ) : (
          nearby.map((p) => (
            <View key={p.id} style={styles.providerCard}>
              <View style={styles.providerAvatar}>
                <Text style={styles.providerAvatarText}>{p.initials}</Text>
              </View>
              <Text style={styles.providerName}>{p.name}</Text>
              <Text style={styles.providerRating}>
                ⭐ {p.rating} ({p.reviewCount} reviews)
              </Text>
              <View style={styles.providerMetaRow}>
                <Text style={styles.providerDistance}>📍 {p.distance}</Text>
                {p.availableToday && (
                  <View style={styles.availableRow}>
                    <View style={styles.greenDot} />
                    <Text style={styles.availableText}>Available</Text>
                  </View>
                )}
              </View>
              <Text style={styles.providerPrice}>From ₦{startingPrice(p).toLocaleString('en-NG')}</Text>

              <TouchableOpacity
                style={styles.viewProfileButton}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('ProviderProfile', { providerId: p.id })}
              >
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
          </>
        )}

      </ScrollView>

      {/* Bottom tab bar */}
      <View style={styles.tabBar}>
        <View style={styles.tabItem}>
          <Text style={styles.tabIconActive}>🏠</Text>
          <Text style={styles.tabLabelActive}>Home</Text>
        </View>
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
          <Text style={styles.tabIcon}>📅</Text>
          <Text style={styles.tabLabel}>Booking</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('Messages')}
        >
          <Text style={styles.tabIcon}>💬</Text>
          <Text style={styles.tabLabel}>Message</Text>
        </TouchableOpacity>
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
  container: { padding: 20, paddingTop: 60, paddingBottom: 20 },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start' },
  greeting: { fontSize: 22, fontWeight: 'bold', color: NAVY, marginBottom: 4 },
  greetingSubtitle: { fontSize: 14, color: '#555', marginBottom: 16 },
  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationText: { fontSize: 14, color: '#333' },
  linkText: { fontSize: 13, color: ACCENT, fontWeight: '600' },
  searchBar: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 14,
    marginBottom: 24,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: NAVY, marginBottom: 12 },
  chipsRow: { flexDirection: 'row', gap: 8, marginBottom: 24 },
  chip: {
    flex: 1,
    backgroundColor: ACCENT,
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  chipText: { fontSize: 12, fontWeight: '600', color: '#ffffff' },

  providerCard: {
    backgroundColor: '#ffffff',
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  providerAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  providerAvatarText: { fontSize: 24, fontWeight: 'bold', color: '#ffffff' },
  providerName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
    textAlign: 'center',
  },
  providerRating: { fontSize: 13, color: '#444', marginBottom: 12, textAlign: 'center' },
  providerMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 10,
  },
  providerDistance: { fontSize: 13, color: '#444' },
  availableRow: { flexDirection: 'row', alignItems: 'center' },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2ecc71',
    marginRight: 6,
  },
  availableText: { fontSize: 13, color: '#1e8e3e', fontWeight: '600' },
  providerPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 14,
    textAlign: 'center',
  },
  viewProfileButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    width: '100%',
  },
  viewProfileText: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: NAVY, marginBottom: 6 },
  emptyText: { fontSize: 13, color: '#58677D', textAlign: 'center', lineHeight: 19 },

  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  resultAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  resultAvatarText: { fontSize: 15, fontWeight: 'bold', color: '#ffffff' },
  resultName: { fontSize: 15, fontWeight: 'bold', color: NAVY, marginBottom: 2 },
  resultSub: { fontSize: 12, color: '#58677D' },
  resultArrow: { fontSize: 22, color: ACCENT, marginLeft: 8 },
  searchAllLink: {
    fontSize: 14,
    fontWeight: '600',
    color: ACCENT,
    textAlign: 'center',
    paddingVertical: 12,
  },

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