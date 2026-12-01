import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { johnIdentityApproved } from './providerFlags';

const NAVY = '#102345';
const ACCENT = '#0754B8';

const categories = [
  'Plumbing & Maintenance',
  'Electrical',
  'Cleaning',
  'Carpentry',
  'Painting',
  'Hair & Beauty',
  'Other',
];
const experienceOptions = ['Less than 1 year', '1–2 years', '3–5 years', '6–10 years', '10+ years'];
const languageOptions = ['English', 'Yoruba', 'Pidgin', 'Igbo', 'Hausa'];

// Sample content for the design, not real CornerServe data.
const initial = {
  businessName: 'John Plumbing Services',
  category: 'Plumbing & Maintenance',
  headline: 'Reliable plumbing repairs in Akure',
  bio: 'I fix leaking pipes, blocked sinks, water systems and bathroom plumbing. I arrive on time, explain the problem clearly and agree the price before I start.',
  experience: '6–10 years',
  languages: ['English', 'Yoruba'],
};

const BIO_MAX = 400;

export default function ProviderEditProfileScreen({ navigation }) {
  const [businessName, setBusinessName] = useState(initial.businessName);
  const [category, setCategory] = useState(initial.category);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [headline, setHeadline] = useState(initial.headline);
  const [bio, setBio] = useState(initial.bio);
  const [experience, setExperience] = useState(initial.experience);
  const [languages, setLanguages] = useState(initial.languages);

  const changed =
    businessName !== initial.businessName ||
    category !== initial.category ||
    headline !== initial.headline ||
    bio !== initial.bio ||
    experience !== initial.experience ||
    languages.join() !== initial.languages.join();

  const toggleLanguage = (lang) =>
    setLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );

  const handleBack = () => {
    if (!changed) {
      navigation.goBack();
      return;
    }
    Alert.alert('Discard changes?', 'Your changes have not been saved.', [
      { text: 'Keep Editing', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: () => navigation.goBack() },
    ]);
  };

  const handleSave = () => {
    if (businessName.trim() === '') {
      Alert.alert('Business name needed', 'Please enter your business or professional name.');
      return;
    }
    if (bio.trim().length < 20) {
      Alert.alert('Tell customers more', 'Please write at least a couple of sentences about your work.');
      return;
    }
    if (languages.length === 0) {
      Alert.alert('Choose a language', 'Please choose at least one language you speak.');
      return;
    }
    // Placeholder until accounts and the backend exist.
    Alert.alert('Profile updated', 'Your public profile has been saved.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const handleChangePhoto = () => {
    // Placeholder until photo upload (expo-image-picker) is added.
    Alert.alert('Change Photo', 'Photo upload will be added later.');
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageSubtitle}>
          This is what customers see on your public profile.
        </Text>

        {/* Photo */}
        <View style={styles.photoWrap}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JP</Text>
            <View style={styles.cameraBadge}>
              <Text style={styles.cameraIcon}>📷</Text>
            </View>
          </View>
          <TouchableOpacity onPress={handleChangePhoto}>
            <Text style={styles.changePhoto}>Change Profile Photo</Text>
          </TouchableOpacity>
          <Text style={styles.photoHint}>
            Use a clear photo or your business logo.
          </Text>
        </View>

        {/* Business details */}
        <Text style={styles.sectionLabel}>BUSINESS DETAILS</Text>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Business / Professional Name</Text>
          <TextInput
            style={styles.input}
            value={businessName}
            onChangeText={setBusinessName}
            maxLength={60}
            placeholder="e.g. John Plumbing Services"
            placeholderTextColor="#94A3B8"
          />
        </View>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Main Service Category</Text>
          <TouchableOpacity
            style={styles.dropdown}
            activeOpacity={0.7}
            onPress={() => setCategoryOpen(!categoryOpen)}
          >
            <Text style={styles.dropdownText}>{category}</Text>
            <Text style={styles.dropdownArrow}>{categoryOpen ? '▲' : '▼'}</Text>
          </TouchableOpacity>
          {categoryOpen && (
            <View style={styles.dropdownList}>
              {categories.map((c) => (
                <TouchableOpacity
                  key={c}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setCategory(c);
                    setCategoryOpen(false);
                  }}
                >
                  <Text
                    style={[
                      styles.dropdownItemText,
                      c === category && styles.dropdownItemTextActive,
                    ]}
                  >
                    {c}
                  </Text>
                  {c === category && <Text style={styles.tick}>✓</Text>}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.fieldWrap}>
          <Text style={styles.fieldLabel}>Short Headline (optional)</Text>
          <TextInput
            style={styles.input}
            value={headline}
            onChangeText={setHeadline}
            maxLength={80}
            placeholder="e.g. Fast, reliable plumbing in Akure"
            placeholderTextColor="#94A3B8"
          />
          <Text style={styles.counter}>{headline.length}/80</Text>
        </View>

        {/* About */}
        <Text style={styles.sectionLabel}>ABOUT YOU</Text>
        <TextInput
          style={styles.bioInput}
          value={bio}
          onChangeText={setBio}
          maxLength={BIO_MAX}
          multiline
          textAlignVertical="top"
          placeholder="Tell customers about your work, your experience and what makes you reliable."
          placeholderTextColor="#94A3B8"
        />
        <Text style={styles.counter}>{bio.length}/{BIO_MAX}</Text>

        {/* Experience */}
        <Text style={styles.sectionLabel}>YEARS OF EXPERIENCE</Text>
        <View style={styles.chipRow}>
          {experienceOptions.map((opt) => {
            const active = experience === opt;
            return (
              <TouchableOpacity
                key={opt}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setExperience(opt)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{opt}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Languages */}
        <Text style={styles.sectionLabel}>LANGUAGES YOU SPEAK</Text>
        <View style={styles.chipRow}>
          {languageOptions.map((lang) => {
            const active = languages.includes(lang);
            return (
              <TouchableOpacity
                key={lang}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => toggleLanguage(lang)}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{lang}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Notices */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.noticeText}>
              Your phone number, email and date of birth are private. Manage them in
              Personal Information.
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('ProviderPersonalInfo')}>
              <Text style={styles.noticeLink}>Open Personal Information →</Text>
            </TouchableOpacity>
          </View>
        </View>

        {johnIdentityApproved && (
          <View style={styles.noticeCard}>
            <Text style={styles.noticeIcon}>✓</Text>
            <Text style={[styles.noticeText, { flex: 1 }]}>
              Your Verified Provider badge is linked to your approved identity. If you
              change your business name, CornerServe may need to review it again.
            </Text>
          </View>
        )}

        {/* Buttons */}
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={handleSave}
        >
          <Text style={styles.primaryButtonText}>Save Changes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={handleBack}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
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
    paddingBottom: 12,
  },
  backArrow: { fontSize: 22, color: '#1a1a1a' },
  headerTitle: { fontSize: 17, fontWeight: 'bold', color: NAVY },
  container: { paddingHorizontal: 20, paddingBottom: 40 },
  pageSubtitle: { fontSize: 14, color: '#555', marginBottom: 20 },

  photoWrap: { alignItems: 'center', marginBottom: 28 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: { color: '#ffffff', fontSize: 32, fontWeight: 'bold' },
  cameraBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#EAF1FC',
  },
  cameraIcon: { fontSize: 14 },
  changePhoto: { fontSize: 14, fontWeight: '600', color: ACCENT },
  photoHint: { fontSize: 12, color: '#64748B', marginTop: 4 },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 12,
  },
  fieldWrap: { marginBottom: 16 },
  fieldLabel: { fontSize: 14, fontWeight: '600', color: NAVY, marginBottom: 6 },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e1e6f0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: '#1a1a1a',
  },
  counter: { fontSize: 11, color: '#64748B', textAlign: 'right', marginTop: 4 },

  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e1e6f0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  dropdownText: { fontSize: 15, color: '#1a1a1a' },
  dropdownArrow: { fontSize: 11, color: '#64748B' },
  dropdownList: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e1e6f0',
    borderRadius: 12,
    marginTop: 6,
    overflow: 'hidden',
  },
  dropdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EAF1FC',
  },
  dropdownItemText: { fontSize: 14, color: '#444' },
  dropdownItemTextActive: { color: ACCENT, fontWeight: '700' },
  tick: { fontSize: 14, color: ACCENT, fontWeight: 'bold' },

  bioInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e1e6f0',
    borderRadius: 12,
    padding: 14,
    height: 130,
    fontSize: 14,
    color: '#1a1a1a',
  },

  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  chip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 16,
    marginRight: 10,
    marginBottom: 10,
  },
  chipActive: { backgroundColor: ACCENT, borderColor: ACCENT },
  chipText: { fontSize: 13, fontWeight: '600', color: '#555' },
  chipTextActive: { color: '#ffffff' },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  noticeIcon: { fontSize: 16, marginRight: 10 },
  noticeText: { fontSize: 13, color: '#444', lineHeight: 19 },
  noticeLink: { fontSize: 13, fontWeight: '600', color: ACCENT, marginTop: 6 },

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 14,
  },
  primaryButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  cancelButton: { alignItems: 'center', paddingVertical: 8 },
  cancelText: { fontSize: 15, fontWeight: '600', color: '#64748B' },
});