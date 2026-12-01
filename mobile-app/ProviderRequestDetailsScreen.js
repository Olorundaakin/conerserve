import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useJourney, declineRequest, formatNaira } from './journeyStore';

const NAVY = '#102345';
const DECLINE_RED = '#DC4545';

// Sample content for the design, not real CornerServe data.
const customerVerified = true;

const getInitials = (name) =>
  name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export default function ProviderRequestDetailsScreen({ navigation, route }) {
  // Which request is this? Use the id passed in, or the one the provider last opened.
  const { requests, selectedRequestId } = useJourney();
  const requestId = route?.params?.requestId ?? selectedRequestId;
  const request = requests[requestId];

  const handleMoreOptions = () => {
    Alert.alert('More Options', null, [
      {
        text: 'Report a Problem',
        onPress: () =>
          navigation.navigate('ReportProblem', {
            role: 'provider',
            service: request.service,
            party: request.customer,
            date: request.date,
          }),
      },
      { text: 'Get Help', onPress: () => {} },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleSendQuotation = () => {
    navigation.navigate('SendQuotation', { requestId: request.id });
  };

  const handleDecline = () => {
    Alert.alert(
      'Decline this request?',
      `${request.customer} will be notified that you are unavailable.`,
      [
        { text: 'Keep Request', style: 'cancel' },
        {
          text: 'Decline',
          style: 'destructive',
          onPress: () => {
            declineRequest(request.id);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.screen}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Request Details</Text>
        <TouchableOpacity onPress={handleMoreOptions}>
          <Text style={styles.moreIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* Customer card */}
        <View style={styles.customerCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(request.customer)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.customerName}>{request.customer}</Text>
            <Text style={styles.customerRole}>Customer</Text>
            <Text style={styles.customerLocation}>📍 {request.location}</Text>
            {customerVerified && (
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>✓ Verified Customer</Text>
              </View>
            )}
          </View>
        </View>

        {/* Service information */}
        <Text style={styles.sectionLabel}>SERVICE INFORMATION</Text>
        <View style={styles.card}>
          <Text style={styles.serviceName}>{request.service}</Text>
          <Text style={styles.detailText}>📍 {request.location}</Text>
          <Text style={styles.detailText}>📅 {request.date}</Text>
          <Text style={styles.detailText}>💰 Budget: {request.budget}</Text>
        </View>

        {/* Description */}
        <Text style={styles.sectionLabel}>WHAT THE CUSTOMER NEEDS</Text>
        <View style={styles.card}>
          <Text style={styles.descriptionText}>{request.description}</Text>
        </View>

        {/* Photos */}
        <Text style={styles.sectionLabel}>ATTACHED PHOTOS</Text>
        <View style={styles.photoRow}>
          <View style={styles.photoBox}>
            <Text style={styles.photoIcon}>📷</Text>
            <Text style={styles.photoText}>Photo 1</Text>
          </View>
          <View style={styles.photoBox}>
            <Text style={styles.photoIcon}>📷</Text>
            <Text style={styles.photoText}>Photo 2</Text>
          </View>
        </View>

        {/* What happens next depends on where the request is */}
        {request.status === 'quoted' && request.quote && (
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>
              Quotation sent: {formatNaira(request.quote.total)}
            </Text>
            <Text style={styles.infoText}>
              Awaiting customer response · valid for {request.quote.validity}
            </Text>
          </View>
        )}

        {request.status === 'accepted' && (
          <>
            <View style={styles.infoCard}>
              <Text style={[styles.infoTitle, { color: '#1e8e3e' }]}>
                ✓ Quotation accepted
              </Text>
              <Text style={styles.infoText}>
                This request is now a booked job
                {request.quote ? ` for ${formatNaira(request.quote.total)}` : ''}.
              </Text>
            </View>
            <TouchableOpacity
              style={styles.primaryButton}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('ProviderJobDetails', { requestId: request.id })
              }
            >
              <Text style={styles.primaryButtonText}>View Job</Text>
            </TouchableOpacity>
          </>
        )}

        {request.status === 'declined' && (
          <View style={styles.infoCard}>
            <Text style={[styles.infoTitle, { color: DECLINE_RED }]}>Declined</Text>
            <Text style={styles.infoText}>You declined this request.</Text>
          </View>
        )}

        {request.status === 'quote_declined' && (
          <View style={styles.infoCard}>
            <Text style={[styles.infoTitle, { color: DECLINE_RED }]}>
              Quotation declined
            </Text>
            <Text style={styles.infoText}>The customer declined your quotation.</Text>
          </View>
        )}

        {request.status === 'new' && (
          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.85}
            onPress={handleSendQuotation}
          >
            <Text style={styles.primaryButtonText}>Send Quotation</Text>
          </TouchableOpacity>
        )}

        {!!request.requestChatId && (
          <TouchableOpacity
            style={styles.secondaryButton}
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate('ProviderChat', {
                conversationId: request.requestChatId,
              })
            }
          >
            <Text style={styles.secondaryButtonText}>Message Customer</Text>
          </TouchableOpacity>
        )}

        {request.status === 'new' && (
          <TouchableOpacity style={styles.declineButton} onPress={handleDecline}>
            <Text style={styles.declineText}>Decline Request</Text>
          </TouchableOpacity>
        )}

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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
  },
  backArrow: {
    fontSize: 22,
    color: '#1a1a1a',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
  },
  moreIcon: {
    fontSize: 20,
    color: '#1a1a1a',
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  customerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCE7F5',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: NAVY,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  customerName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 2,
  },
  customerRole: {
    fontSize: 13,
    color: '#555',
    marginBottom: 4,
  },
  customerLocation: {
    fontSize: 13,
    color: '#555',
  },
  verifiedBadge: {
    backgroundColor: '#e6f4ea',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  verifiedText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1e8e3e',
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 24,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 10,
  },
  detailText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 6,
  },
  descriptionText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },

  photoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  photoBox: {
    width: '48%',
    height: 130,
    backgroundColor: '#CBD5E1',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoIcon: {
    fontSize: 28,
    marginBottom: 4,
  },
  photoText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },

  infoCard: {
    backgroundColor: '#DCE7F5',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#444',
    lineHeight: 19,
  },

  primaryButton: {
    backgroundColor: NAVY,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    borderWidth: 1.5,
    borderColor: NAVY,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 18,
  },
  secondaryButtonText: {
    color: NAVY,
    fontSize: 15,
    fontWeight: '600',
  },
  declineButton: {
    alignItems: 'center',
    paddingVertical: 6,
  },
  declineText: {
    fontSize: 14,
    fontWeight: '600',
    color: DECLINE_RED,
  },
});