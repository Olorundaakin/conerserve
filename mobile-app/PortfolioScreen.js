import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';

const categories = [
  'Plumbing',
  'Electrical',
  'Cleaning',
  'Technology',
  'Beauty',
  'Photography',
  'Other',
];

// Sample content for the design, not real CornerServe data.
// Real portfolios must only contain the provider's own completed work.
const initialSamples = [
  { id: '1', title: 'Kitchen Pipe Installation', category: 'Plumbing', description: '', date: '' },
  { id: '2', title: 'Bathroom Plumbing', category: 'Plumbing', description: '', date: '' },
  { id: '3', title: 'Water Tank Installation', category: 'Plumbing', description: '', date: '' },
  { id: '4', title: 'Sink Repair', category: 'Plumbing', description: '', date: '' },
];

export default function PortfolioScreen({ navigation }) {
  const [samples, setSamples] = useState(initialSamples);

  // The Add / Edit form (shown as a sheet over the screen).
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  const openAdd = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setCategory('');
    setDate('');
    setFormOpen(true);
  };

  const openEdit = (sample) => {
    setEditingId(sample.id);
    setTitle(sample.title);
    setDescription(sample.description);
    setCategory(sample.category);
    setDate(sample.date);
    setFormOpen(true);
  };

  const handleUpload = () => {
    // Placeholder until photo upload (expo-image-picker) is added.
    Alert.alert('Upload Photos', 'Photo upload will be added later.');
  };

  const handleSaveSample = () => {
    if (title.trim() === '') {
      Alert.alert('Project title needed', 'Please enter a title for this work sample.');
      return;
    }
    if (category === '') {
      Alert.alert('Category needed', 'Please choose the service category for this work.');
      return;
    }
    const entry = {
      id: editingId ?? Date.now().toString(),
      title: title.trim(),
      category,
      description: description.trim(),
      date: date.trim(),
    };
    setSamples((prev) =>
      editingId ? prev.map((s) => (s.id === editingId ? entry : s)) : [...prev, entry]
    );
    setFormOpen(false);
  };

  const handleDelete = (sample) => {
    Alert.alert(
      'Delete this work sample?',
      `"${sample.title}" will be removed from your portfolio.`,
      [
        { text: 'Keep It', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => setSamples((prev) => prev.filter((s) => s.id !== sample.id)),
        },
      ]
    );
  };

  const handleMenu = (sample) => {
    Alert.alert(sample.title, null, [
      { text: 'Edit', onPress: () => openEdit(sample) },
      { text: 'Delete', style: 'destructive', onPress: () => handleDelete(sample) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleSavePortfolio = () => {
    Alert.alert('Portfolio saved', 'Customers can now see your work samples.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={styles.screen}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.pageTitle}>My Portfolio</Text>
          <Text style={styles.pageSubtitle}>Show customers the quality of your work.</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Work Samples</Text>
          <Text style={styles.summaryValue}>{samples.length}</Text>
          <TouchableOpacity
            style={styles.addButton}
            activeOpacity={0.85}
            onPress={openAdd}
          >
            <Text style={styles.addButtonText}>+ Add Work Sample</Text>
          </TouchableOpacity>
        </View>

        {/* Work samples grid */}
        <Text style={styles.sectionTitle}>Your Work</Text>

        {samples.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🖼️</Text>
            <Text style={styles.emptyTitle}>No Work Samples Yet</Text>
            <Text style={styles.emptyText}>
              Add photos of jobs you have completed so customers can see your skills.
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {samples.map((sample) => (
              <View key={sample.id} style={styles.sampleCard}>
                <View style={styles.photoPlaceholder}>
                  <Text style={styles.photoIcon}>📷</Text>
                  <Text style={styles.photoText}>Work photo</Text>
                </View>

                <View style={styles.sampleBody}>
                  <View style={styles.sampleTop}>
                    <Text style={styles.sampleTitle} numberOfLines={2}>
                      {sample.title}
                    </Text>
                    <TouchableOpacity
                      onPress={() => handleMenu(sample)}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                      <Text style={styles.menuDots}>⋮</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.sampleCategory}>{sample.category}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Save */}
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.85}
          onPress={handleSavePortfolio}
        >
          <Text style={styles.saveButtonText}>Save Portfolio</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Add / Edit work sample form */}
      <Modal
        visible={formOpen}
        animationType="slide"
        onRequestClose={() => setFormOpen(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalScreen}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setFormOpen(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>
              {editingId ? 'Edit Work Sample' : 'Add Work Sample'}
            </Text>
            <View style={{ width: 52 }} />
          </View>

          <ScrollView
            contentContainerStyle={styles.modalContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.fieldWrap}>
              <Text style={styles.fieldLabel}>Project Title</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Kitchen Pipe Installation"
                placeholderTextColor="#7C8BA1"
                value={title}
                onChangeText={setTitle}
              />
            </View>

            <View style={styles.fieldWrap}>
              <Text style={styles.fieldLabel}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Describe the work you did..."
                placeholderTextColor="#7C8BA1"
                multiline
                textAlignVertical="top"
                value={description}
                onChangeText={setDescription}
              />
            </View>

            <Text style={styles.fieldLabel}>Service Category</Text>
            <View style={styles.chipWrap}>
              {categories.map((cat) => {
                const active = category === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => setCategory(cat)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.fieldLabel}>Upload Photos</Text>
            <TouchableOpacity
              style={styles.uploadBox}
              activeOpacity={0.8}
              onPress={handleUpload}
            >
              <Text style={styles.cameraIcon}>📷</Text>
              <Text style={styles.uploadTitle}>+ Upload Photos</Text>
              <Text style={styles.uploadSub}>
                Only upload photos of work you actually completed. Stock photos are not allowed.
              </Text>
            </TouchableOpacity>

            <View style={styles.fieldWrap}>
              <Text style={styles.fieldLabel}>Completion Date (optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. 12 November 2026"
                placeholderTextColor="#7C8BA1"
                value={date}
                onChangeText={setDate}
              />
            </View>

            <TouchableOpacity
              style={styles.saveButton}
              activeOpacity={0.85}
              onPress={handleSaveSample}
            >
              <Text style={styles.saveButtonText}>Save Work Sample</Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </View>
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

  summaryCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginBottom: 26,
  },
  summaryLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: MUTED,
  },
  summaryValue: {
    fontSize: 34,
    fontWeight: 'bold',
    color: NAVY,
    marginVertical: 4,
  },
  addButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 28,
    marginTop: 8,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  sampleCard: {
    width: '48%',
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 14,
  },
  photoPlaceholder: {
    height: 112,
    backgroundColor: '#B8C7DD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoIcon: {
    fontSize: 26,
    marginBottom: 2,
  },
  photoText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#475569',
  },
  sampleBody: {
    padding: 12,
  },
  sampleTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  sampleTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: 'bold',
    color: NAVY,
    paddingRight: 6,
  },
  menuDots: {
    fontSize: 20,
    fontWeight: 'bold',
    color: NAVY,
    marginTop: -3,
  },
  sampleCategory: {
    fontSize: 12,
    fontWeight: '700',
    color: ACCENT,
    marginTop: 4,
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 30,
  },
  emptyIcon: {
    fontSize: 44,
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: MUTED,
    textAlign: 'center',
    lineHeight: 20,
  },

  saveButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },

  modalScreen: {
    flex: 1,
    backgroundColor: '#EAF1FC',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '600',
    color: ACCENT,
    width: 52,
  },
  modalContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  fieldWrap: {
    marginBottom: 18,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 15,
    color: NAVY,
  },
  textArea: {
    height: 100,
    paddingTop: 14,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  chip: {
    backgroundColor: '#DCE7F5',
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  chipActive: {
    backgroundColor: ACCENT,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: NAVY,
  },
  chipTextActive: {
    color: '#ffffff',
  },
  uploadBox: {
    backgroundColor: '#DCE7F5',
    borderWidth: 1.5,
    borderColor: '#9FB4D3',
    borderStyle: 'dashed',
    borderRadius: 14,
    paddingVertical: 22,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  cameraIcon: {
    fontSize: 30,
    marginBottom: 8,
  },
  uploadTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: ACCENT,
    marginBottom: 4,
  },
  uploadSub: {
    fontSize: 12,
    color: MUTED,
    textAlign: 'center',
    lineHeight: 17,
  },
});