// Who the account is for, and which mode the app is in right now.
//   accountType: 'customer' | 'provider' | 'both'   (set on the Purpose screen)
//   activeMode:  'customer' | 'provider'            (only switchable when 'both')
// A person who chose only one role never sees the other mode or the switch button.
// It lives on this phone and resets when the app reloads. With accounts, both values will
// come from the account itself (and the server must refuse actions for a role the account
// does not have).
import { useSyncExternalStore } from 'react';

// FOR TESTING: the account type the app starts with before the Purpose screen sets one.
// Try 'customer', 'provider' and 'both' to see each case.
const DEMO_ACCOUNT_TYPE = 'both';

// The provider listing that belongs to this account, so a 'both' account never sees or
// requests its own service as a customer. With real accounts this comes from the account.
// In the demo it is null, because Sarah (customer) and John (provider) are different
// people. To test the rule, set it to 'john' (then John disappears from the customer side).
const DEMO_OWN_PROVIDER_ID = null;

let state = {
  ownProviderId: DEMO_OWN_PROVIDER_ID,
  accountType: DEMO_ACCOUNT_TYPE,
  activeMode: DEMO_ACCOUNT_TYPE === 'provider' ? 'provider' : 'customer',
  // A provider only receives requests once their profile is set up
  providerSetupDone: true,
};
const listeners = new Set();

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const update = (changes) => {
  state = { ...state, ...changes };
  listeners.forEach((listener) => listener());
};

// Called by the Purpose screen. 'both' starts in Customer Mode.
export function setAccountType(type) {
  update({
    accountType: type,
    activeMode: type === 'provider' ? 'provider' : 'customer',
    providerSetupDone: type === 'customer', // a new provider still has to set up
  });
}

export function setActiveMode(mode) {
  // Only a role the account has can be active
  const allowed =
    state.accountType === 'both' || state.accountType === mode;
  if (allowed) update({ activeMode: mode });
}

// A single-role user adds the other role later from their Profile
export function addRole(role) {
  update({
    accountType: 'both',
    providerSetupDone: role === 'provider' ? false : state.providerSetupDone,
  });
}

export function completeProviderSetup() {
  update({ providerSetupDone: true });
}

// True when this provider listing is the account's own (only a 'both' account has one
// that a customer could otherwise find).
export function isOwnListing(account, providerId) {
  return (
    account.accountType === 'both' &&
    !!account.ownProviderId &&
    account.ownProviderId === providerId
  );
}

// Use inside a screen: const { accountType, activeMode } = useAccountMode();
export function useAccountMode() {
  return useSyncExternalStore(subscribe, () => state);
}