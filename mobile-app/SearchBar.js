import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

const NAVY = '#102345';

// One search bar for the whole app: a magnifying glass on the left, a clear button when
// there is text, and an optional filter button on the right.
//   <SearchBar value={query} onChangeText={setQuery} placeholder="Search..." />
//   Add onFilterPress to show the filter button, filterActive to show a small dot on it,
//   and onSubmit to run something when the keyboard's search key is pressed.
export default function SearchBar({
  value,
  onChangeText,
  placeholder,
  onSubmit,
  onFilterPress,
  filterActive,
  style,
}) {
  return (
    <View style={[styles.wrap, style]}>
      <Text style={styles.searchIcon}>🔍</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#888"
        value={value}
        onChangeText={onChangeText}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
      />
      {value !== '' && (
        <TouchableOpacity
          style={styles.clearButton}
          onPress={() => onChangeText('')}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.clearText}>✕</Text>
        </TouchableOpacity>
      )}
      {!!onFilterPress && (
        <TouchableOpacity style={styles.filterButton} activeOpacity={0.7} onPress={onFilterPress}>
          <Text style={styles.filterIcon}>🎚️</Text>
          {filterActive && <View style={styles.filterDot} />}
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingLeft: 14,
    paddingRight: 8,
    marginBottom: 24,
    shadowColor: NAVY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: { fontSize: 16, marginRight: 10 },
  input: { flex: 1, fontSize: 14, color: '#1a1a1a', paddingVertical: 14 },
  clearButton: { paddingHorizontal: 8 },
  clearText: { fontSize: 14, color: '#64748B' },
  filterButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#EAF1FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  filterIcon: { fontSize: 17 },
  filterDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0754B8',
  },
});