import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';

const NAVY = '#102345';
const ACCENT = '#0754B8';
const MUTED = '#58677D';

const dayNames = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

// Times are stored as minutes since midnight, so 9:00 AM = 540.
const MIN_TIME = 5 * 60;       // 5:00 AM
const MAX_TIME = 23 * 60 + 30; // 11:30 PM
const STEP = 30;

const formatTime = (minutes) => {
  const h24 = Math.floor(minutes / 60);
  const m = minutes % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return h12 + ':' + String(m).padStart(2, '0') + ' ' + suffix;
};

// Sample starting schedule for the design: Monday to Saturday, 9:00 AM – 6:00 PM.
const initialDays = dayNames.reduce((acc, name) => {
  acc[name] = { on: name !== 'Sunday', open: 9 * 60, close: 18 * 60 };
  return acc;
}, {});

// A small ‹ time › control that moves in 30-minute steps.
function TimeStepper({ label, value, onMinus, onPlus }) {
  return (
    <View style={styles.stepperWrap}>
      <Text style={styles.stepperLabel}>{label}</Text>
      <View style={styles.stepper}>
        <TouchableOpacity style={styles.stepButton} onPress={onMinus}>
          <Text style={styles.stepButtonText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.timeText}>{formatTime(value)}</Text>
        <TouchableOpacity style={styles.stepButton} onPress={onPlus}>
          <Text style={styles.stepButtonText}>›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function AvailabilityScreen({ navigation }) {
  // Whether the provider wants new jobs. This is separate from working hours.
  const [accepting, setAccepting] = useState(true);
  const [days, setDays] = useState(initialDays);
  const [applyAll, setApplyAll] = useState(false);

  const activeDays = dayNames.filter((d) => days[d].on);

  const toggleDay = (name) => {
    setDays((prev) => {
      const turningOn = !prev[name].on;
      const next = { ...prev, [name]: { ...prev[name], on: turningOn } };
      // With "apply to all" on, a day that is switched on joins the shared hours.
      if (turningOn && applyAll) {
        const other = dayNames.find((d) => d !== name && prev[d].on);
        if (other) {
          next[name] = { on: true, open: prev[other].open, close: prev[other].close };
        }
      }
      return next;
    });
  };

  const changeTime = (name, field, delta) => {
    setDays((prev) => {
      const current = prev[name];
      let value = current[field] + delta;
      if (field === 'open') {
        value = Math.max(MIN_TIME, Math.min(value, current.close - STEP));
      } else {
        value = Math.min(MAX_TIME, Math.max(value, current.open + STEP));
      }
      if (value === current[field]) return prev;

      const next = { ...prev };
      const targets = applyAll ? dayNames.filter((d) => prev[d].on) : [name];
      targets.forEach((d) => {
        next[d] = { ...prev[d], [field]: value };
      });
      return next;
    });
  };

  const toggleApplyAll = () => {
    const turningOn = !applyAll;
    setApplyAll(turningOn);
    if (turningOn && activeDays.length > 0) {
      // Copy the first selected day's hours to every selected day.
      const source = days[activeDays[0]];
      setDays((prev) => {
        const next = { ...prev };
        activeDays.forEach((d) => {
          next[d] = { ...prev[d], open: source.open, close: source.close };
        });
        return next;
      });
    }
  };

  const handleSave = () => {
    if (activeDays.length === 0) {
      Alert.alert('Choose your working days', 'Switch on at least one working day.');
      return;
    }
    Alert.alert('Availability saved', 'Customers can now see your working schedule.', [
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
          <Text style={styles.pageTitle}>Availability & Working Hours</Text>
          <Text style={styles.pageSubtitle}>
            Set your working days and hours so customers know when you're available.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Accepting new requests */}
        <View style={styles.acceptCard}>
          <View style={styles.acceptRow}>
            <Text style={styles.acceptTitle}>Accepting New Requests</Text>
            <Switch
              value={accepting}
              onValueChange={setAccepting}
              trackColor={{ false: '#B8C4D6', true: ACCENT }}
              thumbColor="#ffffff"
            />
          </View>
          <Text style={styles.acceptText}>
            {accepting
              ? 'Allow customers to send you service requests.'
              : 'Customers cannot send you new requests right now.'}
          </Text>
        </View>

        {/* Working days */}
        <Text style={styles.sectionTitle}>Select your working days</Text>
        <View style={styles.daysCard}>
          {dayNames.map((name, index) => {
            const day = days[name];
            return (
              <View key={name} style={[styles.dayBlock, index > 0 && styles.dayDivider]}>
                <View style={styles.dayRow}>
                  <Text style={[styles.dayName, day.on && styles.dayNameOn]}>{name}</Text>
                  <Switch
                    value={day.on}
                    onValueChange={() => toggleDay(name)}
                    trackColor={{ false: '#B8C4D6', true: ACCENT }}
                    thumbColor="#ffffff"
                  />
                </View>

                {day.on && (
                  <View style={styles.hoursRow}>
                    <TimeStepper
                      label="Opens"
                      value={day.open}
                      onMinus={() => changeTime(name, 'open', -STEP)}
                      onPlus={() => changeTime(name, 'open', STEP)}
                    />
                    <TimeStepper
                      label="Closes"
                      value={day.close}
                      onMinus={() => changeTime(name, 'close', -STEP)}
                      onPlus={() => changeTime(name, 'close', STEP)}
                    />
                  </View>
                )}
              </View>
            );
          })}
        </View>

        {/* Apply to all */}
        <TouchableOpacity
          style={styles.applyRow}
          activeOpacity={0.7}
          onPress={toggleApplyAll}
        >
          <View style={[styles.checkbox, applyAll && styles.checkboxOn]}>
            {applyAll && <Text style={styles.checkMark}>✓</Text>}
          </View>
          <Text style={styles.applyText}>Apply these hours to all selected days</Text>
        </TouchableOpacity>

        {/* Explanation */}
        <View style={styles.noticeCard}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            "Accepting New Requests" is whether you want new jobs. Working hours are
            the times you normally work. You can accept requests even outside your
            working hours.
          </Text>
        </View>

        {/* Save */}
        <TouchableOpacity
          style={styles.saveButton}
          activeOpacity={0.85}
          onPress={handleSave}
        >
          <Text style={styles.saveButtonText}>Save Availability</Text>
        </TouchableOpacity>
      </ScrollView>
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
    fontSize: 20,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 13,
    color: MUTED,
    lineHeight: 19,
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  acceptCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 26,
  },
  acceptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  acceptTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
    paddingRight: 10,
  },
  acceptText: {
    fontSize: 13,
    color: MUTED,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 12,
  },
  daysCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    marginBottom: 18,
    overflow: 'hidden',
  },
  dayBlock: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  dayDivider: {
    borderTopWidth: 1,
    borderTopColor: '#B8C7DD',
  },
  dayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  dayName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#7C8BA1',
  },
  dayNameOn: {
    fontWeight: '700',
    color: NAVY,
  },

  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 6,
    paddingBottom: 8,
  },
  stepperWrap: {
    width: '48%',
  },
  stepperLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: MUTED,
    marginBottom: 6,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 6,
  },
  stepButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EAF1FC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: ACCENT,
    marginTop: -2,
  },
  timeText: {
    fontSize: 13,
    fontWeight: '700',
    color: NAVY,
  },

  applyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#9FB4D3',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkboxOn: {
    backgroundColor: ACCENT,
    borderColor: ACCENT,
  },
  checkMark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  applyText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: NAVY,
  },

  noticeCard: {
    flexDirection: 'row',
    backgroundColor: '#DCE7F5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
  },
  noticeIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  noticeText: {
    flex: 1,
    fontSize: 13,
    color: '#444',
    lineHeight: 19,
  },

  saveButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});