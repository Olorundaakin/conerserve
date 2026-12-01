import React, { useState, useRef, useEffect } from 'react';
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
import { useAccountMode, isOwnListing } from './accountMode';
import SearchBar from './SearchBar';
import FilterSheet from './FilterSheet';

const NAVY = '#102345';
const ACCENT = '#0754B8';

const allCategories = [
  { name: 'Plumbing', icon: '🔧' },
  { name: 'Electrical', icon: '⚡' },
  { name: 'Cleaning', icon: '🧹' },
  { name: 'Technology', icon: '💻' },
  { name: 'Beauty', icon: '💇' },
  { name: 'Photography', icon: '📸' },
  { name: 'Barber', icon: '✂️' },
  { name: 'Carpentry', icon: '🪚' },
  { name: 'Painting', icon: '🎨' },
  { name: 'Catering', icon: '🍲' },
  { name: 'Tailoring', icon: '🧵' },
  { name: 'Car Repair', icon: '🚗' },
  // Home and building
  { name: 'Generator Repair', icon: '⚙️' },
  { name: 'AC & Refrigeration', icon: '❄️' },
  { name: 'Welding', icon: '🔥' },
  { name: 'Bricklaying', icon: '🧱' },
  { name: 'Tiling', icon: '🔲' },
  { name: 'POP & Ceiling', icon: '🏠' },
  { name: 'Roofing', icon: '🏘️' },
  { name: 'Doors & Windows', icon: '🚪' },
  { name: 'Furniture Making', icon: '🛋️' },
  { name: 'Upholstery', icon: '🛏️' },
  { name: 'Curtains & Blinds', icon: '🖼️' },
  { name: 'Interior Design', icon: '🏡' },
  { name: 'Borehole & Water Tanks', icon: '💧' },
  { name: 'Pest Control', icon: '🐜' },
  { name: 'Gardening', icon: '🌿' },
  { name: 'Security & CCTV', icon: '📹' },
  { name: 'DSTV & Satellite', icon: '📡' },
  { name: 'Solar & Inverter', icon: '☀️' },
  // Cleaning and errands
  { name: 'Laundry & Dry Cleaning', icon: '🧺' },
  { name: 'Moving & Delivery', icon: '🚚' },
  { name: 'Errands & Dispatch', icon: '🛵' },
  // Tech and creative
  { name: 'Phone Repair', icon: '📱' },
  { name: 'Computer Repair', icon: '🖥️' },
  { name: 'Graphic Design', icon: '🖌️' },
  { name: 'Web & App Development', icon: '🌐' },
  { name: 'Printing & Branding', icon: '🖨️' },
  { name: 'Videography', icon: '🎥' },
  // Events and food
  { name: 'Event Planning', icon: '🎉' },
  { name: 'DJ & Music', icon: '🎧' },
  { name: 'MC & Hosting', icon: '🎤' },
  { name: 'Baking & Cakes', icon: '🎂' },
  { name: 'Private Chef', icon: '👨‍🍳' },
  // Beauty and wellness
  { name: 'Makeup Artist', icon: '💄' },
  { name: 'Hair Braiding', icon: '💁' },
  { name: 'Nails & Pedicure', icon: '💅' },
  { name: 'Massage & Spa', icon: '💆' },
  { name: 'Fitness Training', icon: '🏋️' },
  { name: 'Yoga & Wellness', icon: '🧘' },
  // Learning
  { name: 'Tutoring', icon: '📚' },
  { name: 'Language Lessons', icon: '🗣️' },
  { name: 'Music Lessons', icon: '🎹' },
  { name: 'Driving Lessons', icon: '🚘' },
  // Vehicles
  { name: 'Car Wash', icon: '🚿' },
  { name: 'Tyres & Vulcanizing', icon: '🔩' },
  { name: 'Motorcycle Repair', icon: '🏍️' },
  // Care and professional
  { name: 'Babysitting', icon: '👶' },
  { name: 'Elderly Care', icon: '👵' },
  { name: 'Pet Care', icon: '🐕' },
  { name: 'Legal & Documents', icon: '⚖️' },
  { name: 'Accounting & Tax', icon: '🧮' },
];
const FIRST_COUNT = 6;

const startingPrice = (p) => Math.min(...p.services.map((s) => s.price));
const iconFor = (p) => {
  const match = allCategories.find((c) => p.category.toLowerCase().includes(c.name.toLowerCase()));
  return match ? match.icon : '🛠️';
};

