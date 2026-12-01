import React, { useState, useRef } from 'react';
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
import { providerConversations } from './conversations';

const quickReplies = [
  "I'm on my way",
  "I'll arrive in 15 minutes",
  'Please send a photo',
  "I've sent my quotation",
];

// One chat screen for every customer. Open it with the conversation to show:
//   navigation.navigate('ProviderChat', { conversationId: 'michael' })
// Only the name, the messages, the request or job details and the status change.
export default function ProviderChatScreen({ navigation, route }) {
  const conversation =
    providerConversations[route?.params?.conversationId] ?? providerConversations.sarah;
  const ctx = conversation.context;

  const [messages, setMessages] = useState(conversation.messages);
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef(null);

  const handleSend = () => {
    if (inputText.trim() === '') return;

    const newMessage = {
      id: Date.now().toString(),
      sender: 'provider',
      text: inputText.trim(),
    };

    setMessages([...messages, newMessage]);
    setInputText('');
  };

  const handleCall = () => {
    Linking.openURL('tel:+2348012345678');
  };

  const handleAttach = () => {
    Alert.alert('Attachments', 'Photo and file sharing will be added later.');
  };

  // Opens the Report a Problem screen with this conversation's booking or request attached.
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

      {/* Request or job context card */}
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
          <View style={[styles.amberDot, { backgroundColor: ctx.dotColor }]} />
          <Text style={[styles.statusText, { color: ctx.textColor }]}>{ctx.status}</Text>
        </View>
        {ctx.link && <Text style={styles.viewBookingLink}>{ctx.link}</Text>}
      </TouchableOpacity>

      {/* Messages */}
      <ScrollView
        ref={scrollRef}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContainer}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.bubbleRow,
              msg.sender === 'provider' ? styles.bubbleRowRight : styles.bubbleRowLeft,
            ]}
          >
            <View
              style={[
                styles.bubble,
                msg.sender === 'provider' ? styles.bubbleProvider : styles.bubbleCustomer,
              ]}
            >
              <Text
                style={
                  msg.sender === 'provider' ? styles.bubbleTextProvider : styles.bubbleTextCustomer
                }
              >
                {msg.text}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Quick replies */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.quickRow}
        contentContainerStyle={styles.quickContent}
        keyboardShouldPersistTaps="handled"
      >
        {quickReplies.map((reply) => (
          <TouchableOpacity
            key={reply}
            style={styles.quickChip}
            onPress={() => setInputText(reply)}
          >
            <Text style={styles.quickText}>{reply}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Message input */}
      <View style={styles.inputRow}>
        <TouchableOpacity style={styles.addButton} onPress={handleAttach}>
          <Text style={styles.addButtonText}>＋</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.textInput}
          placeholder="Type a message..."
          placeholderTextColor="#999"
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
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 55,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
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
    color: '#102345',
  },
  headerStatus: {
    fontSize: 12,
    color: '#1e8e3e',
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
    backgroundColor: '#eaf1fb',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    padding: 14,
  },
  bookingTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#102345',
    marginBottom: 4,
  },
  bookingDetail: {
    fontSize: 12,
    color: '#333',
    marginBottom: 3,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 6,
  },
  amberDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#e0a100',
    marginRight: 5,
  },
  statusText: {
    fontSize: 12,
    color: '#b8860b',
    fontWeight: '600',
  },
  viewBookingLink: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0047AB',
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
  bubbleCustomer: {
    backgroundColor: '#f4f6fb',
    borderBottomLeftRadius: 4,
  },
  bubbleProvider: {
    backgroundColor: '#0047AB',
    borderBottomRightRadius: 4,
  },
  bubbleTextCustomer: {
    fontSize: 14,
    color: '#1a1a1a',
    lineHeight: 20,
  },
  bubbleTextProvider: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
  },
  quickRow: {
    flexGrow: 0,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  quickContent: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  quickChip: {
    backgroundColor: '#f4f6fb',
    borderWidth: 1,
    borderColor: '#e1e6f0',
    borderRadius: 16,
    paddingVertical: 7,
    paddingHorizontal: 12,
    marginRight: 8,
  },
  quickText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#102345',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  addButton: {
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  addButtonText: {
    fontSize: 24,
    color: '#0047AB',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#f4f6fb',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    maxHeight: 100,
    marginHorizontal: 8,
  },
  sendButton: {
    fontSize: 24,
    color: '#0047AB',
    paddingHorizontal: 6,
    paddingBottom: 6,
  },
});