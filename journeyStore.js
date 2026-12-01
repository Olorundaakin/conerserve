// A tiny shared memory for the prototype, so one screen can change what another screen
// shows. Example: sending a quotation on the provider side changes the request card on
// the Requests screen, and accepting a quote on the customer side creates the job on the
// provider's Jobs screen.
//
// THE DEMO CAST
//   Provider: John Plumbing Services (the Android phone)
//   Customer: Sarah Johnson, the owner of the customer account (the iPhone)
//   (Sarah Cleaning Services and Michael Ade are only background examples.)
//
// TWO PHONES: each phone keeps its own copy of this memory, so on their own they cannot
// see each other. To fix that, both phones sync with a tiny server running on your PC
// (server.js). Put your PC's address here, for example 'http://192.168.1.23:3000'
// (run `ipconfig` on the PC and use the IPv4 address). Leave it as '' to run on one
// phone only, with no server.
const SERVER_URL = '';
const POLL_MS = 1000;

import { useSyncExternalStore } from 'react';

// ---------------------------------------------------------------------------
// CUSTOMER SIDE: John Plumbing Services as the customer sees it. This is now driven
// by what the provider does (see sendQuotation and declineRequest below).
//   'idle'        = the customer has not sent John a request yet
//   'none'        = the request was sent and John has not answered yet
//   'received'    = John has sent a quote and the customer has not answered yet
//   'accepted'    = the quote was accepted and the booking is confirmed
//   'declined'    = the customer declined the quote
//   'unavailable' = John declined the request
// ---------------------------------------------------------------------------
const START_STATUS = 'idle';

// ---------------------------------------------------------------------------
// PROVIDER SIDE: each request carries its whole life in one record.
//   status: 'new'            customer asked, provider has not answered
//           'quoted'         provider sent a quotation, waiting for the customer
//           'accepted'       customer accepted, so it is now a job
//           'declined'       provider declined the request
//           'quote_declined' customer declined the quotation
//   stage (only matters once accepted):
//           0 Booking Confirmed, 1 On The Way, 2 Arrived, 3 In Progress, 4 Completed
// ---------------------------------------------------------------------------
const makeRequests = () => ({
  sarah: {
    id: 'sarah',
    customer: 'Sarah Johnson',
    // These are filled in when Sarah sends the request on the Request Service screen
    service: '',
    description: '',
    location: '', // the general area, which is all the provider sees at first
    address: '', // the exact address, shown to the provider once the job is booked
    date: '',
    budget: '',
    received: '',
    conversationId: 'sarah', // must match an id in conversations.js
    requestChatId: 'sarah-request', // the chat opened from Request Details
    status: 'draft', // 'draft' = not sent yet, so the provider does not see it
    stage: 0,
    quote: null,
    paid: false,
    review: null,
  },
  michael: {
    id: 'michael',
    customer: 'Michael Ade',
    service: 'Bathroom Pipe Repair',
    description: 'A pipe in my bathroom is leaking and needs to be repaired.',
    location: 'Akure, Ondo State',
    date: 'Tomorrow, 10:00 AM',
    budget: '₦15,000 – ₦20,000',
    received: '1 hour ago',
    conversationId: null,
    requestChatId: null,
    status: 'new',
    stage: 0,
    quote: null,
    paid: false,
    review: null,
  },
});

// Everything that is shared between the two phones
const makeShared = () => ({
  quotes: { john: START_STATUS },
  requests: makeRequests(),
  requestOrder: ['sarah', 'michael'],
});

// selectedRequestId is only about which request THIS phone is looking at,
// so it is never sent to the other phone.
let state = { ...makeShared(), selectedRequestId: 'sarah' };

const listeners = new Set();

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const notify = () => listeners.forEach((listener) => listener());

// Use for anything the other phone should see
const update = (changes) => {
  state = { ...state, ...changes };
  notify();
  pushToServer();
};

// ---------------------------------------------------------------------------
// Sync with server.js so the two phones see the same thing.
// Every change is sent to the server, and every second this phone asks the server
// whether the other phone changed something. If SERVER_URL is '' none of this runs.
// ---------------------------------------------------------------------------
let seenVersion = -1; // the last server version this phone has seen
let pending = 0; // changes still on their way to the server
let polling = false;

const sharedPart = () => ({
  quotes: state.quotes,
  requests: state.requests,
  requestOrder: state.requestOrder,
});

async function pushToServer() {
  if (!SERVER_URL) return;
  pending += 1;
  try {
    const res = await fetch(`${SERVER_URL}/state`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: sharedPart() }),
    });
    const data = await res.json();
    seenVersion = data.version;
  } catch (e) {
    // The server is not reachable: this phone just carries on by itself.
  } finally {
    pending -= 1;
  }
}

