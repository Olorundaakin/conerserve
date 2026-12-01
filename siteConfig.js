// Set your CornerServe website address here, once. Every screen that opens a
// website page (Help & Support, Terms, Privacy Policy, About) uses this file.
//
// WEBSITE is your live GitHub Pages address (no slash at the end).
// Each path below is the real file name of a page on your website.

export const WEBSITE = 'https://olorundaakin.github.io/conerserve';

export const PATHS = {
  help: '/help-center.html', // Help Centre (used by the provider screens)
  customerHelp: '/help-center.html', // Help Centre (used by the customer screens)
  contact: '/contact.html',
  faqs: '/faqs.html',
  terms: '/terms-of-service.html',
  privacy: '/privacy-policy.html',
  guidelines: '/community-guideline.html',
  about: '/about.html',
};

export const websiteIsSet = () => !WEBSITE.includes('YOUR-WEBSITE-URL');