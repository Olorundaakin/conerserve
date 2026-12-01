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
const MUTED = '#58677D';

const genders = ['Male', 'Female', 'Prefer not to say'];

// Sample content for the design, not real CornerServe data.
const original = {
  name: 'John Doe',
  email: 'johndoe@email.com',
  phone: '+234 800 000 0000',
};

// Types 12031990 and shows 12/03/1990.
const formatDob = (text) => {
  const digits = text.replace(/[^0-9]/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return digits.slice(0, 2) + '/' + digits.slice(2);
  return digits.slice(0, 2) + '/' + digits.slice(2, 4) + '/' + digits.slice(4);
};

const validDob = (value) => {
  if (value === '') return true; // optional
  if (value.length !== 10) return false;
  const [d, m, y] = value.split('/').map((n) => parseInt(n, 10));
  return d >= 1 && d <= 31 && m >= 1 && m <= 12 && y >= 1900 && y <= new Date().getFullYear();
};

export default function ProviderPersonalInfoScreen({ navigation }) {
  const [name, setName] = useState(original.name);
  const [email, setEmail] = useState(original.email);
  const [phone, setPhone] = useState(original.phone);
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [genderOpen, setGenderOpen] = useState(false);

  const emailChanged = email.trim().toLowerCase() !== original.email;
  const phoneChanged = phone.trim() !== original.phone;

  const handlePhoto = () => {
    // Placeholder until photo picking (expo-image-picker) is added.
    Alert.alert('Change Profile Photo', 'Photo upload will be added later.');
  };

  const handleSave = () => {
    if (name.trim() === '') {
      Alert.alert('Name needed', 'Please enter your full name.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      Alert.alert('Check your email', 'Please enter a valid email address.');
      return;
    }
    if (phone.replace(/[^0-9]/g, '').length < 10) {
      Alert.alert('Check your phone number', 'Please enter a valid phone number.');
      return;
    }
    if (!validDob(dob)) {
      Alert.alert('Check your date of birth', 'Please use the format DD/MM/YYYY, or leave it empty.');
      return;
    }

    // A new email or phone number only takes effect after it is verified.
    if (emailChanged || phoneChanged) {
      const what =
        emailChanged && phoneChanged
          ? 'email address and phone number'
          : emailChanged
          ? 'email address'
          : 'phone number';
      Alert.alert(
        'Verify your new ' + what,
        `We will send a verification code to your new ${what}. Your current details stay in use until you verify the new ones.`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Send Code',
            // Real verification will be connected when accounts exist.
            onPress: () =>
              Alert.alert('Verification', 'Verification codes will be connected when accounts are live.'),
          },
        ]
      );
      return;
    }

    Alert.alert('Changes saved', 'Your personal information has been updated.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.pageTitle}>Personal Information</Text>
          <Text style={styles.pageSubtitle}>Manage your personal account details.</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Profile photo */}
        <View style={styles.photoWrap}>
          <TouchableOpacity activeOpacity={0.8} onPress={handlePhoto}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>JD</Text>
            </View>
            <View style={styles.cameraBadge}>
              <Text style={styles.cameraIcon}>📷</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={handlePhoto}>
            <Text style={styles.changePhotoText}>Change Profile Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Personal details */}
        <Text style={styles.sectionTitle}>Personal Details</Text>
        <View style={styles.card}>
          <View style={styles.fieldWrap}>
            <Text style={styles.fieldLabel}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
              placeholderTextColor="#7C8BA1"
            />
          </View>

          <View style={styles.fieldWrap}>
            <Text style={styles.fieldLabel}>Email Address</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="Enter your email address"
              placeholderTextColor="#7C8BA1"
            />
            {emailChanged && (
              <Text style={styles.verifyNote}>
                You will need to verify your new email address.
              </Text>
            )}
          </View>

          <View style={styles.fieldWrap}>
            <Text style={styles.fieldLabel}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholder="Enter your phone number"
              placeholderTextColor="#7C8BA1"
            />
            {phoneChanged && (
              <Text style={styles.verifyNote}>
                You will need to verify your new phone number.
              </Text>
            )}
          </View>

          <View style={styles.fieldWrap}>
            <Text style={styles.fieldLabel}>Date of Birth (optional)</Text>
            <TextInput
              style={styles.input}
              value={dob}
              onChangeText={(t) => setDob(formatDob(t))}
              keyboardType="numeric"
              maxLength={10}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#7C8BA1"
            />
          </View>

          <View style={[styles.fieldWrap, { marginBottom: 0 }]}>
            <Text style={styles.fieldLabel}>Gender (optional)</Text>
            <TouchableOpacity
              style={styles.dropdownField}
              activeOpacity={0.8}
              onPress={() => setGenderOpen((o) => !o)}
            >
              <Text style={gender ? styles.dropdownValue : styles.dropdownPlaceholder}>
                {gender || 'Select gender'}
              </Text>
              <Text style={styles.dropdownArrow}>{genderOpen ? '▲' : '▼'}</Text>
            </TouchableOpacity>

            {genderOpen && (
              <View style={styles.optionsList}>
                {genders.map((g, index) => (
                  <TouchableOpacity
                    key={g}
                    style={[styles.option, index > 0 && styles.optionDivider]}
                    onPress={() => {
                      setGender(g);
                      setGenderOpen(false);
                    }}
                  >
                    <Text style={[styles.optionText, gender === g && styles.optionTextActive]}>
                      {g}
                    </Text>
                    {gender === g && <Text style={styles.optionCheck}>✓</Text>}
                  </TouchableOpacity>
                ))}
                {gender !== '' && (
                  <TouchableOpacity
                    style={[styles.option, styles.optionDivider]}
                    onPress={() => {
                      setGender('');
                      setGenderOpen(false);
                    }}
                  >
                    <Text style={styles.clearText}>Clear</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        </View>

        {/* Privacy note */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>🔒</Text>
          <Text style={styles.noticeText}>
            These details are private. They are not shown on your public provider profile.
          </Text>
        </View>

        {/* Account information */}
        <Text style={styles.sectionTitle}>Account Information</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Account Type</Text>
            <Text style={styles.infoValue}>Service Provider</Text>
          </View>
          <View style={[styles.infoRow, styles.infoDivider]}>
            <Text style={styles.infoLabel}>Member Since</Text>
            <Text style={styles.infoValue}>November 2026</Text>
          </View>
          <View style={[styles.infoRow, styles.infoDivider]}>
            <Text style={styles.infoLabel}>Account Status</Text>
            <Text style={styles.statusActive}>● Active</Text>
          </View>
        </View>

        {/* Save */}
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.85}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save Changes</Text>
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

  photoWrap: {
    alignItems: 'center',
    marginBottom: 26,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: 'bold',
  },
  cameraBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#EAF1FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraIcon: {
    fontSize: 16,
  },
  changePhotoText: {
    fontSize: 14,
    fontWeight: '700',
    color: ACCENT,
    marginTop: 12,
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
    marginBottom: 20,
  },
  fieldWrap: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 14,
    fontSize: 15,
    color: NAVY,
  },
  verifyNote: {
    fontSize: 12,
    fontWeight: '600',
    color: '#b8860b',
    marginTop: 6,
  },

  dropdownField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 14,
  },
  dropdownPlaceholder: {
    fontSize: 15,
    color: '#7C8BA1',
  },
  dropdownValue: {
    fontSize: 15,
    color: NAVY,
    fontWeight: '600',
  },
  dropdownArrow: {
    fontSize: 12,
    color: ACCENT,
  },
  optionsList: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginTop: 8,
    overflow: 'hidden',
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 14,
  },
  optionDivider: {
    borderTopWidth: 1,
    borderTopColor: '#e1e6f0',
  },
  optionText: {
    fontSize: 15,
    color: NAVY,
  },
  optionTextActive: {
    color: ACCENT,
    fontWeight: '700',
  },
  optionCheck: {
    fontSize: 15,
    fontWeight: 'bold',
    color: ACCENT,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '600',
    color: MUTED,
  },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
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
    color: '#444',
    lineHeight: 19,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoDivider: {
    borderTopWidth: 1,
    borderTopColor: '#B8C7DD',
  },
  infoLabel: {
    fontSize: 14,
    color: MUTED,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '700',
    color: NAVY,
  },
  statusActive: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1e8e3e',
  },

  saveButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});