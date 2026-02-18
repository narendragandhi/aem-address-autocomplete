/*
 * <license header>
 */

import React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { HashRouter as Router, Route, Switch } from "react-router-dom";
import ExtensionRegistration from "./ExtensionRegistration.jsx";
import AddressAutocompleteField from "./AddressAutocompleteField.jsx";

function App() {
  return (
    <Router>
      <ErrorBoundary onError={onError} FallbackComponent={fallbackComponent}>
        <Switch>
          <Route path="/" exact component={ExtensionRegistration} />
          <Route path="/index.html" exact component={ExtensionRegistration} />
          <Route path="/address-autocomplete-field" component={AddressAutocompleteField} />
        </Switch>
      </ErrorBoundary>
    </Router>
  )

  function onError(e, componentStack) {}

  function fallbackComponent({ componentStack, error }) {
    return (
      <React.Fragment>
        <h1 style={{ textAlign: "center", marginTop: "20px" }}>
          Something went wrong :(
        </h1>
        <pre>{componentStack + "\n" + error.message}</pre>
      </React.Fragment>
    );
  }
}

export default App;
