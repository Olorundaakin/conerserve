import React, { useState, useEffect } from 'react';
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
const MUTED = '#58677D';

// Sample content for the design, not real CornerServe data.
const initialServices = [
  { id: '1', name: 'Pipe Repairs', category: 'Plumbing', price: 10000, active: true },
  { id: '2', name: 'Sink Installation', category: 'Plumbing', price: 15000, active: true },
  { id: '3', name: 'Water System Repairs', category: 'Plumbing', price: 20000, active: true },
  { id: '4', name: 'Bathroom Installation', category: 'Plumbing', price: 25000, active: false },
];

const formatNaira = (n) => '₦' + n.toLocaleString('en-NG');

export default function ProviderServicesScreen({ navigation, route }) {
  const [services, setServices] = useState(initialServices);

  // A service saved on the Add Service screen arrives here and joins the list.
  useEffect(() => {
    const newService = route?.params?.newService;
    if (newService) {
      setServices((prev) =>
        prev.some((s) => s.id === newService.id) ? prev : [...prev, newService]
      );
      navigation.setParams({ newService: undefined });
    }
  }, [route?.params?.newService]);

  const activeCount = services.filter((s) => s.active).length;
  const stats = [
    { label: 'Total Services', value: services.length },
    { label: 'Active', value: activeCount },
    { label: 'Inactive', value: services.length - activeCount },
  ];

  const handleAdd = () => {
    navigation.navigate('AddService');
  };

  const handleEdit = (service) => {
    Alert.alert('Edit Service', `Editing "${service.name}" is coming soon.`);
  };

  // Deactivating hides a service from customers without deleting it.
  const toggleActive = (service) => {
    setServices((prev) =>
      prev.map((s) => (s.id === service.id ? { ...s, active: !s.active } : s))
    );
  };

  const handleDelete = (service) => {
    Alert.alert(
      'Delete this service?',
      `"${service.name}" will be removed permanently. If you only want to pause it, deactivate it instead.`,
      [
        { text: 'Keep Service', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () =>
            setServices((prev) => prev.filter((s) => s.id !== service.id)),
        },
      ]
    );
  };

  const handleMenu = (service) => {
    Alert.alert(service.name, null, [
      { text: 'Edit Service', onPress: () => handleEdit(service) },
      {
        text: service.active ? 'Deactivate Service' : 'Activate Service',
        onPress: () => toggleActive(service),
      },
      {
        text: 'Delete Service',
        style: 'destructive',
        onPress: () => handleDelete(service),
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <View style={styles.screen}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.pageTitle}>My Services</Text>
          <Text style={styles.pageSubtitle}>
            Manage the services you offer to customers.
          </Text>
        </View>
        <TouchableOpacity style={styles.addSmall} onPress={handleAdd}>
          <Text style={styles.addSmallText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary */}
        <View style={styles.statsRow}>
          {stats.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Listed services */}
        <Text style={styles.sectionLabel}>YOUR LISTED SERVICES</Text>

        {services.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🛠️</Text>
            <Text style={styles.emptyTitle}>No Services Yet</Text>
            <Text style={styles.emptyText}>
              Add the services you offer so customers can find and book you.
            </Text>
          </View>
        ) : (
          services.map((service) => (
            <View
              key={service.id}
              style={[styles.card, !service.active && styles.cardInactive]}
            >
              <View style={styles.cardTop}>
                <Text style={styles.serviceName}>{service.name}</Text>
                <TouchableOpacity
                  onPress={() => handleMenu(service)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Text style={styles.menuDots}>⋮</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.category}>{service.category}</Text>
              <Text style={styles.price}>From {formatNaira(service.price)}</Text>

              <View style={styles.cardBottom}>
                <View style={styles.statusRow}>
                  <View
                    style={[
                      styles.statusDot,
                      { backgroundColor: service.active ? '#2ecc71' : '#94A3B8' },
                    ]}
                  />
                  <Text
                    style={[
                      styles.statusText,
                      { color: service.active ? '#1e8e3e' : '#64748B' },
                    ]}
                  >
                    {service.active ? 'Active' : 'Inactive'}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.editButton}
                  activeOpacity={0.85}
                  onPress={() => handleEdit(service)}
                >
                  <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
              </View>

              {!service.active && (
                <TouchableOpacity onPress={() => toggleActive(service)}>
                  <Text style={styles.reactivateLink}>Activate this service</Text>
                </TouchableOpacity>
              )}
            </View>
          ))
        )}

        {/* Add new service */}
        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.85}
          onPress={handleAdd}
        >
          <Text style={styles.addButtonText}>+ Add New Service</Text>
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
  headerCenter: {
    flex: 1,
    paddingRight: 10,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 13,
    color: MUTED,
  },
  addSmall: {
    backgroundColor: NAVY,
    borderRadius: 18,
    paddingVertical: 9,
    paddingHorizontal: 16,
    marginTop: 2,
  },
  addSmallText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },

  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    width: '31.5%',
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: NAVY,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: MUTED,
    letterSpacing: 1,
    marginBottom: 12,
  },

  card: {
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
  },
  cardInactive: {
    opacity: 0.8,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  serviceName: {
    flex: 1,
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
    paddingRight: 10,
  },
  menuDots: {
    fontSize: 22,
    fontWeight: 'bold',
    color: NAVY,
  },
  category: {
    fontSize: 13,
    color: MUTED,
    marginBottom: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 12,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    marginRight: 6,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
  },
  editButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 24,
  },
  editButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  reactivateLink: {
    fontSize: 13,
    fontWeight: '600',
    color: ACCENT,
    marginTop: 12,
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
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

  addButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});