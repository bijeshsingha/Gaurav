export async function runMarketSimulation(inputs, farmerData, apiKey) {
  // 1. Filter Data
  let filteredData = farmerData;
  if (inputs.targetState && inputs.targetState.length > 0 && !inputs.targetState.includes('Pan India')) {
    filteredData = filteredData.filter(
      (f) =>
        f.State &&
        inputs.targetState.some(st => st.toLowerCase() === f.State.toString().toLowerCase())
    );
  }
  if (inputs.targetCrop) {
    filteredData = filteredData.filter(
      (f) =>
        f["Crop (English)"] &&
        f["Crop (English)"].toString().toLowerCase() === inputs.targetCrop.toLowerCase()
    );
  }
  if (inputs.targetDistrict && inputs.targetDistrict.length > 0) {
    filteredData = filteredData.filter(
      (f) =>
        f.District &&
        inputs.targetDistrict.some(dt => dt.toLowerCase() === f.District.toString().toLowerCase())
    );
  }

  // Handle empty dataset matches
  if (filteredData.length === 0) {
    const statesStr = inputs.targetState && inputs.targetState.length > 0 ? inputs.targetState.join(', ') : 'any state';
    const distStr = inputs.targetDistrict && inputs.targetDistrict.length > 0 ? ` (${inputs.targetDistrict.join(', ')})` : '';
    throw new Error(`No farmer personas found matching ${inputs.targetCrop} in ${statesStr}${distStr}. Please try a different combination.`);
  }

  // Cap at 50 personas
  if (filteredData.length > 50) {
    filteredData = filteredData.slice(0, 50);
  }

  // 2. Construct Prompt
  const personasJson = JSON.stringify(filteredData);
  const prompt = `You are the KhetSim Market Engine. I will provide you with a Product Profile and a list of Farmer Personas.

The Product:
Name: ${inputs.productName}
Category: ${inputs.category}
Price: ${inputs.price}

The Rules of Adoption (The Algorithm):
- Default Rule: If the farmer does NOT trigger any of the 'NO' conditions below, Adoption = YES.
- Financial Hard Stop: If Product Price > Farmer's 'Bifurcated Wallet (Rs)', Adoption = NO.
- Risk Barrier: If Product Category is 'Bio-stimulant' (New Tech) AND Farmer 'Risk Tolerance (1-10)' < 4, Adoption = NO (unless 'Dealer Trust (1-10)' > 8).
- Economic Viability: If Product Price is > 5% of 'Net Farm Surplus (Rs)', Adoption = NO (Too expensive relative to income).

The Data:
${personasJson}

Your Task:
Simulate the buying decision for EACH farmer in the list based strictly on the rules above.

Output Format (JSON Only):
{
  "adoption_rate": "percentage number only (e.g. 34)",
  "top_districts": ["District A", "District B"],
  "pricing_sensitivity": {
    "price_minus_20_percent": "adoption % number",
    "price_base": "adoption % number",
    "price_plus_20_percent": "adoption % number"
  },
  "key_reasons_for_rejection": [
    "Reason 1",
    "Reason 2"
  ],
  "persona_feedback": [
    {
      "persona": "Name (Location)",
      "status": "accepted or rejected",
      "reason": "Detailed reason string"
    }
  ]
}`;

  try {
    const cleanApiKey = apiKey.trim();
    // We will use standard fetch to avoid any Vite/Node polyfill issues with the SDK in a pure SPA
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${cleanApiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          responseMimeType: "application/json",
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Failed to fetch from Gemini API");
    }

    const data = await response.json();
    const textResponse = data.candidates[0].content.parts[0].text;
    console.log("RAW GEMINI RESPONSE:", textResponse);

    // Clean any markdown JSON fences before parsing
    const cleanJsonString = textResponse.replace(/^```json\n?/, '').replace(/```\n?$/, '').trim();

    // Parse the JSON blocks
    const parsedData = JSON.parse(cleanJsonString);
    console.log("PARSED DATA:", parsedData);
    return parsedData;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
