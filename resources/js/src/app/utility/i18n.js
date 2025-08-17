import { setLocaleData } from "@wordpress/i18n";

/**
 * Sets the l10n for the given textdomain in Jed.
 *
 * All the locale data should be available in the l10nNamespace.
 *
 * @param {string} textdomain      The textdomain to set the locale data for.
 * @param {string} [l10nNamespace] The global namespace to get the localization
 *                                 data from.
 *
 * @returns {void}
 */
export function setTextdomainL10n(
  textdomain,
  l10nNamespace = "projectHuddleJSL10n"
) {
  let translations =
    window?.[l10nNamespace]?.[textdomain]?.locale_data?.messages;
  // get([l10nNamespace, textdomain, "locale_data", "messages"], window );

  if (!translations) {
    translations = window?.[l10nNamespace]?.[textdomain]?.[textdomain];
    //[get([l10nNamespace, textdomain, textdomain], window);
  }

  if (!translations) {
    // Jed needs to have meta information in the object keyed by an empty string.
    setLocaleData({ "": {} }, textdomain);
  } else {
    setLocaleData(translations, textdomain);
  }
}

/**
 * Configures the l10n for wordpress-seo-js.
 *
 * We call translation functions using `@wordpress/i18n` so we need to register
 * all our strings there too. This function does that.
 *
 * @returns {void}
 */
export function setProjectHuddleL10n() {
  setTextdomainL10n("project-huddle");
}
