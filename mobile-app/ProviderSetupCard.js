import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAccountMode, completeProviderSetup } from './accountMode';

const NAVY = '#102345';
const ACCENT = '#0754B8';

const steps = [
  { icon: '🛠️', label: 'Add your services', route: 'ProviderServices' },
  { icon: '📍', label: 'Choose your service areas', route: 'ServiceAreas' },
  { icon: '🕑', label: 'Set your availability', route: 'Availability' },
  { icon: '✅', label: 'Verify your identity', route: 'Verification' },
];

// Shown at the top of the Provider Dashboard for a provider who has not finished setting
// up yet. It disappears once they tap "I'm Ready". (In the prototype it cannot tell which
// steps are finished; with a backend it will tick them off by itself.)
export default function ProviderSetupCard({ navigation }) {
  const { providerSetupDone } = useAccountMode();
  if (providerSetupDone) return null;

  const handleReady = () => {
    Alert.alert(
      'Ready to receive requests?',
      'Customers will be able to find you and send you requests. Your Verified Provider badge appears only after CornerServe approves your identity.',
      [
        { text: 'Not Yet', style: 'cancel' },
        { text: "I'm Ready", onPress: completeProviderSetup },
      ]
    );
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Finish setting up your profile</Text>
      <Text style={styles.sub}>
        Customers can only find you once your profile is ready.
      </Text>

      {steps.map((s) => (
        <TouchableOpacity
          key={s.label}
          style={styles.row}
          activeOpacity={0.7}
          onPress={() => navigation.navigate(s.route)}
        >
          <Text style={styles.rowIcon}>{s.icon}</Text>
          <Text style={styles.rowLabel}>{s.label}</Text>
          <Text style={styles.rowArrow}>›</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={handleReady}>
        <Text style={styles.buttonText}>I'm Ready</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: ACCENT,
    padding: 18,
    marginBottom: 24,
  },
  title: { fontSize: 16, fontWeight: 'bold', color: NAVY, marginBottom: 4 },
  sub: { fontSize: 13, color: '#58677D', marginBottom: 14, lineHeight: 19 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF1FC',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  rowIcon: { fontSize: 18, marginRight: 12 },
  rowLabel: { flex: 1, fontSize: 14, fontWeight: '600', color: NAVY },
  rowArrow: { fontSize: 22, color: ACCENT },
  button: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
});