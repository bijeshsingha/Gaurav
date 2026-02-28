import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function SimulationResults({ results, basePrice }) {
  if (!results) return null;

  // Ensure adoption_rate is a number
  const adoptionRateStr = String(results.adoption_rate || '0').replace(/[^0-9.]/g, '');
  const adoptionRate = parseFloat(adoptionRateStr) || 0;

  // Format chart data based on Gemini's pricing_sensitivity object
  const pricingData = [];
  if (results.pricing_sensitivity) {
    const pBase = parseFloat(basePrice) || 0;

    // Attempt to extract numerical values from the returned strings
    const extractNum = (val) => {
      if (!val) return 0;
      const numC = String(val).replace(/[^0-9.]/g, '');
      return parseFloat(numC) || 0;
    };

    if (results.pricing_sensitivity.price_minus_20_percent) {
      pricingData.push({
        name: `-20% (₹${Math.round(pBase * 0.8)})`,
        rate: extractNum(results.pricing_sensitivity.price_minus_20_percent)
      });
    }

    if (results.pricing_sensitivity.price_base) {
      pricingData.push({
        name: `Base (₹${pBase})`,
        rate: extractNum(results.pricing_sensitivity.price_base)
      });
    }

    if (results.pricing_sensitivity.price_plus_20_percent) {
      pricingData.push({
        name: `+20% (₹${Math.round(pBase * 1.2)})`,
        rate: extractNum(results.pricing_sensitivity.price_plus_20_percent)
      });
    }
  }

  const hotspots = results.top_districts || [];
  const feedbacks = results.persona_feedback || [];

  return (
    <div className="card" style={{ marginTop: '2rem' }}>
      <h2 className="card-title">Simulation Results</h2>

      <div className="results-grid">

        {/* Left Column: Gauge & Hotspots */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          <div className="gauge-container">
            <h3 className="gauge-title">Predicted Adoption Rate</h3>
            <div style={{ width: '180px', height: '180px' }}>
              <CircularProgressbar
                value={adoptionRate}
                text={`${adoptionRate}%`}
                styles={buildStyles({
                  pathColor: '#2E7D32',
                  textColor: '#1e293b',
                  trailColor: '#e2e8f0',
                  textSize: '24px'
                })}
              />
            </div>
            <p style={{ marginTop: '1rem', color: '#64748b', textAlign: 'center' }}>
              of farmers in the target region have the wallet capacity and risk profile to adopt.
            </p>
          </div>

          <div className="chart-container">
            <h3 className="gauge-title" style={{ marginBottom: '1rem' }}>Top Growth Hotspots</h3>
            {hotspots.length > 0 ? (
              <ul className="hotspots-list">
                {hotspots.map((district, idx) => (
                  <li key={idx} className="hotspot-item">
                    <span><span className="hotspot-rank">#{idx + 1}</span>{district}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: '#64748b' }}>No hotspot data generated.</p>
            )}
          </div>

        </div>

        {/* Right Column: Chart & Feedbacks */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          <div className="chart-container" style={{ height: '300px' }}>
            <h3 className="gauge-title">Price vs Adoption Sensitivity</h3>
            <ResponsiveContainer width="100%" height="80%">
              <LineChart data={pricingData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="rate" stroke="#64748b" fontSize={12} domain={[0, 100]} />
                <Tooltip
                  formatter={(value) => [`${value}%`, 'Adoption Rate']}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="rate" stroke="#2E7D32" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container">
            <h3 className="gauge-title" style={{ marginBottom: '1rem' }}>Persona Intercepts</h3>
            {feedbacks.length > 0 ? (
              <div className="feedback-list">
                {feedbacks.map((fb, idx) => {
                  const isAccepted = fb.status.toLowerCase().includes('accept');
                  return (
                    <div key={idx} className={`feedback-card ${isAccepted ? 'accepted' : 'rejected'}`}>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem', fontWeight: 600 }}>
                        {isAccepted ? (
                          <CheckCircle2 size={18} color="#22c55e" style={{ marginRight: '0.5rem' }} />
                        ) : (
                          <XCircle size={18} color="#ef4444" style={{ marginRight: '0.5rem' }} />
                        )}
                        {fb.persona}
                      </div>
                      <p style={{ color: '#334155', fontSize: '0.95rem' }}>{fb.reason}</p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p style={{ color: '#64748b' }}>No persona feedback generated.</p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
