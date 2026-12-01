import { Alert, Linking } from 'react-native';
import { WEBSITE, PATHS, websiteIsSet } from './siteConfig';

const titles = {
  help: 'Help & Support',
  customerHelp: 'Help & Support',
  contact: 'Contact Support',
  faqs: 'FAQs',
  terms: 'Terms & Conditions',
  privacy: 'Privacy Policy',
  guidelines: 'Community Guidelines',
  about: 'About CornerServe',
};

// Opens a page of the CornerServe website in the phone's browser.
//   openWebPage('terms')   openWebPage('privacy')   openWebPage('customerHelp')
// The website address and the page names are set in siteConfig.js.
// If something is wrong, the message shows exactly what the app is trying to open.
export default function openWebPage(key) {
  const title = titles[key] || 'CornerServe website';

  if (!websiteIsSet()) {
    Alert.alert(
      title,
      'The website address has not been set in siteConfig.js yet.\n\nThe app currently sees:\n' + WEBSITE
    );
    return;
  }

  const url = WEBSITE.replace(/\/$/, '') + (PATHS[key] || '');
  Linking.openURL(url).catch(() => {
    Alert.alert(title, 'The page could not be opened.\n\nThe app tried:\n' + url);
  });
}

export { openWebPage };