import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import { Sprout } from 'lucide-react';
import ApiKeyInput from './components/ApiKeyInput';
import SimulationInput from './components/SimulationInput';
import SimulationResults from './components/SimulationResults';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { runMarketSimulation } from './utils/geminiEngine';
import Help from './components/Help';
import About from './components/About';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [farmerData, setFarmerData] = useState([]);
  const [uniqueOptions, setUniqueOptions] = useState({ crops: [], states: [], districts: {} });
  const [isLoadingCsv, setIsLoadingCsv] = useState(true);

  const [inputs, setInputs] = useState({
    productName: '',
    category: '',
    price: '',
    targetCrop: '',
    targetState: [],
    targetDistrict: []
  });

  const [isLoadingSim, setIsLoadingSim] = useState(false);
  const [results, setResults] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);

  useEffect(() => {
    // Load local CSV file on component mount
    fetch('/KhetSim_Kisan_Personas_Enriched.csv')
      .then(response => response.text())
      .then(csvText => {
        Papa.parse(csvText, {
          header: false, // Don't use first row as header since row 1 is garbage category names
          skipEmptyLines: true,
          complete: (results) => {
            const rawData = results.data;
            if (rawData.length < 2) return;

            // Row index 1 has the actual headers
            const headers = rawData[1];

            // Map the rest of the rows to objects using these headers
            const data = rawData.slice(2).map(row => {
              let obj = {};
              headers.forEach((header, index) => {
                obj[header] = row[index];
              });
              return obj;
            });

            setFarmerData(data);

            // Extract unique options
            const crops = new Set();
            const states = new Set();
            const districtsMap = {};

            data.forEach(row => {
              if (row['Crop (English)']) crops.add(row['Crop (English)'].trim());
              if (row.State) {
                const state = row.State.trim();
                states.add(state);
                if (!districtsMap[state]) districtsMap[state] = new Set();
                if (row.District) districtsMap[state].add(row.District.trim());
              }
            });

            const parsedDistrictsMap = {};
            for (const state in districtsMap) {
              parsedDistrictsMap[state] = Array.from(districtsMap[state]).sort();
            }

            setUniqueOptions({
              crops: Array.from(crops).sort(),
              states: ['Pan India', ...Array.from(states).sort()],
              districts: parsedDistrictsMap
            });
            setIsLoadingCsv(false);
          },
          error: (err) => {
            console.error("Error parsing CSV", err);
            setErrorStatus("Failed to load generic farmer data from public directory.");
            setIsLoadingCsv(false);
          }
        });
      })
      .catch(err => {
        console.error("Failed to fetch CSV", err);
        setErrorStatus("Could not fetch the preloaded CSV.");
        setIsLoadingCsv(false);
      });
  }, []);

  const handleRunSimulation = async () => {
    if (!apiKey) {
      setErrorStatus("Please provide your Google Gemini API key to run the engine.");
      return;
    }
    setErrorStatus(null);
    setIsLoadingSim(true);
    setResults(null);

    try {
      const resp = await runMarketSimulation(inputs, farmerData, apiKey);
      setResults(resp);
    } catch (error) {
      setErrorStatus(error.message || "Simulation failed.");
    } finally {
      setIsLoadingSim(false);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1 style={{ display: 'flex', alignItems: 'center' }}>
          <Sprout size={40} color="#2E7D32" style={{ marginRight: '0.75rem' }} />
          KhetSim Market Engine
        </h1>
        <p>Pre-Launch Economic Simulation & Adoption Predictor</p>
        <nav style={{ marginTop: '1rem', display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <Link to="/" style={{ color: '#2E7D32', textDecoration: 'none', fontWeight: 'bold' }}>Simulator</Link>
          <Link to="/about" style={{ color: '#475569', textDecoration: 'none', fontWeight: 'bold' }}>About</Link>
          <Link to="/help" style={{ color: '#475569', textDecoration: 'none', fontWeight: 'bold' }}>Help</Link>
        </nav>
      </header>

      {errorStatus && (
        <div style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', borderLeft: '4px solid #ef4444' }}>
          <strong>Error:</strong> {errorStatus}
        </div>
      )}

      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/help" element={<Help />} />
        <Route path="/" element={
          isLoadingCsv ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
              Loading 100,000+ data points...
            </div>
          ) : (
            <>
              {!apiKey && <ApiKeyInput apiKey={apiKey} setApiKey={setApiKey} />}
              <SimulationInput
                inputs={inputs}
                setInputs={setInputs}
                onRunSimulation={handleRunSimulation}
                isLoading={isLoadingSim}
                uniqueOptions={uniqueOptions}
              />

              <SimulationResults
                results={results}
                basePrice={inputs.price}
              />
            </>
          )
        } />
      </Routes>
    </div>
  );
}

function RoutedApp() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default RoutedApp;