async function pollServer() {
  if (!SERVER_URL || polling || pending > 0) return;
  polling = true;
  try {
    const res = await fetch(`${SERVER_URL}/state`);
    const data = await res.json();
    if (pending > 0 || data.version === seenVersion) return;
    seenVersion = data.version;
    if (data.state === null) {
      // The server is new or was reset: start again from the sample data
      state = { ...state, ...makeShared() };
      notify();
      pushToServer();
    } else {
      state = { ...state, ...data.state };
      notify();
    }
  } catch (e) {
    // Server not reachable right now, try again at the next tick.
  } finally {
    polling = false;
  }
}

if (SERVER_URL) {
  pollServer();
  setInterval(pollServer, POLL_MS);
}

const updateRequest = (id, changes) => {
  const current = state.requests[id];
  if (!current) return;
  update({ requests: { ...state.requests, [id]: { ...current, ...changes } } });
};

// ---------------------------------------------------------------------------
// Customer side
// ---------------------------------------------------------------------------
export function setQuoteStatus(providerId, status) {
  let requests = state.requests;

  // Demo bridge: in this prototype the customer's "John" quote is the answer to the
  // quotation the provider sent for Sarah's request. Accepting it creates the job
  // on the provider side; declining it marks the quotation as declined.
  const sarah = requests.sarah;
  if (providerId === 'john' && sarah && sarah.status === 'quoted') {
    if (status === 'accepted') {
      requests = { ...requests, sarah: { ...sarah, status: 'accepted', stage: 0 } };
    }
    if (status === 'declined') {
      requests = { ...requests, sarah: { ...sarah, status: 'quote_declined' } };
    }
  }

  update({ quotes: { ...state.quotes, [providerId]: status }, requests });
}

// ---------------------------------------------------------------------------
// Provider side
// ---------------------------------------------------------------------------

// Remember which request the provider is looking at, so screens opened without a
// requestId parameter still know which one it is.
export function selectRequest(id) {
  if (state.requests[id]) {
    state = { ...state, selectedRequestId: id };
    notify();
  }
}

// Demo bridge: Sarah's request on the provider side is the same job as John's card on
// the customer side, so what the provider does here also changes what the customer sees.
export function sendQuotation(id, quote) {
  const request = state.requests[id];
  if (!request) return;
  update({
    requests: { ...state.requests, [id]: { ...request, status: 'quoted', quote } },
    quotes: id === 'sarah' ? { ...state.quotes, john: 'received' } : state.quotes,
  });
}

// Customer side: Sarah sends John a request from the Request Service screen.
// Sending again after a finished or declined job starts a fresh request.
export function sendRequest(data) {
  const current = state.requests.sarah;
  update({
    requests: {
      ...state.requests,
      sarah: {
        ...current,
        ...data,
        received: 'Just now',
        status: 'new',
        stage: 0,
        quote: null,
        paid: false,
        review: null,
      },
    },
    quotes: { ...state.quotes, john: 'none' },
  });
}

// A new request is allowed when there is no open one with John
export function canSendRequest(request) {
  if (request.status === 'draft') return true;
  if (request.status === 'declined' || request.status === 'quote_declined') return true;
  return request.status === 'accepted' && request.stage === 4 && request.paid;
}

export function declineRequest(id) {
  const request = state.requests[id];
  if (!request) return;
  update({
    requests: { ...state.requests, [id]: { ...request, status: 'declined' } },
    quotes: id === 'sarah' ? { ...state.quotes, john: 'unavailable' } : state.quotes,
  });
}

export function setJobStage(id, stage) {
  updateRequest(id, { stage });
}

// Customer side, after the provider marks the job as completed
export function markPaid(id) {
  updateRequest(id, { paid: true });
}

export function submitReview(id, review) {
  updateRequest(id, { review });
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export const formatNaira = (n) => '₦' + Number(n).toLocaleString('en-NG');

// Which tab of the provider's Requests screen a request belongs to.
export function requestTabFor(request) {
  switch (request.status) {
    case 'draft':
      return null; // not sent yet
    case 'new':
      return 'New';
    case 'quoted':
      return 'Quoted';
    case 'accepted':
      return 'Booked';
    default:
      return 'Declined'; // 'declined' and 'quote_declined'
  }
}

// Which tab of the provider's Jobs screen a request belongs to (null = not a job yet).
// Change the "stage >= 1" rule if you want jobs to stay Upcoming until "Start Service".
export function jobTabFor(request) {
  if (request.status !== 'accepted') return null;
  if (request.stage >= 4) return 'Completed';
  if (request.stage >= 1) return 'Active';
  return 'Upcoming';
}

// For the customer's Booking Details tracker, which has 6 steps:
// 0 Request Sent, 1 Quote Received, 2 Booking Confirmed,
// 3 Provider On The Way, 4 Service In Progress, 5 Service Completed.
// Pass the provider's stage and get the customer's step.
export function customerTrackerStep(stage) {
  return [2, 3, 3, 4, 5][stage] ?? 2;
}

// Use inside a screen: const { quotes, requests, requestOrder } = useJourney();
export function useJourney() {
  return useSyncExternalStore(subscribe, () => state);
}