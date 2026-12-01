// The customer's chosen location, shared by the Home, Explore and Choose Location screens.
// It only lives on this phone (it is not part of the provider/customer journey), and it
// resets when the app reloads. With accounts, it will be saved on the customer's profile.
import { useSyncExternalStore } from 'react';

let location = { city: 'Akure', state: 'Ondo State' };
const listeners = new Set();

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function setLocation(city, state) {
  location = { city, state };
  listeners.forEach((listener) => listener());
}

// Use inside a screen: const { city, state } = useLocation();
export function useLocation() {
  return useSyncExternalStore(subscribe, () => location);
}