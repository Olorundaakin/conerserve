// Sample chat conversations for the design, not real CornerServe data.
//
// ONE chat screen is used for every conversation. Only this information changes:
// the person's name, the messages, the booking or request details, and the status.
// The layout stays the same.
//
// Provider side (a provider chatting with a customer): used by ProviderChatScreen.js
// Customer side (a customer chatting with a provider): used by ChatScreen.js
//
// How to open a chat:
//   navigation.navigate('ProviderChat', { conversationId: 'michael' })
//   navigation.navigate('Chat', { conversationId: 'john' })

const AMBER = '#e0a100';
const AMBER_TEXT = '#b8860b';
const GREEN = '#2ecc71';
const GREEN_TEXT = '#1e8e3e';
const GREY = '#94A3B8';
const GREY_TEXT = '#58677D';

export const providerConversations = {
  // Sarah, booking confirmed (matches Messages and Jobs)
  sarah: {
    name: 'Sarah Johnson',
    subtitle: '✓ Verified Customer',
    subtitleColor: GREEN_TEXT,
    context: {
      title: 'Kitchen Sink Repair',
      lines: ['📅 Today · 2:00 PM', '💰 Agreed amount: ₦12,500'],
      status: 'Confirmed',
      dotColor: GREEN,
      textColor: GREEN_TEXT,
      link: 'View Job →',
      route: 'ProviderJobDetails',
    },
    messages: [
      { id: '1', sender: 'customer', text: 'Hello, my kitchen sink is leaking underneath. Can you come today?' },
      { id: '2', sender: 'provider', text: 'Yes, I can be there at 2 PM.' },
      { id: '3', sender: 'customer', text: 'Are you still coming by 2 PM?' },
    ],
    report: {
      role: 'provider',
      bookingRef: 'CS-2026-00125',
      service: 'Kitchen Sink Repair',
      party: 'Sarah Johnson',
      date: '14 November 2026',
      status: 'Confirmed',
    },
  },

  // Sarah, request stage (opened from the request details screen)
  'sarah-request': {
    name: 'Sarah Johnson',
    subtitle: '✓ Verified Customer',
    subtitleColor: GREEN_TEXT,
    context: {
      title: 'Kitchen Sink Repair',
      lines: ['📅 Today · 2:00 PM', '💰 Budget: ₦10,000 – ₦15,000'],
      status: 'Awaiting your quotation',
      dotColor: AMBER,
      textColor: AMBER_TEXT,
      link: 'View Request →',
      route: 'ProviderRequestDetails',
    },
    messages: [
      { id: '1', sender: 'customer', text: 'Hello, my kitchen sink is leaking underneath. Can you come today?' },
      { id: '2', sender: 'provider', text: 'Hello Sarah, yes I can. Could you send a photo of the pipe under the sink?' },
      { id: '3', sender: 'customer', text: "I've attached two photos to my request. Water keeps collecting in the cabinet." },
    ],
    report: {
      role: 'provider',
      service: 'Kitchen Sink Repair',
      party: 'Sarah Johnson',
      date: 'Today, 2:00 PM',
    },
  },

  // Michael, quotation sent and waiting for his answer
  michael: {
    name: 'Michael Ade',
    subtitle: 'Customer',
    subtitleColor: GREY_TEXT,
    context: {
      title: 'Bathroom Pipe Repair',
      lines: ['📅 Tomorrow · 10:00 AM', '💰 Your quotation: ₦18,000'],
      status: 'Awaiting customer response',
      dotColor: AMBER,
      textColor: AMBER_TEXT,
      link: null,
      route: null,
    },
    messages: [
      { id: '1', sender: 'customer', text: 'Hi, I need a pipe repaired in my bathroom. Are you available tomorrow?' },
      { id: '2', sender: 'provider', text: "Hello Michael, yes. I've sent you my quotation." },
      { id: '3', sender: 'customer', text: 'Thank you for the quotation.' },
    ],
    report: {
      role: 'provider',
      service: 'Bathroom Pipe Repair',
      party: 'Michael Ade',
      date: 'Tomorrow, 10:00 AM',
    },
  },

  // David, job completed
  david: {
    name: 'David James',
    subtitle: 'Customer',
    subtitleColor: GREY_TEXT,
    context: {
      title: 'Water Pipe Repair',
      lines: ['📅 Monday', '💰 ₦15,000'],
      status: 'Completed',
      dotColor: GREY,
      textColor: GREY_TEXT,
      link: null,
      route: null,
    },
    messages: [
      { id: '1', sender: 'provider', text: 'The repair is done. Please check the pipe and let me know if all is well.' },
      { id: '2', sender: 'customer', text: 'The repair was completed successfully.' },
    ],
    report: {
      role: 'provider',
      service: 'Water Pipe Repair',
      party: 'David James',
      date: 'Monday',
      status: 'Completed',
    },
  },
};

export const customerConversations = {
  // John, booking confirmed
  john: {
    name: 'John Plumbing Services',
    subtitle: '🟢 Available',
    subtitleColor: GREEN,
    context: {
      title: 'Kitchen Sink Repair',
      lines: ['📅 Today · 2:00 PM', '💰 ₦12,500'],
      status: 'Confirmed',
      dotColor: GREEN,
      textColor: GREEN_TEXT,
      link: 'View Booking →',
      route: 'BookingConfirmed',
    },
    messages: [
      { id: '1', sender: 'provider', text: "Hi! I'll be available around 2 PM. Please make sure I can access the kitchen area." },
      { id: '2', sender: 'customer', text: "Sure, no problem. I'll be around." },
      { id: '3', sender: 'provider', text: "Great. I'll let you know when I'm on my way." },
    ],
    report: {
      role: 'customer',
      bookingRef: 'CS-2026-00125',
      service: 'Kitchen Sink Repair',
      party: 'John Plumbing Services',
      date: '14 November 2026',
      status: 'Confirmed',
    },
  },

  // Sarah Cleaning Services, waiting for confirmation
  sarahCleaning: {
    name: 'Sarah Cleaning Services',
    subtitle: '🟢 Available',
    subtitleColor: GREEN,
    context: {
      title: 'House Cleaning',
      lines: ['📅 Tomorrow · 10:00 AM', '💰 From ₦8,000'],
      status: 'Awaiting Confirmation',
      dotColor: AMBER,
      textColor: AMBER_TEXT,
      link: 'View Bookings →',
      route: 'Bookings',
    },
    messages: [
      { id: '1', sender: 'customer', text: 'Hello, I would like my house cleaned tomorrow morning.' },
      { id: '2', sender: 'provider', text: "Hi! I'll confirm the booking shortly." },
    ],
    report: {
      role: 'customer',
      service: 'House Cleaning',
      party: 'Sarah Cleaning Services',
      date: 'Tomorrow, 10:00 AM',
    },
  },

  // Mike Electrical Services, a quote was requested
  mikeElectrical: {
    name: 'Mike Electrical Services',
    subtitle: '🟢 Available',
    subtitleColor: GREEN,
    context: {
      title: 'Electrical Repair',
      lines: ['📅 Date to be agreed', '💰 Quotation requested'],
      status: 'Awaiting quotation',
      dotColor: AMBER,
      textColor: AMBER_TEXT,
      link: null,
      route: null,
    },
    messages: [
      { id: '1', sender: 'customer', text: 'Hello, one of my sockets is not working. Can you take a look?' },
      { id: '2', sender: 'provider', text: "Hi! I'll check my schedule and send you a quotation." },
    ],
    report: {
      role: 'customer',
      service: 'Electrical Repair',
      party: 'Mike Electrical Services',
    },
  },
};