/*
 * <license header>
 */

import React, { useEffect, useRef, useState } from "react";
import openStreetMap from "../openstreetmap.js";

const NominatimField = () => {
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState(null);
    const inputRef = useRef(null);
    const autocompleteRef = useRef(null);

    useEffect(() => {
        if (inputRef.current) {
            autocompleteRef.current = openStreetMap(inputRef.current, (addresses) => {
                setSuggestions(addresses);
                setShowSuggestions(addresses.length > 0);
                setIsLoading(false);
            });
        }

        return () => {
            if (autocompleteRef.current) {
                autocompleteRef.current.destroy();
            }
        };
    }, []);

    const handleInput = (e) => {
        const value = e.target.value;
        setIsLoading(true);
        if (value.length < 3) {
            setSuggestions([]);
            setShowSuggestions(false);
            setIsLoading(false);
        }
    };

    const handleSuggestionClick = (suggestion) => {
        if (inputRef.current) {
            inputRef.current.value = suggestion.fullAddress || suggestion.address;
        }
        setSelectedAddress(suggestion);
        setShowSuggestions(false);
    };

    const handleBlur = () => {
        setTimeout(() => setShowSuggestions(false), 200);
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Address</label>
                <div style={{ position: 'relative', width: '560px' }}>
                    <input
                        ref={inputRef}
                        type="text"
                        onInput={handleInput}
                        onBlur={handleBlur}
                        placeholder="Start typing an address..."
                        style={{
                            width: '100%',
                            padding: '10px 12px',
                            fontSize: '14px',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            outline: 'none',
                            boxSizing: 'border-box'
                        }}
                    />
                    {isLoading && (
                        <div style={{ 
                            position: 'absolute', 
                            right: '12px', 
                            top: '12px',
                            width: '16px',
                            height: '16px',
                            border: '2px solid #f3f3f3',
                            borderTop: '2px solid #667eea',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite'
                        }}></div>
                    )}
                    {showSuggestions && suggestions.length > 0 && (
                        <ul style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: 0,
                            position: 'absolute',
                            top: '100%',
                            left: 0,
                            right: 0,
                            border: '1px solid #ddd',
                            borderTop: 'none',
                            borderRadius: '0 0 4px 4px',
                            maxHeight: '300px',
                            overflowY: 'auto',
                            background: 'white',
                            zIndex: 1000
                        }}>
                            {suggestions.map((suggestion, index) => (
                                <li 
                                    key={index}
                                    onClick={() => handleSuggestionClick(suggestion)}
                                    style={{
                                        padding: '12px 16px',
                                        cursor: 'pointer',
                                        borderBottom: '1px solid #f0f0f0'
                                    }}
                                >
                                    <div style={{ fontWeight: '500' }}>{suggestion.address}</div>
                                    <div style={{ fontSize: '12px', color: '#666' }}>{suggestion.fullAddress}</div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
            
            {selectedAddress && (
                <div style={{ 
                    marginTop: '20px', 
                    padding: '16px', 
                    background: '#f8f9fa', 
                    borderRadius: '4px',
                    fontSize: '14px'
                }}>
                    <h3 style={{ margin: '0 0 10px', fontSize: '14px' }}>Selected Address</h3>
                    <p style={{ margin: '4px 0', color: '#666' }}><strong>Street:</strong> {selectedAddress.address}</p>
                    <p style={{ margin: '4px 0', color: '#666' }}><strong>City:</strong> {selectedAddress.city}</p>
                    <p style={{ margin: '4px 0', color: '#666' }}><strong>State:</strong> {selectedAddress.state}</p>
                    <p style={{ margin: '4px 0', color: '#666' }}><strong>Postal Code:</strong> {selectedAddress.postalCode}</p>
                </div>
            )}
            
            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default NominatimField;
