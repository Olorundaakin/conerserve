import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Animated,
  Pressable,
} from 'react-native';
import { useAccountMode, setActiveMode } from './accountMode';
import { useJourney } from './journeyStore';

const NAVY = '#102345';
const ACCENT = '#0754B8';

// A small pill for the header of the Customer Home and the Provider Dashboard. It opens
// a bottom sheet to switch between Customer Mode and Provider Mode. It shows nothing at
// all unless the account has both roles.
export default function ModeSwitchButton({ navigation, spaced }) {
  const { accountType, activeMode } = useAccountMode();
  const { quotes, requests, requestOrder } = useJourney();
  const [open, setOpen] = useState(false);

  // The sheet slides up and the dark background fades in
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (open) {
      anim.setValue(0);
      Animated.timing(anim, { toValue: 1, duration: 220, useNativeDriver: true }).start();
    }
  }, [open, anim]);

  if (accountType !== 'both') return null;

  // Things waiting for you in each mode, so you never miss work
  const providerNew = requestOrder.filter((id) => requests[id].status === 'new').length;
  const job = requests.sarah;
  const customerNote =
    quotes.john === 'received'
      ? '1 quote to review'
      : quotes.john === 'accepted' && job.stage === 4 && !job.paid
      ? 'A job is ready to confirm'
      : null;
  const providerNote = providerNew > 0 ? `${providerNew} new ${providerNew === 1 ? 'request' : 'requests'}` : null;
  const otherHasNote = activeMode === 'customer' ? !!providerNote : !!customerNote;

  const close = (after) => {
    Animated.timing(anim, { toValue: 0, duration: 180, useNativeDriver: true }).start(() => {
      setOpen(false);
      if (after) after();
    });
  };

  const choose = (mode) => {
    if (mode === activeMode) {
      close();
      return;
    }
    close(() => {
      setActiveMode(mode);
      // Start the other mode fresh, so Back never goes into the old mode's screens
      navigation.reset({
        index: 0,
        routes: [{ name: mode === 'provider' ? 'ProviderDashboard' : 'CustomerHome' }],
      });
    });
  };

  const options = [
    {
      mode: 'customer',
      icon: '👤',
      title: 'Customer Mode',
      sub: 'Find and book trusted services',
      note: customerNote,
    },
    {
      mode: 'provider',
      icon: '🛠️',
      title: 'Provider Mode',
      sub: 'Manage requests, jobs and your business',
      note: providerNote,
    },
  ];

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [360, 0] });

  return (
    <>
      <TouchableOpacity
        style={[styles.pill, spaced && { marginRight: 10 }]}
        activeOpacity={0.8}
        onPress={() => setOpen(true)}
      >
        <Text style={styles.pillText}>
          {activeMode === 'customer' ? 'Customer' : 'Provider'} ⌄
        </Text>
        {otherHasNote && <View style={styles.dot} />}
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="none" onRequestClose={() => close()}>
        <View style={styles.modalRoot}>
          <Animated.View style={[styles.backdrop, { opacity: anim }]}>
            <Pressable style={StyleSheet.absoluteFill} onPress={() => close()} />
          </Animated.View>

          <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
            <View style={styles.handle} />
            <Text style={styles.title}>Switch Mode</Text>
            <Text style={styles.subtitle}>
              Choose how you want to use CornerServe right now.
            </Text>

            {options.map((o) => {
              const active = activeMode === o.mode;
              return (
                <TouchableOpacity
                  key={o.mode}
                  style={[styles.option, active && styles.optionActive]}
                  activeOpacity={0.8}
                  onPress={() => choose(o.mode)}
                >
                  <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
                    <Text style={styles.icon}>{o.icon}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.optionTitle}>{o.title}</Text>
                    <Text style={styles.optionSub}>{o.sub}</Text>
                    {!active && !!o.note && (
                      <View style={styles.noteChip}>
                        <Text style={styles.noteText}>{o.note}</Text>
                      </View>
                    )}
                  </View>
                  {active ? (
                    <View style={styles.currentChip}>
                      <Text style={styles.currentText}>✓ Current</Text>
                    </View>
                  ) : (
                    <Text style={styles.arrow}>›</Text>
                  )}
                </TouchableOpacity>
              );
            })}

            <Text style={styles.footer}>
              One account. Each mode keeps its own requests, bookings and messages.
            </Text>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  pillText: { fontSize: 13, fontWeight: '700', color: NAVY },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#DC4545',
    marginLeft: 6,
  },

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

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  optionActive: { backgroundColor: '#DCE7F5', borderColor: ACCENT },
  iconWrap: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#EAF1FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  iconWrapActive: { backgroundColor: '#ffffff' },
  icon: { fontSize: 22 },
  optionTitle: { fontSize: 16, fontWeight: 'bold', color: NAVY, marginBottom: 2 },
  optionSub: { fontSize: 13, color: '#58677D' },
  noteChip: {
    alignSelf: 'flex-start',
    backgroundColor: '#FBE4E4',
    borderRadius: 12,
    paddingVertical: 3,
    paddingHorizontal: 10,
    marginTop: 8,
  },
  noteText: { fontSize: 11, fontWeight: '700', color: '#DC4545' },
  currentChip: {
    backgroundColor: ACCENT,
    borderRadius: 14,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  currentText: { fontSize: 11, fontWeight: '700', color: '#ffffff' },
  arrow: { fontSize: 24, color: ACCENT, marginLeft: 8 },
  footer: { fontSize: 12, color: '#64748B', textAlign: 'center', marginTop: 8, lineHeight: 18 },
});