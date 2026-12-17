/**
 * Site-wide contact details.
 *
 * Every page, the footer, the structured data and the contact API read their
 * email address, phone number and office address from here, so a change only
 * ever has to be made in ONE place. (Before this file existed the email was
 * hard-coded in four different components and they had drifted apart.)
 */

export const SITE_NAME = "LO Platforms";

export const SITE_URL = "https://loplatforms.com";

// Public inbox shown on the site AND the inbox that receives contact-form
// messages. The API route can override the recipient with the CONTACT_TO
// environment variable without touching code.
export const CONTACT_EMAIL = "theloplatforms@gmail.com";

export const CONTACT_PHONE_DISPLAY = "+234 701 187 1220";

// tel: links must not contain spaces
export const CONTACT_PHONE_LINK = "tel:+2347011871220";

export const OFFICE_ADDRESS = {
  street: "1551 Lycée Place",
  city: "Ottawa",
  postalCode: "K1G 4B5",
  country: "Canada",
};
