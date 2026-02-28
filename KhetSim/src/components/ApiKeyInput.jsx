import React from 'react';
import { Key } from 'lucide-react';

export default function ApiKeyInput({ apiKey, setApiKey }) {
    return (
        <div className="api-key-banner">
            <div>
                <Key size={24} color="#f59e0b" />
            </div>
            <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 0.5rem 0', color: '#b45309', fontSize: '1.1rem' }}>Google Gemini API Key Required</h3>
                <p style={{ margin: '0 0 0.5rem 0', color: '#92400e', fontSize: '0.95rem' }}>
                    To run the simulation engine, please provide your Gemini API key. This is stored locally in your browser memory and never transmitted anywhere besides Google's API.
                </p>
                <input
                    type="password"
                    className="form-control"
                    placeholder="Enter Gemini API Key (AIza...)"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    style={{ width: '100%', maxWidth: '400px' }}
                />
            </div>
        </div>
    );
}
