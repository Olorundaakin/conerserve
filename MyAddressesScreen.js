import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const DECLINE_RED = '#DC4545';

const labelOptions = ['Home', 'Work', 'Other'];
const stateOptions = ['Ondo State', 'Osun State', 'Lagos State', 'Oyo State', 'Ogun State', 'Ekiti State'];

// Sample content for the design, not real CornerServe data.
const sampleAddresses = [
  {
    id: '1',
    label: 'Home',
    street: '12 Oba Adesida Road',
    area: 'Alagbaka',
    city: 'Akure',
    state: 'Ondo State',
    landmark: 'Opposite the blue gate',
    isDefault: true,
  },
  {
    id: '2',
    label: 'Work',
    street: '5 FUTA South Gate Road',
    area: 'FUTA Area',
    city: 'Akure',
    state: 'Ondo State',
    landmark: '',
    isDefault: false,
  },
];

const emptyForm = {
  id: null,
  label: 'Home',
  street: '',
  area: '',
  city: 'Akure',
  state: 'Ondo State',
  landmark: '',
  isDefault: false,
};

export default function MyAddressesScreen({ navigation }) {
  const [addresses, setAddresses] = useState(sampleAddresses);
  const [editing, setEditing] = useState(false); // false = list, true = add/edit form
  const [form, setForm] = useState(emptyForm);
  const [stateOpen, setStateOpen] = useState(false);

  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const openAdd = () => {
    setForm({ ...emptyForm, isDefault: addresses.length === 0 });
    setStateOpen(false);
    setEditing(true);
  };

  const openEdit = (address) => {
    setForm(address);
    setStateOpen(false);
    setEditing(true);
  };

  const handleSave = () => {
    if (form.street.trim() === '' || form.area.trim() === '') {
      Alert.alert('Address incomplete', 'Please enter the street address and the area.');
      return;
    }
    setAddresses((prev) => {
      // Only one address can be the default
      let next = form.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : [...prev];
      if (form.id) {
        next = next.map((a) => (a.id === form.id ? form : a));
      } else {
        next = [...next, { ...form, id: Date.now().toString() }];
      }
      if (!next.some((a) => a.isDefault) && next.length > 0) {
        next[0] = { ...next[0], isDefault: true };
      }
      return next;
    });
    setEditing(false);
  };

  const handleDelete = (address) => {
    Alert.alert('Remove this address?', `${address.label} will be removed from your saved addresses.`, [
      { text: 'Keep', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () =>
          setAddresses((prev) => {
            const next = prev.filter((a) => a.id !== address.id);
            if (address.isDefault && next.length > 0) {
              next[0] = { ...next[0], isDefault: true };
            }
            return next;
          }),
      },
    ]);
  };

  const makeDefault = (address) =>
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === address.id })));

  const handleBack = () => {
    if (editing) {
      setEditing(false);
    } else {
      navigation.goBack();
    }
  };

  const handleUseLocation = () => {
    // Placeholder until location permission (expo-location) is added.
    Alert.alert('Use Current Location', 'Location detection will be added later.');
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
        <Text style={styles.headerTitle}>
          {editing ? (form.id ? 'Edit Address' : 'Add Address') : 'My Addresses'}
        </Text>
        {editing ? (
          <View style={{ width: 40 }} />
        ) : (
          <TouchableOpacity onPress={openAdd}>
            <Text style={styles.addLink}>+ Add</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {!editing ? (
          <>
            <Text style={styles.pageSubtitle}>
              Save the places where you usually need services.
            </Text>

            {addresses.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>📍</Text>
                <Text style={styles.emptyTitle}>No Saved Addresses</Text>
                <Text style={styles.emptyText}>
                  Add an address so booking a service takes just a few taps.
                </Text>
                <TouchableOpacity style={styles.primaryButton} onPress={openAdd}>
                  <Text style={styles.primaryButtonText}>Add New Address</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                {addresses.map((a) => (
                  <View key={a.id} style={styles.card}>
                    <View style={styles.cardTop}>
                      <Text style={styles.cardLabel}>
                        {a.label === 'Home' ? '🏠' : a.label === 'Work' ? '🏢' : '📍'} {a.label}
                      </Text>
                      {a.isDefault && (
                        <View style={styles.defaultChip}>
                          <Text style={styles.defaultChipText}>Default</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.addressText}>{a.street}</Text>
                    <Text style={styles.addressText}>
                      {a.area}, {a.city}, {a.state}
                    </Text>
                    {!!a.landmark && <Text style={styles.landmarkText}>📌 {a.landmark}</Text>}

                    <View style={styles.actionsRow}>
                      <TouchableOpacity onPress={() => openEdit(a)}>
                        <Text style={styles.actionLink}>Edit</Text>
                      </TouchableOpacity>
                      {!a.isDefault && (
                        <TouchableOpacity onPress={() => makeDefault(a)}>
                          <Text style={styles.actionLink}>Set as Default</Text>
                        </TouchableOpacity>
                      )}
                      <TouchableOpacity onPress={() => handleDelete(a)}>
                        <Text style={[styles.actionLink, { color: DECLINE_RED }]}>Remove</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ))}

                <TouchableOpacity style={styles.primaryButton} activeOpacity={0.85} onPress={openAdd}>
                  <Text style={styles.primaryButtonText}>+ Add New Address</Text>
                </TouchableOpacity>
              </>
            )}

            <View style={styles.noticeCard}>
              <Text style={styles.noticeIcon}>🔒</Text>
              <Text style={styles.noticeText}>
                Providers only see the general area on a request. Your exact address is
                shared only after you confirm a booking.
              </Text>
            </View>
          </>
        ) : (
          <>
            <TouchableOpacity style={styles.locationButton} onPress={handleUseLocation}>
              <Text style={styles.locationButtonText}>📍 Use Current Location</Text>
            </TouchableOpacity>

            <Text style={styles.sectionLabel}>ADDRESS LABEL</Text>
            <View style={styles.chipRow}>
              {labelOptions.map((opt) => {
                const active = form.label === opt;
                return (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => setField('label', opt)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>{opt}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.sectionLabel}>ADDRESS DETAILS</Text>
            <View style={styles.formCard}>
              <Text style={styles.fieldLabel}>Street Address</Text>
              <TextInput
                style={styles.input}
                value={form.street}
                onChangeText={(t) => setField('street', t)}
                placeholder="House number and street"
                placeholderTextColor="#94A3B8"
              />

              <Text style={styles.fieldLabel}>Area / Neighbourhood</Text>
              <TextInput
                style={styles.input}
                value={form.area}
                onChangeText={(t) => setField('area', t)}
                placeholder="e.g. Alagbaka"
                placeholderTextColor="#94A3B8"
              />

              <Text style={styles.fieldLabel}>City</Text>
              <TextInput
                style={styles.input}
                value={form.city}
                onChangeText={(t) => setField('city', t)}
                placeholder="e.g. Akure"
                placeholderTextColor="#94A3B8"
              />

              <Text style={styles.fieldLabel}>State</Text>
              <TouchableOpacity
                style={styles.dropdown}
                activeOpacity={0.7}
                onPress={() => setStateOpen(!stateOpen)}
              >
                <Text style={styles.dropdownText}>{form.state}</Text>
                <Text style={styles.dropdownArrow}>{stateOpen ? '▲' : '▼'}</Text>
              </TouchableOpacity>
              {stateOpen && (
                <View style={styles.dropdownList}>
                  {stateOptions.map((s) => (
                    <TouchableOpacity
                      key={s}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setField('state', s);
                        setStateOpen(false);
                      }}
                    >
                      <Text
                        style={[
                          styles.dropdownItemText,
                          s === form.state && styles.dropdownItemTextActive,
                        ]}
                      >
                        {s}
                      </Text>
                      {s === form.state && <Text style={styles.tick}>✓</Text>}
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              <Text style={[styles.fieldLabel, { marginTop: 16 }]}>Landmark / Directions (optional)</Text>
              <TextInput
                style={[styles.input, { marginBottom: 0 }]}
                value={form.landmark}
                onChangeText={(t) => setField('landmark', t)}
                placeholder="e.g. Opposite the blue gate"
                placeholderTextColor="#94A3B8"
              />
            </View>

            <View style={styles.defaultRow}>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={styles.defaultTitle}>Set as default address</Text>
                <Text style={styles.defaultSub}>Used first when you request a service.</Text>
              </View>
              <Switch
                value={form.isDefault}
                onValueChange={(v) => setField('isDefault', v)}
                trackColor={{ false: '#B8C4D6', true: ACCENT }}
                thumbColor="#ffffff"
              />
            </View>

            <TouchableOpacity style={styles.primaryButton} activeOpacity={0.85} onPress={handleSave}>
              <Text style={styles.primaryButtonText}>Save Address</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={() => setEditing(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </>
        )}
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
  addLink: { fontSize: 15, fontWeight: '700', color: ACCENT },
  container: { paddingHorizontal: 20, paddingBottom: 40 },
  pageSubtitle: { fontSize: 14, color: '#555', marginBottom: 18 },

  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardLabel: { fontSize: 16, fontWeight: 'bold', color: NAVY },
  defaultChip: {
    backgroundColor: ACCENT,
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  defaultChipText: { fontSize: 11, fontWeight: '700', color: '#ffffff' },
  addressText: { fontSize: 14, color: '#444', marginBottom: 2 },
  landmarkText: { fontSize: 13, color: '#58677D', marginTop: 6 },
  actionsRow: {
    flexDirection: 'row',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#CBD5E1',
  },
  actionLink: { fontSize: 13, fontWeight: '700', color: ACCENT, marginRight: 20 },

  emptyState: { alignItems: 'center', paddingTop: 40, paddingHorizontal: 20, marginBottom: 10 },
  emptyIcon: { fontSize: 40, marginBottom: 12 },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: NAVY, marginBottom: 8 },
  emptyText: { fontSize: 14, color: '#64748B', textAlign: 'center', lineHeight: 20, marginBottom: 22 },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginTop: 20,
  },
  noticeIcon: { fontSize: 16, marginRight: 10 },
  noticeText: { flex: 1, fontSize: 13, color: '#444', lineHeight: 19 },

  locationButton: {
    borderWidth: 1.5,
    borderColor: ACCENT,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 24,
  },
  locationButtonText: { fontSize: 14, fontWeight: '600', color: ACCENT },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 10,
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 14 },
  chip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 18,
    marginRight: 10,
  },
  chipActive: { backgroundColor: ACCENT, borderColor: ACCENT },
  chipText: { fontSize: 13, fontWeight: '600', color: '#555' },
  chipTextActive: { color: '#ffffff' },

  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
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
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#EAF1FC',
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

  defaultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    padding: 16,
    marginBottom: 22,
  },
  defaultTitle: { fontSize: 15, fontWeight: '700', color: NAVY, marginBottom: 2 },
  defaultSub: { fontSize: 12, color: '#58677D' },

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  cancelButton: { alignItems: 'center', paddingVertical: 14 },
  cancelText: { fontSize: 15, fontWeight: '600', color: '#64748B' },
});