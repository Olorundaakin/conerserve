import React, { useState, useEffect } from 'react';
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
const GREEN = '#1e8e3e';

const MAX_FILES = 5;
// Only safe file types and sizes are allowed. The real app must check these on the
// phone and again on the server.
const ALLOWED_TEXT = 'JPG, PNG or PDF files, up to 10 MB each.';

const statusStyles = {
  Received: { bg: '#C9DBF3', text: ACCENT },
  'Under Review': { bg: '#fdf3d8', text: '#b8860b' },
  'Further Review Requested': { bg: '#fdf3d8', text: '#b8860b' },
};

const kinds = {
  photo: { label: 'Upload Photos', icon: '📷', name: 'photo', ext: 'jpg', size: '1.8 MB' },
  screenshot: { label: 'Upload Screenshots', icon: '🖼️', name: 'screenshot', ext: 'png', size: '640 KB' },
  document: { label: 'Add Documents', icon: '📄', name: 'document', ext: 'pdf', size: '420 KB' },
};

// How to open this screen (Report Details does this):
//   navigation.navigate('AddReportInfo', {
//     ticket: 'CS-RPT-00125', issue: 'Poor Service Quality', status: 'Under Review', role,
//   })
// Extra information is added to the SAME ticket. It never creates a new complaint.
export default function AddReportInfoScreen({ navigation, route }) {
  const params = route?.params ?? {};
  const ticket = params.ticket ?? 'CS-RPT-00125';
  const issue = params.issue ?? 'Poor Service Quality';
  const status = params.status ?? 'Under Review';
  const chip = statusStyles[status] ?? statusStyles['Under Review'];

  const [details, setDetails] = useState('');
  const [files, setFiles] = useState([]);

  // Simulated upload progress, so the progress bars can be seen in the design.
  // Real uploads will report their own progress.
  useEffect(() => {
    if (!files.some((f) => f.progress < 100)) return undefined;
    const timer = setTimeout(() => {
      setFiles((prev) =>
        prev.map((f) => (f.progress < 100 ? { ...f, progress: Math.min(100, f.progress + 20) } : f))
      );
    }, 250);
    return () => clearTimeout(timer);
  }, [files]);

  const addFile = (kindKey) => {
    if (files.length >= MAX_FILES) {
      Alert.alert('File limit reached', `You can attach up to ${MAX_FILES} files.`);
      return;
    }
    // Placeholder until the real file picker (expo-image-picker, expo-document-picker) is added.
    const kind = kinds[kindKey];
    const count = files.filter((f) => f.kind === kindKey).length + 1;
    setFiles((prev) => [
      ...prev,
      {
        id: Date.now().toString() + count,
        kind: kindKey,
        name: `${kind.name}_${count}.${kind.ext}`,
        size: kind.size,
        progress: 0,
      },
    ]);
  };

  const removeFile = (id) => setFiles((prev) => prev.filter((f) => f.id !== id));

  const uploading = files.some((f) => f.progress < 100);

  const handleSubmit = () => {
    if (details.trim() === '' && files.length === 0) {
      Alert.alert('Nothing to add', 'Please write some details or attach a file.');
      return;
    }
    if (uploading) {
      Alert.alert('Please wait', 'Your files are still uploading.');
      return;
    }
    // Real submission adds this to the existing ticket. No new ticket is created.
    const hasText = details.trim() !== '';
    const hasFiles = files.length > 0;
    navigation.replace('SupportConfirmation', {
      variant: 'info',
      ticket,
      issue,
      status,
      role: params.role,
      submissionType:
        hasText && hasFiles
          ? 'Additional Details & Evidence'
          : hasFiles
          ? 'Additional Evidence'
          : 'Additional Details',
    });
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
          <Text style={styles.pageTitle}>Add More Information</Text>
          <Text style={styles.pageSubtitle}>
            Provide additional details to help us review your report.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Report reference */}
        <View style={styles.refCard}>
          <View style={styles.refTop}>
            <Text style={styles.ticket}>{ticket}</Text>
            <View style={[styles.chip, { backgroundColor: chip.bg }]}>
              <Text style={[styles.chipText, { color: chip.text }]}>{status.toUpperCase()}</Text>
            </View>
          </View>
          <Text style={styles.issue}>{issue}</Text>
        </View>

        {/* Details */}
        <Text style={styles.sectionLabel}>WHAT ELSE WOULD YOU LIKE US TO KNOW?</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Provide any additional information that could help our support team..."
          placeholderTextColor="#7C8BA1"
          multiline
          textAlignVertical="top"
          value={details}
          onChangeText={setDetails}
        />

        {/* Evidence */}
        <Text style={styles.sectionLabel}>ATTACH SUPPORTING EVIDENCE</Text>
        <View style={styles.uploadBox}>
          <Text style={styles.uploadTitle}>+ Upload Files</Text>
          <View style={styles.kindRow}>
            {Object.keys(kinds).map((key) => (
              <TouchableOpacity
                key={key}
                style={styles.kindButton}
                activeOpacity={0.8}
                onPress={() => addFile(key)}
              >
                <Text style={styles.kindIcon}>{kinds[key].icon}</Text>
                <Text style={styles.kindLabel}>{kinds[key].label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.uploadSub}>
            You can attach up to {MAX_FILES} files. {ALLOWED_TEXT}
          </Text>
          <Text style={styles.counter}>
            {files.length} of {MAX_FILES} files
          </Text>
        </View>

        {/* Attached files with progress */}
        {files.map((f) => {
          const finished = f.progress >= 100;
          return (
            <View key={f.id} style={styles.fileCard}>
              <Text style={styles.fileIcon}>{kinds[f.kind].icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.fileName}>{f.name}</Text>
                <Text style={styles.fileMeta}>
                  {f.size} · {finished ? 'Uploaded' : `Uploading ${f.progress}%`}
                </Text>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${f.progress}%`, backgroundColor: finished ? GREEN : ACCENT },
                    ]}
                  />
                </View>
              </View>
              <TouchableOpacity
                onPress={() => removeFile(f.id)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text style={styles.removeText}>✕</Text>
              </TouchableOpacity>
            </View>
          );
        })}

        {/* Notice */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            Your additional information will be attached to your existing report and
            reviewed by the CornerServe support team.
          </Text>
        </View>

        {/* Submit */}
        <TouchableOpacity
          style={[styles.primaryButton, uploading && styles.buttonDisabled]}
          activeOpacity={0.85}
          onPress={handleSubmit}
        >
          <Text style={styles.primaryButtonText}>Submit Additional Information</Text>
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
    lineHeight: 20,
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  refCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
  },
  refTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  ticket: {
    fontSize: 14,
    fontWeight: '700',
    color: ACCENT,
  },
  chip: {
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  issue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 10,
  },
  textArea: {
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 16,
    height: 140,
    fontSize: 15,
    color: NAVY,
    marginBottom: 24,
  },

  uploadBox: {
    backgroundColor: '#DCE7F5',
    borderWidth: 1.5,
    borderColor: '#9FB4D3',
    borderStyle: 'dashed',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginBottom: 14,
  },
  uploadTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: ACCENT,
    marginBottom: 12,
  },
  kindRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    marginBottom: 12,
  },
  kindButton: {
    width: '31.5%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  kindIcon: {
    fontSize: 22,
    marginBottom: 4,
  },
  kindLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: NAVY,
    textAlign: 'center',
  },
  uploadSub: {
    fontSize: 12,
    color: MUTED,
    textAlign: 'center',
    lineHeight: 17,
  },
  counter: {
    fontSize: 12,
    fontWeight: '700',
    color: NAVY,
    marginTop: 6,
  },

  fileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  fileIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
  },
  fileMeta: {
    fontSize: 12,
    color: MUTED,
    marginTop: 2,
    marginBottom: 6,
  },
  progressTrack: {
    height: 6,
    backgroundColor: '#E1E6F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
  },
  removeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#7C8BA1',
    marginLeft: 12,
  },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#C9DBF3',
    borderRadius: 12,
    padding: 14,
    marginTop: 10,
    marginBottom: 22,
  },
  noticeIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  noticeText: {
    flex: 1,
    fontSize: 13,
    color: '#33445f',
    lineHeight: 19,
  },

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  buttonDisabled: {
    opacity: 0.55,
  },
});