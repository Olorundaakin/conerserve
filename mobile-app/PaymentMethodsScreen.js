import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const DECLINE_RED = '#DC4545';

// Sample content for the design, not real CornerServe data.
// Only the card brand, the last 4 digits and the expiry are ever shown. The full card
// number and the security code are entered with our payment partner and are never
// stored in the app.
const sampleCards = [
  { id: '1', brand: 'Visa', last4: '4242', expiry: '08/28', isDefault: true },
  { id: '2', brand: 'Mastercard', last4: '5100', expiry: '03/27', isDefault: false },
];

export default function PaymentMethodsScreen({ navigation }) {
  const [cards, setCards] = useState(sampleCards);

  const makeDefault = (card) =>
    setCards((prev) => prev.map((c) => ({ ...c, isDefault: c.id === card.id })));

  const handleRemove = (card) => {
    Alert.alert('Remove this card?', `${card.brand} ending in ${card.last4} will be removed.`, [
      { text: 'Keep', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () =>
          setCards((prev) => {
            const next = prev.filter((c) => c.id !== card.id);
            if (card.isDefault && next.length > 0) {
              next[0] = { ...next[0], isDefault: true };
            }
            return next;
          }),
      },
    ]);
  };

  const handleAddCard = () => {
    // Placeholder until the payment system exists. Card details will be entered on
    // our payment partner's secure form, not on a form of our own.
    Alert.alert(
      'Add a Card',
      'Card details will be entered on our secure payment partner\'s form once payments are set up. CornerServe never sees or stores your full card number.'
    );
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Methods</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageSubtitle}>Choose how you like to pay for services.</Text>

        {/* When you pay */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            You are only charged after the provider marks the job as completed and you
            confirm it.
          </Text>
        </View>

        {/* Saved cards */}
        <Text style={styles.sectionLabel}>SAVED CARDS</Text>

        {cards.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>💳</Text>
            <Text style={styles.emptyTitle}>No Saved Cards</Text>
            <Text style={styles.emptyText}>
              Save a card to pay faster the next time you book.
            </Text>
          </View>
        ) : (
          cards.map((card) => (
            <View key={card.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.cardIcon}>💳</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>
                    {card.brand} •••• {card.last4}
                  </Text>
                  <Text style={styles.cardSub}>Expires {card.expiry}</Text>
                </View>
                {card.isDefault && (
                  <View style={styles.defaultChip}>
                    <Text style={styles.defaultChipText}>Default</Text>
                  </View>
                )}
              </View>
              <View style={styles.actionsRow}>
                {!card.isDefault && (
                  <TouchableOpacity onPress={() => makeDefault(card)}>
                    <Text style={styles.actionLink}>Set as Default</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity onPress={() => handleRemove(card)}>
                  <Text style={[styles.actionLink, { color: DECLINE_RED }]}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        <TouchableOpacity style={styles.addButton} activeOpacity={0.7} onPress={handleAddCard}>
          <Text style={styles.addButtonText}>+ Add New Card</Text>
        </TouchableOpacity>

        {/* Other ways to pay */}
        <Text style={styles.sectionLabel}>OTHER WAYS TO PAY</Text>
        <View style={styles.card}>
          <View style={styles.cardTop}>
            <Text style={styles.cardIcon}>🏦</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>Bank Transfer</Text>
              <Text style={styles.cardSub}>
                Choose this when you pay. No details to save.
              </Text>
            </View>
          </View>
        </View>

        {/* Security */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>🔒</Text>
          <Text style={styles.noticeText}>
            CornerServe never stores your full card number or security code. Payments
            are handled by our secure payment partner.
          </Text>
        </View>
      </ScrollView>
    </View>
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
  pageSubtitle: { fontSize: 14, color: '#555', marginBottom: 18 },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginTop: 8,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  cardIcon: { fontSize: 24, marginRight: 14 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: NAVY, marginBottom: 2 },
  cardSub: { fontSize: 13, color: '#58677D' },
  defaultChip: {
    backgroundColor: ACCENT,
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  defaultChipText: { fontSize: 11, fontWeight: '700', color: '#ffffff' },
  actionsRow: {
    flexDirection: 'row',
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#CBD5E1',
  },
  actionLink: { fontSize: 13, fontWeight: '700', color: ACCENT, marginRight: 22 },

  emptyCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 14,
  },
  emptyIcon: { fontSize: 34, marginBottom: 8 },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', color: NAVY, marginBottom: 4 },
  emptyText: { fontSize: 13, color: '#58677D', textAlign: 'center', lineHeight: 19 },

  addButton: {
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 22,
  },
  addButtonText: { fontSize: 15, fontWeight: '600', color: NAVY },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  noticeIcon: { fontSize: 16, marginRight: 10 },
  noticeText: { flex: 1, fontSize: 13, color: '#444', lineHeight: 19 },
});