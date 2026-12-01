import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Animated,
  Pressable,
  Switch,
} from 'react-native';

const NAVY = '#102345';
const ACCENT = '#0754B8';

const sortOptions = [
  { key: null, label: 'Default order' },
  { key: 'nearby', label: 'Nearest first' },
  { key: 'rating', label: 'Top rated' },
  { key: 'price', label: 'Price: low to high' },
];

// A bottom sheet to sort and filter the providers. It changes the same settings as the
// chips on the Explore screen, so the two always agree.
export default function FilterSheet({
  visible,
  onClose,
  sortBy,
  onSortChange,
  availableOnly,
  onAvailableChange,
}) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      anim.setValue(0);
      Animated.timing(anim, { toValue: 1, duration: 220, useNativeDriver: true }).start();
    }
  }, [visible, anim]);

  const close = () => {
    Animated.timing(anim, { toValue: 0, duration: 180, useNativeDriver: true }).start(() =>
      onClose()
    );
  };

  const reset = () => {
    onSortChange(null);
    onAvailableChange(false);
  };

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [420, 0] });

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={close}>
      <View style={styles.modalRoot}>
        <Animated.View style={[styles.backdrop, { opacity: anim }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={close} />
        </Animated.View>

        <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
          <View style={styles.handle} />
          <Text style={styles.title}>Sort & Filter</Text>
          <Text style={styles.subtitle}>Choose how to order the providers.</Text>

          <Text style={styles.sectionLabel}>SORT BY</Text>
          <View style={styles.card}>
            {sortOptions.map((o, i) => {
              const active = sortBy === o.key;
              return (
                <TouchableOpacity
                  key={String(o.key)}
                  style={[styles.row, i < sortOptions.length - 1 && styles.rowDivider]}
                  activeOpacity={0.7}
                  onPress={() => onSortChange(o.key)}
                >
                  <Text style={[styles.rowText, active && styles.rowTextActive]}>{o.label}</Text>
                  <View style={[styles.radio, active && styles.radioOn]}>
                    {active && <View style={styles.radioDot} />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.sectionLabel}>AVAILABILITY</Text>
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.rowText}>Available today only</Text>
              <Switch
                value={availableOnly}
                onValueChange={onAvailableChange}
                trackColor={{ false: '#B8C4D6', true: ACCENT }}
                thumbColor="#ffffff"
              />
            </View>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.resetButton} activeOpacity={0.7} onPress={reset}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.doneButton} activeOpacity={0.85} onPress={close}>
              <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(16,35,69,0.45)' },
  sheet: {
    backgroundColor: '#EAF1FC',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 34,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#B8C4D6',
    marginBottom: 18,
  },
  title: { fontSize: 20, fontWeight: 'bold', color: NAVY, marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#58677D', marginBottom: 18 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 18,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: '#EAF1FC' },
  rowText: { fontSize: 15, color: '#444' },
  rowTextActive: { color: NAVY, fontWeight: '700' },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: { borderColor: ACCENT },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: ACCENT },
  buttonRow: { flexDirection: 'row', marginTop: 4 },
  resetButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginRight: 10,
  },
  resetText: { fontSize: 15, fontWeight: '600', color: NAVY },
  doneButton: {
    flex: 1,
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  doneText: { fontSize: 15, fontWeight: '600', color: '#ffffff' },
});