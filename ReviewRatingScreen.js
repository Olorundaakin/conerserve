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
import { useJourney, submitReview, formatNaira } from './journeyStore';

const ACCENT = '#0754B8';
const NAVY = '#102345';

const ratingLabels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];

export default function ReviewRatingScreen({ navigation }) {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');

  // The job that was just paid for, with the amount John quoted
  const { requests } = useJourney();
  const job = requests.sarah;
  const amount = job.quote ? formatNaira(job.quote.total) : '—';

  const handleSubmit = () => {
    if (rating === 0) {
      Alert.alert('Rate this service', 'Please tap a star to rate your experience.');
      return;
    }
    submitReview(job.id, { rating, text: review });
    Alert.alert('Thank you!', 'Your review has been submitted.', [
      { text: 'OK', onPress: () => navigation.navigate('CustomerHome') },
    ]);
  };

  const handleAddPhotos = () => {
    // Placeholder until photo upload (expo-image-picker) is added.
    Alert.alert('Add Photos', 'Photo upload will be added later.');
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
        <Text style={styles.headerTitle}>Leave a Review</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Success message */}
        <View style={styles.successWrap}>
          <View style={styles.checkCircle}>
            <Text style={styles.checkMark}>✓</Text>
          </View>
          <Text style={styles.title}>Payment Successful!</Text>
          <Text style={styles.subtitle}>
            Thank you for using CornerServe. Your service is complete!
          </Text>
        </View>

        {/* Provider card */}
        <View style={styles.providerCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JP</Text>
          </View>
          <Text style={styles.providerName}>John Plumbing Services</Text>
          <Text style={styles.providerCategory}>🔧 Plumbing</Text>
          <Text style={styles.jobTitle}>{job.service}</Text>
          <Text style={styles.paidText}>{amount} · Paid</Text>
        </View>

        {/* Rating */}
        <Text style={styles.ratingTitle}>How was your experience?</Text>
        <Text style={styles.ratingSub}>
          Your feedback helps other customers find trusted professionals.
        </Text>

        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((n) => (
            <TouchableOpacity key={n} onPress={() => setRating(n)} activeOpacity={0.7}>
              <Text style={[styles.star, n <= rating && styles.starOn]}>
                {n <= rating ? '★' : '☆'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.tapText}>
          {rating === 0 ? 'Tap to rate' : ratingLabels[rating]}
        </Text>

        {/* Written review */}
        <Text style={styles.sectionTitle}>Share your experience</Text>
        <TextInput
          style={styles.input}
          placeholder="Tell us about your experience with this provider..."
          placeholderTextColor="#94A3B8"
          multiline
          textAlignVertical="top"
          value={review}
          onChangeText={setReview}
        />

        {/* Add photos */}
        <Text style={styles.sectionTitle}>Add Photos (Optional)</Text>
        <TouchableOpacity
          style={styles.photoCard}
          onPress={handleAddPhotos}
          activeOpacity={0.8}
        >
          <Text style={styles.photoPlus}>＋ Add Photos</Text>
          <Text style={styles.photoSub}>Share photos of the completed work.</Text>
        </TouchableOpacity>

        {/* Submit */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          activeOpacity={0.85}
        >
          <Text style={styles.submitText}>Submit Review</Text>
        </TouchableOpacity>
        <Text style={styles.helperText}>
          Your review will help others make better decisions.
        </Text>

        {/* Skip */}
        <TouchableOpacity onPress={() => navigation.navigate('CustomerHome')}>
          <Text style={styles.skipText}>Maybe Later</Text>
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
    paddingBottom: 16,
  },
  backArrow: { fontSize: 22, color: '#1a1a1a' },
  headerTitle: { fontSize: 17, fontWeight: 'bold', color: NAVY },
  container: { paddingHorizontal: 20, paddingBottom: 40 },

  successWrap: { alignItems: 'center', marginTop: 8, marginBottom: 24 },
  checkCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#2ecc71',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  checkMark: { color: '#ffffff', fontSize: 36, fontWeight: '700' },
  title: { fontSize: 22, fontWeight: 'bold', color: NAVY },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 20,
  },

  providerCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 28,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: { color: '#ffffff', fontSize: 22, fontWeight: 'bold' },
  providerName: { fontSize: 17, fontWeight: 'bold', color: NAVY },
  providerCategory: { fontSize: 13, color: '#444', marginTop: 4 },
  jobTitle: { fontSize: 14, fontWeight: '600', color: '#1a1a1a', marginTop: 10 },
  paidText: { fontSize: 15, fontWeight: 'bold', color: '#1e8e3e', marginTop: 6 },

  ratingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: NAVY,
    textAlign: 'center',
  },
  ratingSub: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 8,
  },
  star: { fontSize: 44, color: '#F5B301', marginHorizontal: 5 },
  starOn: { color: '#F5B301' },
  tapText: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 28,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e1e6f0',
    borderRadius: 12,
    padding: 14,
    height: 120,
    fontSize: 14,
    color: '#1a1a1a',
    marginBottom: 24,
  },
  photoCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 20,
    alignItems: 'center',
    marginBottom: 28,
  },
  photoPlus: { fontSize: 15, fontWeight: '600', color: ACCENT },
  photoSub: { fontSize: 12, color: '#64748B', marginTop: 4 },

  submitButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  helperText: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 10,
  },
  skipText: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 22,
  },
});