/*
 * <license header>
 */

function getNominatimApiUrl () {
  if (typeof process !== 'undefined' && process.env && process.env.NOMINATIM_API_URL) {
    return process.env.NOMINATIM_API_URL;
  }
  return 'https://nominatim.openstreetmap.org/search';
}

function getAddressAutocompleteFieldName () {
  if (typeof process !== 'undefined' && process.env && process.env.ADDRESS_AUTOCOMPLETE_FIELD_NAME) {
    return process.env.ADDRESS_AUTOCOMPLETE_FIELD_NAME;
  }
  return 'address';
}

export { getNominatimApiUrl, getAddressAutocompleteFieldName };
