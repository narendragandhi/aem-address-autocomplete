/*
 * <license header>
 */

import { getNominatimApiUrl } from "./web-config.js";

const getAddressComponent = (address, types) => {
  for (const type of types) {
    const found = address.find(component => component.type === type);
    if (found) return found;
  }
  return null;
};

const parseNominatimResponse = (result) => {
  const addressObj = result.address || {};
  return {
    address: result.display_name.split(',')[0],
    fullAddress: result.display_name,
    city: addressObj.city || addressObj.town || addressObj.village || addressObj.municipality || '',
    state: addressObj.state || '',
    postalCode: addressObj.postcode || '',
    lat: result.lat,
    lon: result.lon
  };
};

export default (element, callback) => {
  let debounceTimer = null;
  let currentFetchController = null;

  const fetchAddresses = async (query) => {
    if (!query || query.length < 3) {
      return [];
    }

    if (currentFetchController) {
      currentFetchController.abort();
    }
    currentFetchController = new AbortController();

    try {
      const params = new URLSearchParams({
        q: query,
        format: 'jsonv2',
        addressdetails: '1',
        limit: '5',
        countrycodes: 'us'
      });

      const response = await fetch(`${getNominatimApiUrl()}?${params}`, {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'AddressAutocomplete/1.0'
        },
        signal: currentFetchController.signal
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch addresses: ${response.status}`);
      }

      const data = await response.json();
      return data.map(parseNominatimResponse);
    } catch (error) {
      if (error.name === 'AbortError') {
        return [];
      }
      console.error('Error fetching addresses:', error);
      return [];
    }
  };

  const handleInput = async (e) => {
    const query = e.target.value;

    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    if (!query || query.length < 3) {
      callback([]);
      return;
    }

    debounceTimer = setTimeout(async () => {
      const addresses = await fetchAddresses(query);
      callback(addresses);
    }, 300);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  };

  element.addEventListener('input', handleInput);
  element.addEventListener('keydown', handleKeyDown);

  return {
    destroy: () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
      if (currentFetchController) {
        currentFetchController.abort();
      }
      element.removeEventListener('input', handleInput);
      element.removeEventListener('keydown', handleKeyDown);
    }
  };
};
