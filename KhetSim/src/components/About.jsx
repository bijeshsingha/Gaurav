import React from 'react';
import { Info } from 'lucide-react';

export default function About() {
    return (
        <div className="card" style={{ maxWidth: '800px', margin: '2rem auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
                <Info size={32} color="#0369a1" style={{ marginRight: '1rem' }} />
                <h2 className="card-title" style={{ margin: 0 }}>About KhetSim</h2>
            </div>

            <div style={{ lineHeight: '1.6', color: '#334155' }}>
                <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                    <strong>KhetSim</strong> is a Pre-Launch Market Simulation Engine designed for Agri-Input manufacturers in India. Our platform helps companies drastically reduce product failure rates by modeling hyper-local farmer behaviors before a single physical product is shipped.
                </p>

                <h3 style={{ color: '#0f172a', marginBottom: '1rem', marginTop: '2rem' }}>Core Architecture</h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                    <div style={{ backgroundColor: '#f0f9ff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                        <h4 style={{ color: '#0369a1', marginTop: 0 }}>1. The Knowledge Base</h4>
                        <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>
                            KhetSim utilizes a proprietary dataset derived from 1 lakh real-world agrarian data points. This is distilled into 500 representative "Farmer Personas" spanning across diverse states and crops.
                        </p>
                    </div>
                    <div style={{ backgroundColor: '#f0f9ff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #bae6fd' }}>
                        <h4 style={{ color: '#0369a1', marginTop: 0 }}>2. AI Reasoning Engine</h4>
                        <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>
                            Powered by Google's Gemini 2.5 Flash LLM. The AI doesn't genericize. It acts as a deterministic reasoning agent processing up to 40 financial and agronomic variables per targeted farmer to output an explicit Buy/Reject judgment.
                        </p>
                    </div>
                </div>

                <h3 style={{ color: '#0f172a', marginBottom: '1rem', marginTop: '2rem' }}>How It Works</h3>
                <p style={{ marginBottom: '1rem' }}>
                    Traditional market sizing simply targets "Acres of X crop". This is a flawed approach because a poor, debt-ridden farmer growing Wheat will not adopt a premium biostimulant, even if his neighbor does.
                </p>
                <p>
                    Our platform analyzes three specific pillars for every single query:
                </p>
                <ul style={{ paddingLeft: '1.5rem', marginBottom: '2rem' }}>
                    <li style={{ marginBottom: '0.5rem' }}><strong>Liquidity Constraint:</strong> Does the farmer physically possess enough cash in their specific "Bifurcated Wallet" designated for this product category during this exact season?</li>
                    <li style={{ marginBottom: '0.5rem' }}><strong>Agronomic Utility:</strong> Does the product category actually benefit their current crop phase, soil health, and irrigation bandwidth?</li>
                    <li style={{ marginBottom: '0.5rem' }}><strong>Psychological Barrier:</strong> What is their digital literacy? Are they swayed by social proof (neighbor adoption) or dependent on an Agromart Dealer?</li>
                </ul>

            </div>
        </div>
    );
}
