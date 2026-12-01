// One place that decides whether John Plumbing Services shows the "Verified Provider"
// badge. Change it here and every screen that imports it follows.
//
// Rule: only set this to true once CornerServe has actually reviewed and approved
// the identity documents John submitted. Until then the badge must not appear.
export const johnIdentityApproved = true;