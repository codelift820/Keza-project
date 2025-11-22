// Medicine API Configuration
const MEDICINE_API = {
    baseURL: "https://api.fda.gov",
    endpoint: "/drug/label.json",
};

// Fallback medicine data with cleaner, more relevant information
const FALLBACK_MEDICINES = {
    "headache": [
        {
            name: "Ibuprofen",
            brand: "Advil, Motrin",
            description: "Pain reliever and fever reducer",
            usage: "Relieves headaches, muscle aches, minor arthritis pain, dental pain",
            dosage: "Adults: 200-400 mg every 4-6 hours as needed. Max: 1200 mg/day",
            sideEffects: "Upset stomach, nausea, heartburn, dizziness",
            warnings: "May increase risk of heart attack or stroke. Take with food."
        },
        {
            name: "Acetaminophen",
            brand: "Tylenol",
            description: "Pain reliever and fever reducer",
            usage: "Treats headaches, fever, minor aches and pains",
            dosage: "Adults: 325-650 mg every 4-6 hours. Max: 3000 mg/day",
            sideEffects: "Rare when taken as directed",
            warnings: "Overdose can cause serious liver damage"
        }
    ],
    "fever": [
        {
            name: "Acetaminophen",
            brand: "Tylenol",
            description: "Fever reducer and pain reliever",
            usage: "Reduces fever and relieves minor aches",
            dosage: "Adults: 500-1000 mg every 4-6 hours",
            sideEffects: "Rare at recommended doses",
            warnings: "Do not exceed 4000 mg per day"
        }
    ],
    "cough": [
        {
            name: "Dextromethorphan",
            brand: "Robitussin, Delsym",
            description: "Cough suppressant",
            usage: "Relieves cough due to minor throat irritation",
            dosage: "Adults: 10-20 mg every 4 hours",
            sideEffects: "Drowsiness, dizziness",
            warnings: "Do not use with MAO inhibitors"
        }
    ]
};

// Function to clean and extract relevant information from API response
function cleanMedicineData(apiData) {
    if (!apiData) {
        return null;
    }

    const medicine = {
        name: apiData.openfda?.generic_name?.[0] || 'Unknown Medicine',
        brand: apiData.openfda?.brand_name?.[0] || 'Not specified',
        description: extractCleanDescription(apiData),
        usage: extractCleanUsage(apiData),
        dosage: extractCleanDosage(apiData),
        sideEffects: extractCleanSideEffects(apiData),
        warnings: extractCleanWarnings(apiData)
    };

    return medicine;
}

function extractCleanDescription(apiData) {
    const desc = apiData.description?.[0];
    if (!desc) return 'No description available';
    
    // Extract first meaningful sentence
    const sentences = desc.split('.');
    return sentences[0] + (sentences.length > 1 ? '.' : '');
}

function extractCleanUsage(apiData) {
    const usage = apiData.indications_and_usage?.[0];
    if (!usage) return 'Information not available';
    
    // Take first 200 characters and clean up
    return usage.substring(0, 200).replace(/[^\w\s.,;:()-]/g, '') + '...';
}

function extractCleanDosage(apiData) {
    const dosage = apiData.dosage_and_administration?.[0];
    if (!dosage) return 'Consult healthcare provider for dosage information';
    
    // Extract key dosage information
    const cleanDosage = dosage.substring(0, 150).replace(/[^\w\s.,;:()-]/g, '');
    return cleanDosage + (cleanDosage.length >= 150 ? '...' : '');
}

function extractCleanSideEffects(apiData) {
    const effects = apiData.adverse_reactions?.[0];
    if (!effects) return 'Consult healthcare provider for side effects information';
    
    return effects.substring(0, 150).replace(/[^\w\s.,;:()-]/g, '') + '...';
}

function extractCleanWarnings(apiData) {
    const warnings = apiData.warnings?.[0] || apiData.boxed_warning?.[0];
    if (!warnings) return 'No specific warnings';
    
    return warnings.substring(0, 150).replace(/[^\w\s.,;:()-]/g, '') + '...';
}
