import React from 'react';
import { HelpCircle, ChevronRight } from 'lucide-react';

export default function Help() {
    return (
        <div className="card" style={{ maxWidth: '800px', margin: '2rem auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
                <HelpCircle size={32} color="#2E7D32" style={{ marginRight: '1rem' }} />
                <h2 className="card-title" style={{ margin: 0 }}>Help & Documentation</h2>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: '#1e293b', marginBottom: '1rem', fontSize: '1.25rem' }}>How to run a Simulation</h3>
                <ol style={{ paddingLeft: '1.5rem', color: '#475569', lineHeight: '1.6' }}>
                    <li><strong>API Key:</strong> Provide your secure Google Gemini API key at the top of the Home page. Your key is stored locally in memory and never transmitted to our servers.</li>
                    <li><strong>Select Product Attributes:</strong> Choose your product category and dictate an initial retail price point.</li>
                    <li><strong>Select Target Market:</strong> Filter by the crop market and state geography. You may optionally drill down into a specific district.</li>
                    <li><strong>Run Simulation:</strong> The Engine will pull up to 50 relevant local farmer personas from the knowledge base and evaluate your product against their bifurcated wallets and debt profiles.</li>
                </ol>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: '#1e293b', marginBottom: '1rem', fontSize: '1.25rem' }}>Frequently Asked Questions</h3>

                <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
                    <strong style={{ display: 'block', color: '#0f172a', marginBottom: '0.5rem' }}>What is a "Bifurcated Wallet"?</strong>
                    <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>Farmers divide their cash into distinct pools. A farmer might have Rs. 50,000 in total liquidity, but might strictly allocate only Rs. 5,000 for crop protection chemicals based on risk tolerance. Our engine evaluates this specific sub-wallet, not just their net worth.</p>
                </div>

                <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
                    <strong style={{ display: 'block', color: '#0f172a', marginBottom: '0.5rem' }}>Where does the Persona dataset come from?</strong>
                    <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>The background dataset represents synthetic proxy combinations generated from observing pan-India ag-census trends and distributor purchasing power ratios across millions of acreage footprints.</p>
                </div>

                <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
                    <strong style={{ display: 'block', color: '#0f172a', marginBottom: '0.5rem' }}>Why did a Rich farmer reject my cheap product?</strong>
                    <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>Adoption isn't purely financial. The engine considers "Behavioral Attributes". If a rich farmer has high "Dealer Trust" but your product requires a DSR push (Direct Sales), or if their specific regional crop doesn't align with the chemical necessity, the engine accurately predicts a failure to purchase.</p>
                </div>
            </div>
        </div>
    );
}
