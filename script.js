// App State
let isLoggedIn = false;
let currentUser = null;

// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const loginSection = document.getElementById('loginSection');
const registerSection = document.getElementById('registerSection');
const appSection = document.getElementById('appSection');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');
const symptomsInput = document.getElementById('symptomsInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');
const loadingDiv = document.getElementById('loading');


// Event Listeners
loginBtn.addEventListener('click', showLoginSection);
logoutBtn.addEventListener('click', logout);
loginForm.addEventListener('submit', handleLogin);
registerForm.addEventListener('submit', handleRegister);
showRegister.addEventListener('click', showRegisterSection);
showLogin.addEventListener('click', showLoginSection);
searchBtn.addEventListener('click', searchMedicines);


// Add click listeners for symptom tags
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('symptom-tag')) {
        symptomsInput.value = e.target.textContent;
        searchMedicines();
    }
});

// Authentication Functions
function showLoginSection(e) {
    e.preventDefault();
    loginSection.classList.remove('hidden');
    registerSection.classList.add('hidden');
    appSection.classList.add('hidden');
}

function showRegisterSection(e) {
    e.preventDefault();
    registerSection.classList.remove('hidden');
    loginSection.classList.add('hidden');
    appSection.classList.add('hidden');
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username && password) {
        currentUser = username;
        isLoggedIn = true;
        updateUI();
        showAppSection();
        alert(`Welcome back, ${username}!`);
    }
}

function handleRegister(e) {
    e.preventDefault();
    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    if (username && email && password) {
        alert('Account created successfully! Please login.');
        showLoginSection(e);
    }
}

function logout() {
    isLoggedIn = false;
    currentUser = null;
    updateUI();
    showAppSection();
    alert('Logged out successfully!');
}

function showAppSection() {
    loginSection.classList.add('hidden');
    registerSection.classList.add('hidden');
    appSection.classList.remove('hidden');
}

function updateUI() {
    if (isLoggedIn) {
        loginBtn.classList.add('hidden');
        logoutBtn.classList.remove('hidden');
    } else {
        loginBtn.classList.remove('hidden');
        logoutBtn.classList.add('hidden');
    }
}

// Medicine Search Functions
async function searchMedicines() {
    const symptoms = symptomsInput.value.trim().toLowerCase();

    if (!symptoms) {
        alert('Please enter your symptoms');
        return;
    }

    loadingDiv.classList.remove('hidden');
    resultsDiv.innerHTML = '';

    try {
        // Map symptoms to better search terms
        const searchTerm = mapSymptomsToSearchTerm(symptoms);
        const url = `${MEDICINE_API.baseURL}${MEDICINE_API.endpoint}?search=indications_and_usage:"${searchTerm}"&limit=3`;

        console.log('Fetching from:', url); // Debug log

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('API request failed');
        }

        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            displayFallbackMedicines(symptoms);
            return;
        }

        // Clean and display the data
        const cleanMedicines = data.results
            .map(cleanMedicineData)
            .filter(medicine => medicine !== null);

        displayCleanMedicines(cleanMedicines);

    } catch (error) {
        console.error('Error:', error);
        displayFallbackMedicines(symptoms);
    } finally {
        loadingDiv.classList.add('hidden');
    }
}

function mapSymptomsToSearchTerm(symptoms) {
    const symptomMap = {
        'headache': 'headache',
        'fever': 'fever',
        'cough': 'cough',
        'pain': 'pain',
        'cold': 'cold',
        'flu': 'influenza',
        'chest pain': 'chest pain',
        'sore throat': 'sore throat',
        'allergy': 'allergy',
        'rash': 'rash'
    };

    for (const [key, value] of Object.entries(symptomMap)) {
        if (symptoms.includes(key)) {
            return value;
        }
    }

    return symptoms;
}

function displayCleanMedicines(medicines) {
    if (!medicines || medicines.length === 0) {
        resultsDiv.innerHTML = `
            <div class="no-results">
                <h3>No specific medicines found</h3>
                <p>Try searching for common symptoms like: headache, fever, cough, pain, cold, allergy</p>
                <div class="common-symptoms">
                    <span class="symptom-tag">headache</span>
                    <span class="symptom-tag">fever</span>
                    <span class="symptom-tag">cough</span>
                    <span class="symptom-tag">pain</span>
                    <span class="symptom-tag">cold</span>
                    <span class="symptom-tag">allergy</span>
                </div>
            </div>
        `;
        return;
    }

    let html = '';
    medicines.forEach(medicine => {
        html += `
            <div class="medicine-card">
                <div class="medicine-header">
                    <div class="medicine-name">${medicine.name}</div>
                    <div class="medicine-brand">${medicine.brand}</div>
                </div>
                
                <div class="medicine-section">
                    <div class="section-title">Description</div>
                    <div class="section-content">${medicine.description}</div>
                </div>
                
                <div class="medicine-section">
                    <div class="section-title">Used For</div>
                    <div class="section-content">${medicine.usage}</div>
                </div>
                
                <div class="medicine-section">
                    <div class="section-title">Dosage</div>
                    <div class="section-content">${medicine.dosage}</div>
                </div>
                
                <div class="medicine-section">
                    <div class="section-title">Side Effects</div>
                    <div class="section-content">${medicine.sideEffects}</div>
                </div>
                
                <div class="medicine-section">
                    <div class="section-title">Warnings</div>
                    <div class="section-content">${medicine.warnings}</div>
                </div>
                
                <div class="medicine-disclaimer">
                    <strong>Important:</strong> This information is for educational purposes only. 
                    Always consult a healthcare professional before taking any medication.
                </div>
            </div>
        `;
    });

    resultsDiv.innerHTML = html;
}

function displayFallbackMedicines(symptoms) {
    const medicines = getFallbackMedicines(symptoms);
    displayCleanMedicines(medicines);
}

function getFallbackMedicines(symptoms) {
    for (const [key, medicines] of Object.entries(FALLBACK_MEDICINES)) {
        if (symptoms.includes(key)) {
            return medicines;
        }
    }

    // Return general pain relievers if no specific match
    return [FALLBACK_MEDICINES.headache[0]];
}



// Initialize App
function init() {
    updateUI();
    showAppSection();


    // Add loading spinner HTML
    loadingDiv.innerHTML = `
        <div class="spinner"></div>
        <div>Searching for medicines...</div>
    `;
}

// Start the application
init();
