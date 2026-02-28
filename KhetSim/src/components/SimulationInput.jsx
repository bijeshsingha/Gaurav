import React from 'react';
import { Play } from 'lucide-react';

const MultiSelectCheckbox = ({ options, selectedValues, onChange, name }) => {
    const handleToggle = (option) => {
        let newValues;

        if (name === 'targetState') {
            if (option === 'Pan India') {
                newValues = selectedValues.includes('Pan India') ? [] : ['Pan India'];
            } else {
                newValues = selectedValues.includes(option)
                    ? selectedValues.filter(v => v !== option)
                    : [...selectedValues.filter(v => v !== 'Pan India'), option];
            }
        } else {
            newValues = selectedValues.includes(option)
                ? selectedValues.filter(v => v !== option)
                : [...selectedValues, option];
        }

        onChange({ target: { name, value: newValues } });
    };

    if (!options || options.length === 0) {
        return <div className="multi-select-container empty">Choose a State first...</div>;
    }

    return (
        <div className="multi-select-container">
            {options.map(opt => (
                <label key={opt} className="multi-select-label">
                    <input
                        type="checkbox"
                        checked={selectedValues.includes(opt)}
                        onChange={() => handleToggle(opt)}
                    />
                    <span style={{ marginLeft: '0.5rem' }}>{opt}</span>
                </label>
            ))}
        </div>
    );
};

export default function SimulationInput({ inputs, setInputs, onRunSimulation, isLoading, uniqueOptions }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setInputs(prev => {
            const updated = { ...prev, [name]: value };
            // Reset district if state changes
            if (name === 'targetState') {
                updated.targetDistrict = [];
            }
            return updated;
        });
    };

    const isFormValid = inputs.productName && inputs.category && inputs.price && inputs.targetCrop && inputs.targetState && inputs.targetState.length > 0;

    const validDistricts = [];
    if (inputs.targetState && inputs.targetState.length > 0 && !inputs.targetState.includes('Pan India')) {
        const dSet = new Set();
        inputs.targetState.forEach(state => {
            if (uniqueOptions.districts[state]) {
                uniqueOptions.districts[state].forEach(d => dSet.add(d));
            }
        });
        validDistricts.push(...Array.from(dSet).sort());
    }

    return (
        <div className="card">
            <h2 className="card-title">Configure Product & Market</h2>
            <div className="form-grid">

                <div className="form-group">
                    <label className="form-label">Product Name</label>
                    <input
                        type="text"
                        name="productName"
                        className="form-control"
                        placeholder="e.g. KhetGrow Pro"
                        value={inputs.productName}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Product Category</label>
                    <select
                        name="category"
                        className="form-control"
                        value={inputs.category}
                        onChange={handleChange}
                    >
                        <option value="">Select Category</option>
                        <option value="Urea">Urea (Traditional)</option>
                        <option value="Pesticide">Pesticide</option>
                        <option value="Bio-stimulant">Bio-stimulant (New Tech)</option>
                        <option value="Seeds">Seeds</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">Proposed Launch Price (Rs)</label>
                    <input
                        type="number"
                        name="price"
                        className="form-control"
                        placeholder="e.g. 1500"
                        value={inputs.price}
                        onChange={handleChange}
                        min="0"
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Target Crop Market</label>
                    <select
                        name="targetCrop"
                        className="form-control"
                        value={inputs.targetCrop}
                        onChange={handleChange}
                    >
                        <option value="">Select Crop</option>
                        {uniqueOptions.crops.map(crop => (
                            <option key={crop} value={crop}>{crop}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">Target State</label>
                    <MultiSelectCheckbox
                        name="targetState"
                        options={uniqueOptions.states}
                        selectedValues={inputs.targetState || []}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Target District (Optional)</label>
                    <MultiSelectCheckbox
                        name="targetDistrict"
                        options={validDistricts}
                        selectedValues={inputs.targetDistrict || []}
                        onChange={handleChange}
                    />
                </div>

            </div>

            <div style={{ marginTop: '2rem', textAlign: 'right' }}>
                <button
                    className="btn btn-primary"
                    onClick={onRunSimulation}
                    disabled={!isFormValid || isLoading}
                >
                    {isLoading ? (
                        <>
                            <div className="spinner"><Play size={20} /></div>
                            Running Simulation...
                        </>
                    ) : (
                        <>
                            <Play size={20} style={{ marginRight: '0.5rem' }} />
                            Run Simulation
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
