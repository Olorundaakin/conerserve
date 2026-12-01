import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import * as accountMode from './accountMode';

export default function PurposeScreen({ navigation }) {

  const handleSelect = (purpose) => {
    // TEMPORARY check: if accountMode.js is missing or does not export setAccountType,
    // this shows what the app can actually see instead of crashing.
    if (typeof accountMode.setAccountType !== 'function') {
      Alert.alert(
        'accountMode problem',
        'setAccountType was not found. The app found these exports: ' +
          (Object.keys(accountMode).join(', ') || '(none)')
      );
      return;
    }

    if (purpose === 'find') {
      accountMode.setAccountType('customer');
      navigation.replace('CustomerHome');
    } else if (purpose === 'offer') {
      accountMode.setAccountType('provider');
      navigation.replace('ProviderDashboard');
    } else {
      // "Both" starts in Customer Mode and can switch from the Home screen
      accountMode.setAccountType('both');
      navigation.replace('CustomerHome');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>What are you here to do?</Text>
      <Text style={styles.subtitle}>
        Choose how you want to use CornerServe. You can change this later.
      </Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelect('find')}
      >
        <View style={styles.cardTop}>
          <Text style={styles.cardIcon}>🔍</Text>
          <Text style={styles.cardArrow}>→</Text>
        </View>
        <Text style={styles.cardTitle}>Find a Service</Text>
        <Text style={styles.cardDescription}>Discover trusted professionals near you</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelect('offer')}
      >
        <View style={styles.cardTop}>
          <Text style={styles.cardIcon}>🛠️</Text>
          <Text style={styles.cardArrow}>→</Text>
        </View>
        <Text style={styles.cardTitle}>Offer a Service</Text>
        <Text style={styles.cardDescription}>Showcase your skills and connect with customers</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => handleSelect('both')}
      >
        <View style={styles.cardTop}>
          <Text style={styles.cardIcon}>👥</Text>
          <Text style={styles.cardArrow}>→</Text>
        </View>
        <Text style={styles.cardTitle}>Both</Text>
        <Text style={styles.cardDescription}>Find services and offer your own services</Text>
      </TouchableOpacity>

      <Text style={styles.footerNote}>
        You can change this anytime in your profile.
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    paddingTop: 70,
    paddingBottom: 40,
    backgroundColor: '#ffffff',
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#a7c1f2',
    borderRadius: 14,
    padding: 20,
    marginBottom: 18,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardIcon: {
    fontSize: 20,
  },
  cardArrow: {
    fontSize: 18,
    color: '#1a1a1a',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13,
    color: '#333',
  },
  footerNote: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 20,
  },
});