export default function ExploreScreen({ navigation, route }) {
  const { city } = useLocation();
  const account = useAccountMode();
  const scrollRef = useRef(null);
  const [resultsY, setResultsY] = useState(0);

  // The Home screen can open Explore with a category, a search, or "see all"
  const params = route?.params ?? {};
  const [query, setQuery] = useState(params.query ?? '');
  const [selectedCategory, setSelectedCategory] = useState(params.category ?? null);
  const [showAll, setShowAll] = useState(!!params.showAll);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState(null); // null | 'nearby' | 'rating' | 'price'
  const [filtersOpen, setFiltersOpen] = useState(!!params.openFilters);

  // If Explore is already open and Home sends something new, follow it
  useEffect(() => {
    if (params.category !== undefined) setSelectedCategory(params.category);
    if (params.query !== undefined) setQuery(params.query);
    if (params.showAll) setShowAll(true);
    if (params.openFilters) setFiltersOpen(true);
  }, [params.category, params.query, params.showAll, params.openFilters]);

  const visibleCategories = showAll ? allCategories : allCategories.slice(0, FIRST_COUNT);

  const scrollToResults = () => {
    setTimeout(() => {
      scrollRef.current?.scrollTo({ y: Math.max(resultsY - 10, 0), animated: true });
    }, 50);
  };

  const handleCategory = (name) => {
    setSelectedCategory((prev) => (prev === name ? null : name));
    if (selectedCategory !== name) scrollToResults();
  };

  const toggleSort = (key) => setSortBy((prev) => (prev === key ? null : key));

  // Work out what to show
  const text = query.trim().toLowerCase();
  // Your own listing never shows up for you as a customer
  let list = Object.values(providers).filter(
    (p) =>
      p.location.toLowerCase().startsWith(city.toLowerCase()) &&
      !isOwnListing(account, p.id)
  );
  if (selectedCategory && !text) {
    const c = selectedCategory.toLowerCase();
    list = list.filter(
      (p) =>
        p.category.toLowerCase().includes(c) ||
        p.services.some((s) => s.name.toLowerCase().includes(c))
    );
  }
  if (text) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(text) ||
        p.category.toLowerCase().includes(text) ||
        p.services.some((s) => s.name.toLowerCase().includes(text))
    );
  }
  if (availableOnly) list = list.filter((p) => p.availableToday);
  if (sortBy === 'nearby') list = [...list].sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
  if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
  if (sortBy === 'price') list = [...list].sort((a, b) => startingPrice(a) - startingPrice(b));

  const filtersActive = !!selectedCategory || !!text || availableOnly || !!sortBy;
  const clearAll = () => {
    setSelectedCategory(null);
    setQuery('');
    setAvailableOnly(false);
    setSortBy(null);
  };

  const filterChips = [
    { key: 'nearby', label: 'Nearby', active: sortBy === 'nearby', onPress: () => toggleSort('nearby') },
    { key: 'available', label: 'Available Today', active: availableOnly, onPress: () => setAvailableOnly(!availableOnly) },
    { key: 'rating', label: 'Top Rated', active: sortBy === 'rating', onPress: () => toggleSort('rating') },
    { key: 'price', label: sortBy === 'price' ? 'Price: Low to High' : 'Price', active: sortBy === 'price', onPress: () => toggleSort('price') },
  ];

  return (
    <View style={styles.screen}>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.pageTitle}>Find a Service</Text>
        <Text style={styles.pageSubtitle}>Discover trusted professionals near you.</Text>

        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search services or professionals"
          onFilterPress={() => setFiltersOpen(true)}
          filterActive={!!sortBy || availableOnly}
        />

        {text === '' && (
          <>
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Browse Categories</Text>
          <TouchableOpacity onPress={() => setShowAll(!showAll)}>
            <Text style={styles.seeAllText}>{showAll ? 'Show Less' : 'See All'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.categoryGrid}>
          {visibleCategories.map((cat) => {
            const active = selectedCategory === cat.name;
            return (
              <TouchableOpacity
                key={cat.name}
                style={[styles.categoryCard, active && styles.categoryCardActive]}
                activeOpacity={0.8}
                onPress={() => handleCategory(cat.name)}
              >
                <Text style={styles.categoryIcon}>{cat.icon}</Text>
                <Text
                  style={[styles.categoryLabel, active && styles.categoryLabelActive]}
                  numberOfLines={2}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

            {showAll && (
              <TouchableOpacity
                style={styles.showLessButton}
                onPress={() => {
                  setShowAll(false);
                  scrollRef.current?.scrollTo({ y: 0, animated: true });
                }}
              >
                <Text style={styles.showLessText}>Show Less</Text>
              </TouchableOpacity>
            )}
          </>
        )}

        <View onLayout={(e) => setResultsY(e.nativeEvent.layout.y)}>
          <Text style={styles.sectionTitle}>
            {text !== ''
              ? `Results for "${query.trim()}"`
              : selectedCategory
              ? `${selectedCategory} Providers`
              : 'Service Providers'}
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterRow}
          >
            {filterChips.map((chip) => (
              <TouchableOpacity
                key={chip.key}
                style={[styles.filterChip, chip.active && styles.filterChipActive]}
                onPress={chip.onPress}
              >
                <Text style={[styles.filterText, chip.active && styles.filterTextActive]}>
                  {chip.active ? '✓ ' : ''}{chip.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.resultsRow}>
            <Text style={styles.resultsText}>
              {list.length} {list.length === 1 ? 'provider' : 'providers'} in {city}
            </Text>
            {filtersActive && (
              <TouchableOpacity onPress={clearAll}>
                <Text style={styles.seeAllText}>Clear all</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {list.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>
              {city !== 'Akure' ? "We're starting in Akure" : 'No providers found'}
            </Text>
            <Text style={styles.emptyText}>
              {city !== 'Akure'
                ? `There are no providers in ${city} yet. Change your location to Akure to see who's available.`
                : 'Try a different category or search, or clear your filters.'}
            </Text>
            {filtersActive && city === 'Akure' && (
              <TouchableOpacity style={styles.emptyButton} onPress={clearAll}>
                <Text style={styles.emptyButtonText}>Clear Filters</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          list.map((p) => (
            <View key={p.id} style={styles.providerCard}>
              <Text style={styles.providerName}>{p.name}</Text>
              <Text style={styles.providerCategory}>{iconFor(p)} {p.category}</Text>
              <Text style={styles.providerRating}>⭐ {p.rating} · {p.reviewCount} reviews</Text>
              <Text style={styles.providerServices} numberOfLines={1}>
                {p.services.map((s) => s.name).join(' · ')}
              </Text>
              <View style={styles.providerMetaRow}>
                <Text style={styles.providerDistance}>📍 {p.distance}</Text>
                {p.availableToday && (
                  <View style={styles.availableRow}>
                    <View style={styles.greenDot} />
                    <Text style={styles.availableText}>Available Today</Text>
                  </View>
                )}
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.providerPrice}>
                  From ₦{startingPrice(p).toLocaleString('en-NG')}
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('ProviderProfile', { providerId: p.id })}
                >
                  <Text style={styles.viewProfileLink}>View Profile →</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

      </ScrollView>

      <FilterSheet
        visible={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        sortBy={sortBy}
        onSortChange={setSortBy}
        availableOnly={availableOnly}
        onAvailableChange={setAvailableOnly}
      />

      {/* Bottom tab bar — Explore is active on this screen */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => navigation.replace('CustomerHome')}
        >
          <Text style={styles.tabIcon}>🏠</Text>
          <Text style={styles.tabLabel}>Home</Text>
        </TouchableOpacity>
        <View style={styles.tabItem}>
          <Text style={styles.tabIconActive}>🔍</Text>
          <Text style={styles.tabLabelActive}>Explore</Text>
        </View>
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
  pageTitle: { fontSize: 22, fontWeight: 'bold', color: NAVY, marginBottom: 4 },
  pageSubtitle: { fontSize: 14, color: '#555', marginBottom: 16 },

  searchWrap: { marginBottom: 24, justifyContent: 'center' },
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

  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: NAVY },
  seeAllText: { fontSize: 13, color: ACCENT, fontWeight: '600' },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  categoryCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
    borderRadius: 14,
    minHeight: 96,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  categoryCardActive: { backgroundColor: ACCENT },
  categoryIcon: { fontSize: 24, marginBottom: 8 },
  categoryLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: NAVY,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  categoryLabelActive: { color: '#ffffff' },

  showLessButton: {
    backgroundColor: '#DCE7F5',
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: -6,
    marginBottom: 24,
  },
  showLessText: { fontSize: 14, fontWeight: '700', color: NAVY },

  filterRow: { marginTop: 12, marginBottom: 12 },
  filterChip: {
    backgroundColor: ACCENT,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 10,
  },
  filterChipActive: { backgroundColor: '#CBD5E1' },
  filterText: { fontSize: 13, fontWeight: '600', color: '#ffffff' },
  filterTextActive: { color: NAVY },
  resultsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  resultsText: { fontSize: 13, color: '#58677D' },

  providerCard: {
    backgroundColor: '#ffffff',
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  providerName: { fontSize: 17, fontWeight: 'bold', color: NAVY, marginBottom: 4 },
  providerCategory: { fontSize: 13, color: '#444', marginBottom: 6 },
  providerRating: { fontSize: 13, color: '#444', marginBottom: 6 },
  providerServices: { fontSize: 12, color: '#58677D', marginBottom: 10 },
  providerMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  providerPrice: { fontSize: 15, fontWeight: 'bold', color: NAVY },
  viewProfileLink: { fontSize: 14, fontWeight: '600', color: ACCENT },

  emptyCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  emptyIcon: { fontSize: 34, marginBottom: 8 },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: NAVY, marginBottom: 6 },
  emptyText: { fontSize: 13, color: '#58677D', textAlign: 'center', lineHeight: 19 },
  emptyButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 16,
  },
  emptyButtonText: { color: '#ffffff', fontSize: 14, fontWeight: '600' },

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