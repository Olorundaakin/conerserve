import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Linking,
} from 'react-native';
import { customerConversations } from './conversations';
import { useJourney, formatNaira } from './journeyStore';

const NAVY = '#102345';
const ACCENT = '#0754B8';

// How far John's job has got, as the customer sees it (stage is set by the provider)
const stageLabels = [
  'Booking confirmed',
  'Provider on the way',
  'Provider arrived',
  'Service in progress',
  'Service completed',
];

// The booking card at the top of John's chat. It follows the journey and shows the
// amount John actually quoted.
function johnContext(status, job, fallback) {
  const amount = job.quote ? formatNaira(job.quote.total) : null;
  const base = { title: job.service };

  switch (status) {
    case 'none':
      return {
        ...base,
        lines: [`📅 ${job.date}`],
        status: 'Awaiting quote',
        dotColor: '#e0a100',
        textColor: '#b8860b',
        link: null,
        route: null,
      };
    case 'received':
      return {
        ...base,
        lines: [`📅 ${job.date}`, `💰 Quote: ${amount}`],
        status: 'Quote received',
        dotColor: ACCENT,
        textColor: ACCENT,
        link: 'View Quote →',
        route: 'QuoteReceived',
      };
    case 'accepted':
      return {
        ...base,
        lines: [`📅 ${job.date}`, `💰 ${amount}`],
        status: job.paid ? 'Paid' : stageLabels[job.stage],
        dotColor: '#2ecc71',
        textColor: '#1e8e3e',
        link: 'View Booking →',
        route: 'BookingDetails',
      };
    case 'declined':
      return {
        ...base,
        lines: [`💰 Quote: ${amount}`],
        status: 'Quote declined',
        dotColor: '#94A3B8',
        textColor: '#58677D',
        link: null,
        route: null,
      };
    case 'unavailable':
      return {
        ...base,
        lines: [`📅 ${job.date}`],
        status: 'Provider unavailable',
        dotColor: '#94A3B8',
        textColor: '#58677D',
        link: null,
        route: null,
      };
    default:
      return fallback;
  }
}

// One chat screen for every provider. Open it with the conversation to show:
//   navigation.navigate('Chat', { conversationId: 'sarahCleaning' })
// Without an id it shows John Plumbing Services, as before.
// Only the name, the messages, the booking details and the status change.
export default function ChatScreen({ navigation, route }) {
  const conversationId = customerConversations[route?.params?.conversationId]
    ? route.params.conversationId
    : 'john';
  const conversation = customerConversations[conversationId];

  // John's card follows the journey: awaiting quote, quote received, confirmed and
  // each step of the job, or declined.
  const { quotes, requests } = useJourney();
  const ctx =
    conversationId === 'john'
      ? johnContext(quotes.john, requests.sarah, conversation.context)
      : conversation.context;

  const [messages, setMessages] = useState(conversation.messages);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (inputText.trim() === '') return;

    const newMessage = {
      id: Date.now().toString(),
      sender: 'customer',
      text: inputText.trim(),
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  const handleCall = () => {
    Linking.openURL('tel:+2348012345678');
  };

  // Opens the Report a Problem screen with this conversation's booking attached.
  const openReport = (presetIssue) =>
    navigation.navigate('ReportProblem', { ...conversation.report, presetIssue });

  const handleMoreOptions = () => {
    Alert.alert(
      'More Options',
      null,
      [
        {
          text: 'Report User',
          style: 'destructive',
          onPress: () => openReport('Inappropriate behaviour'),
        },
        { text: 'Block User', style: 'destructive', onPress: () => {} },
        { text: 'Report a Problem', onPress: () => openReport() },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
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

        <View style={styles.headerCenter}>
          <Text style={styles.headerName}>{conversation.name}</Text>
          <Text style={[styles.headerStatus, { color: conversation.subtitleColor }]}>
            {conversation.subtitle}
          </Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity onPress={handleCall} style={{ marginRight: 16 }}>
            <Text style={styles.headerIcon}>📞</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleMoreOptions}>
            <Text style={styles.headerIcon}>⋯</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Booking context card */}
      <TouchableOpacity
        style={styles.bookingCard}
        activeOpacity={ctx.route ? 0.7 : 1}
        onPress={() => ctx.route && navigation.navigate(ctx.route)}
      >
        <Text style={styles.bookingTitle}>{ctx.title}</Text>
        {ctx.lines.map((line) => (
          <Text key={line} style={styles.bookingDetail}>{line}</Text>
        ))}
        <View style={styles.statusRow}>
          <View style={[styles.greenDot, { backgroundColor: ctx.dotColor }]} />
          <Text style={[styles.statusText, { color: ctx.textColor }]}>{ctx.status}</Text>
        </View>
        {ctx.link && <Text style={styles.viewBookingLink}>{ctx.link}</Text>}
      </TouchableOpacity>

      {/* Messages */}
      <ScrollView
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContainer}
      >
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.bubbleRow,
              msg.sender === 'customer' ? styles.bubbleRowRight : styles.bubbleRowLeft,
            ]}
          >
            <View
              style={[
                styles.bubble,
                msg.sender === 'customer' ? styles.bubbleCustomer : styles.bubbleProvider,
              ]}
            >
              <Text
                style={
                  msg.sender === 'customer' ? styles.bubbleTextCustomer : styles.bubbleTextProvider
                }
              >
                {msg.text}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Message input */}
      <View style={styles.inputRow}>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>＋</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.textInput}
          placeholder="Type a message..."
          placeholderTextColor="#94A3B8"
          value={inputText}
          onChangeText={setInputText}
          multiline
        />
        <TouchableOpacity onPress={handleSend}>
          <Text style={styles.sendButton}>➤</Text>
        </TouchableOpacity>
      </View>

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
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 55,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
  },
  backArrow: {
    fontSize: 22,
    color: '#1a1a1a',
    marginRight: 12,
  },
  headerCenter: {
    flex: 1,
  },
  headerName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: NAVY,
  },
  headerStatus: {
    fontSize: 12,
    color: '#2ecc71',
    fontWeight: '600',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 18,
  },
  bookingCard: {
    backgroundColor: '#DCE7F5',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    padding: 14,
  },
  bookingTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: NAVY,
    marginBottom: 4,
  },
  bookingDetail: {
    fontSize: 12,
    color: '#444',
    marginBottom: 3,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 6,
  },
  greenDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#2ecc71',
    marginRight: 5,
  },
  statusText: {
    fontSize: 12,
    color: '#1e8e3e',
    fontWeight: '600',
  },
  viewBookingLink: {
    fontSize: 12,
    fontWeight: '600',
    color: ACCENT,
  },
  messagesList: {
    flex: 1,
  },
  messagesContainer: {
    padding: 16,
  },
  bubbleRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  bubbleRowLeft: {
    justifyContent: 'flex-start',
  },
  bubbleRowRight: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '78%',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  bubbleProvider: {
    backgroundColor: '#ffffff',
    borderBottomLeftRadius: 4,
  },
  bubbleCustomer: {
    backgroundColor: NAVY,
    borderBottomRightRadius: 4,
  },
  bubbleTextProvider: {
    fontSize: 14,
    color: '#1a1a1a',
    lineHeight: 20,
  },
  bubbleTextCustomer: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#CBD5E1',
  },
  addButton: {
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  addButtonText: {
    fontSize: 24,
    color: ACCENT,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    maxHeight: 100,
    marginHorizontal: 8,
  },
  sendButton: {
    fontSize: 24,
    color: ACCENT,
    paddingHorizontal: 6,
    paddingBottom: 6,
  },
});