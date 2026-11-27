// Local testing only: set an address here to override the CMS contact email.
// Leave this empty to use the email managed in Sanity Studio instead.
export const CONTACT_EMAIL_OVERRIDE = "";

export function getContactEmail(cmsEmail = "") {
  return CONTACT_EMAIL_OVERRIDE.trim() || cmsEmail;
}
