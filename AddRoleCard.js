import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAccountMode, addRole, setActiveMode } from './accountMode';

const NAVY = '#102345';

// A card for the Profile screens that lets a single-role account add the other role.
//   On the customer Profile:   <AddRoleCard navigation={navigation} role="provider" />
//   On the provider Profile:   <AddRoleCard navigation={navigation} role="customer" />
// It shows nothing when the account already has that role.
const content = {
  provider: {
    icon: '🛠️',
    title: 'Become a Provider',
    text: 'Offer your services on CornerServe and get requests from customers near you, with the same account.',
    button: 'Get Started',
    alertTitle: 'Become a Provider?',
    alertText:
      "You'll keep the same account and can switch between Customer Mode and Provider Mode anytime. We'll help you set up your professional profile first.",
    home: 'ProviderDashboard',
  },
  customer: {
    icon: '🔍',
    title: 'Need a Service Too?',
    text: 'Find and book trusted professionals near you, with the same account.',
    button: 'Start Exploring',
    alertTitle: 'Use CornerServe as a Customer?',
    alertText:
      "You'll keep the same account and can switch between Customer Mode and Provider Mode anytime.",
    home: 'CustomerHome',
  },
};

export default function AddRoleCard({ navigation, role }) {
  const { accountType } = useAccountMode();
  if (accountType === 'both' || accountType === role) return null;

  const c = content[role];

  const handlePress = () => {
    Alert.alert(c.alertTitle, c.alertText, [
      { text: 'Not Now', style: 'cancel' },
      {
        text: 'Continue',
        onPress: () => {
          addRole(role);
          setActiveMode(role);
          navigation.reset({ index: 0, routes: [{ name: c.home }] });
        },
      },
    ]);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.icon}>{c.icon}</Text>
      <Text style={styles.title}>{c.title}</Text>
      <Text style={styles.text}>{c.text}</Text>
      <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={handlePress}>
        <Text style={styles.buttonText}>{c.button}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 26,
  },
  icon: { fontSize: 26, marginBottom: 8 },
  title: { fontSize: 17, fontWeight: 'bold', color: NAVY, marginBottom: 6 },
  text: { fontSize: 13, color: '#444', lineHeight: 19, marginBottom: 14 },
  button: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#ffffff', fontSize: 14, fontWeight: '600' },
});