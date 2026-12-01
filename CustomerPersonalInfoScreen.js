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

const NAVY = '#102345';
const ACCENT = '#0754B8';

const genderOptions = ['Male', 'Female', 'Prefer not to say'];

// Sample content for the design, not real CornerServe data.
const initial = {
  fullName: 'Sarah Johnson',
  dob: '',
  gender: '',
};
const email = 'sarah@email.com';
const phone = '+234 800 000 0000';

const getInitials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export default function CustomerPersonalInfoScreen({ navigation }) {
  const [fullName, setFullName] = useState(initial.fullName);
  const [dob, setDob] = useState(initial.dob);
  const [gender, setGender] = useState(initial.gender);

  const changed =
    fullName !== initial.fullName || dob !== initial.dob || gender !== initial.gender;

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
    if (fullName.trim().length < 2) {
      Alert.alert('Name needed', 'Please enter your full name.');
      return;
    }
    // Placeholder until accounts and the backend exist.
    Alert.alert('Profile updated', 'Your personal information has been saved.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const handleChangePhoto = () => {
    // Placeholder until photo upload (expo-image-picker) is added.
    Alert.alert('Change Photo', 'Photo upload will be added later.');
  };

  const handleChangeContact = (what) => {
    // Email and phone changes must be verified before they take effect.
    Alert.alert(
      `Change ${what}`,
      `We will send a verification code to your new ${what.toLowerCase()} to confirm it is yours. This will be added with the account system.`
    );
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
        <Text style={styles.headerTitle}>Personal Information</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Photo */}
        <View style={styles.photoWrap}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(fullName) || '?'}</Text>
            <View style={styles.cameraBadge}>
              <Text style={styles.cameraIcon}>📷</Text>
            </View>
          </View>
          <TouchableOpacity onPress={handleChangePhoto}>
            <Text style={styles.changePhoto}>Change Profile Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Personal details */}
        <Text style={styles.sectionLabel}>PERSONAL DETAILS</Text>
        <View style={styles.card}>
          <Text style={styles.fieldLabel}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            maxLength={60}
            placeholder="Your full name"
            placeholderTextColor="#94A3B8"
          />

          <Text style={styles.fieldLabel}>Email Address</Text>
          <View style={styles.lockedRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.lockedValue}>{email}</Text>
              <Text style={styles.verifiedText}>✓ Verified</Text>
            </View>
            <TouchableOpacity onPress={() => handleChangeContact('Email')}>
              <Text style={styles.changeLink}>Change</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.fieldLabel}>Phone Number</Text>
          <View style={styles.lockedRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.lockedValue}>{phone}</Text>
              <Text style={styles.verifiedText}>✓ Verified</Text>
            </View>
            <TouchableOpacity onPress={() => handleChangeContact('Phone Number')}>
              <Text style={styles.changeLink}>Change</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.fieldLabel}>Date of Birth (optional)</Text>
          <TextInput
            style={styles.input}
            value={dob}
            onChangeText={setDob}
            keyboardType="numbers-and-punctuation"
            maxLength={10}
            placeholder="DD/MM/YYYY"
            placeholderTextColor="#94A3B8"
          />

          <Text style={styles.fieldLabel}>Gender (optional)</Text>
          <View style={styles.chipRow}>
            {genderOptions.map((opt) => {
              const active = gender === opt;
              return (
                <TouchableOpacity
                  key={opt}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => setGender(active ? '' : opt)}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>{opt}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Account information */}
        <Text style={styles.sectionLabel}>ACCOUNT INFORMATION</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Account Type</Text>
            <Text style={styles.infoValue}>Customer</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Member Since</Text>
            <Text style={styles.infoValue}>November 2026</Text>
          </View>
          <View style={[styles.infoRow, { marginBottom: 0 }]}>
            <Text style={styles.infoLabel}>Account Status</Text>
            <View style={styles.statusChip}>
              <Text style={styles.statusChipText}>Active</Text>
            </View>
          </View>
        </View>

        {/* Privacy notice */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>🔒</Text>
          <Text style={styles.noticeText}>
            Providers only see your name and general area. Your phone number, email,
            date of birth and gender stay private.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={handleSave}
        >
          <Text style={styles.primaryButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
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
  container: { paddingHorizontal: 20, paddingBottom: 40 },

  photoWrap: { alignItems: 'center', marginTop: 8, marginBottom: 26 },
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

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 24,
  },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: '#58677D', marginBottom: 6 },
  input: {
    backgroundColor: '#EAF1FC',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: '#1a1a1a',
    marginBottom: 16,
  },
  lockedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF1FC',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },
  lockedValue: { fontSize: 15, color: '#1a1a1a', marginBottom: 2 },
  verifiedText: { fontSize: 12, fontWeight: '700', color: '#1e8e3e' },
  changeLink: { fontSize: 14, fontWeight: '600', color: ACCENT },

  chipRow: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: {
    backgroundColor: '#EAF1FC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 16,
    marginRight: 10,
    marginBottom: 6,
  },
  chipActive: { backgroundColor: ACCENT, borderColor: ACCENT },
  chipText: { fontSize: 13, fontWeight: '600', color: '#555' },
  chipTextActive: { color: '#ffffff' },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  infoLabel: { fontSize: 14, color: '#58677D' },
  infoValue: { fontSize: 14, fontWeight: '600', color: NAVY },
  statusChip: {
    backgroundColor: '#e6f4ea',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  statusChipText: { fontSize: 12, fontWeight: '700', color: '#1e8e3e' },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
  },
  noticeIcon: { fontSize: 16, marginRight: 10 },
  noticeText: { flex: 1, fontSize: 13, color: '#444', lineHeight: 19 },

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
});