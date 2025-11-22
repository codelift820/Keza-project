# Medicine Finder

Medicine Finder is a web application that allows users to search for medicines based on their symptoms. It utilizes the openFDA API to fetch real-time drug labeling information and provides a user-friendly interface for viewing medicine details such as usage, dosage, and side effects.

## Features

*   **Symptom Search**: Users can enter symptoms (e.g., "headache", "fever") to find relevant medicines.
*   **Medicine Details**: Displays comprehensive information including:
    *   Generic and Brand Names
    *   Description
    *   Indications & Usage
    *   Dosage & Administration
    *   Side Effects
    *   Warnings
*   **User Authentication**: Simulated Login and Registration functionality (client-side only).
*   **Fallback Mechanism**: Includes a built-in database of common medicines to ensure results are shown even if the API search yields no matches.
*   **Responsive Design**: Works on desktop and mobile devices.

## How to Activate

This is a static web application built with HTML, CSS, and JavaScript. No complex build process or backend server is required.

### Option 1: Direct Open
Simply double-click the `index.html` file to open it in your default web browser.

### Option 2: Local Server (Recommended)
For the best experience (and to avoid potential CORS issues with some browsers), it is recommended to run the project using a simple local HTTP server.

If you have Python installed:
```bash
# Python 3
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

If you have Node.js installed:
```bash
npx serve .
```

## API Used

This project uses the **openFDA API** to retrieve drug labeling information.

*   **Provider**: [openFDA](https://open.fda.gov/)
*   **Base URL**: `https://api.fda.gov`
*   **Endpoint**: `/drug/label.json`
*   **Query Method**: The application searches the `indications_and_usage` field for the symptom provided by the user.
    *   Example Query: `https://api.fda.gov/drug/label.json?search=indications_and_usage:"headache"&limit=3`

## Implementation Details

The project is structured as follows:

### File Structure
*   `index.html`: The main structure of the application, containing the login/register forms and the search interface.
*   `style.css`: Handles the visual styling, layout, and responsiveness of the application.
*   `script.js`: Contains the core application logic:
    *   State management (Login status, current user).
    *   Event listeners for UI interactions.
    *   `searchMedicines()` function which handles the API fetch request.
    *   UI update functions to render results dynamically.
*   `config.js`: Stores configuration data and helper functions:
    *   `MEDICINE_API` object with API details.
    *   `FALLBACK_MEDICINES` object containing hardcoded data for common symptoms.
    *   Data cleaning functions (e.g., `cleanMedicineData`, `extractCleanUsage`) to parse and format the raw API response into a readable format.

### Key Functions
*   **`searchMedicines()`**: Orchestrates the search process. It first maps user input to standardized search terms, queries the API, and if no results are found, falls back to local data.
*   **`cleanMedicineData(apiData)`**: The openFDA API returns very detailed and complex JSON. This function extracts only the relevant fields and cleans the text (removing special characters, truncating long descriptions) for display.
*   **`mapSymptomsToSearchTerm(symptoms)`**: A helper to map common user terms (e.g., "flu") to medical terms expected by the API (e.g., "influenza").
