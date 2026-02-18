/*
 * <license header>
 */

import React from "react";

function ExtensionRegistration() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Address Autocomplete Extension</h1>
      <p style={{ color: '#666' }}>
        This extension provides address autocomplete using OpenStreetMap (Nominatim).
      </p>
      <p style={{ color: '#666' }}>
        Navigate to <code>/#/address-autocomplete-field</code> to see the field in action.
      </p>
    </div>
  );
}

export default ExtensionRegistration;
