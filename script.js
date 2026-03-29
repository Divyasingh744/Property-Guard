// A simulated database of property records (same as before)
const propertyDatabase = {
    'SVR12345': { owner: 'Mr. Anil Kumar', address: '101, Main Road, Noida', status: 'Verified', fraudCase: false, lastFieldCheck: '2025-10-20' },
    'SVR67890': { owner: 'Ms. Priya Sharma', address: 'Plot 45, Sector 18, Gurgaon', status: 'Pending Verification', fraudCase: false, lastFieldCheck: 'N/A' },
    'SVR00001': { owner: 'Fraudster Name (Alert!)', address: 'Unknown Location', status: 'FRAUD ALERT', fraudCase: true, lastFieldCheck: '2025-10-15' }
};

// Function to switch between Home and Verify sections
function showSection(sectionId) {
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('verify-section').style.display = 'none';
    document.getElementById('resultsArea').style.display = 'none'; // Hide results when switching
    
    if (sectionId === 'home') {
        document.getElementById('home-section').style.display = 'block';
    } else if (sectionId === 'verify') {
        document.getElementById('verify-section').style.display = 'block';
    }
}

// Function to toggle mobile menu visibility
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Verification logic (mostly the same as before)
function verifyProperty() {
    const propertyIdInput = document.getElementById('propertyId');
    const userNameInput = document.getElementById('userNameInput');
    const userAddressInput = document.getElementById('userAddressInput');
    const resultsArea = document.getElementById('resultsArea');
    const statusMessageDiv = document.getElementById('statusMessage');
    const detailsDiv = document.getElementById('propertyDetails');
    const comparisonDiv = document.getElementById('comparisonResults');

    const propertyId = propertyIdInput.value.trim().toUpperCase();
    const userName = userNameInput.value.trim();
    const userAddress = userAddressInput.value.trim();

    resultsArea.style.display = 'block';
    detailsDiv.innerHTML = '';
    comparisonDiv.innerHTML = '';
    statusMessageDiv.className = '';
    
    if (propertyId === "") {
        statusMessageDiv.textContent = "Please enter a Property ID.";
        statusMessageDiv.classList.add('status-error');
        return;
    }

    const record = propertyDatabase[propertyId];

    if (record) {
        displayOfficialResult(record, statusMessageDiv, detailsDiv);
        compareUserInput(record, userName, userAddress, comparisonDiv);

        // add code
        document.getElementById("step1").classList.add("completed");
        document.getElementById("step1").innerHTML = "✓";

        document.getElementById("step2").classList.add("completed");
        document.getElementById("step2").innerHTML = "✓";

        document.getElementById("step3").classList.add("completed");
        document.getElementById("step3").innerHTML = "✓"
    } else {
        statusMessageDiv.textContent = `Property ID ${propertyId} not found in records.`;
        statusMessageDiv.classList.add('status-error');
    }
}

function displayOfficialResult(record, statusDiv, detailsDiv) {
    statusDiv.textContent = `Official Status: ${record.status}`;
    if (record.fraudCase) { statusDiv.classList.add('status-fraud'); } 
    else if (record.status === 'Verified') { statusDiv.classList.add('status-verified'); } 
    else { statusDiv.classList.add('status-pending'); }
    detailsDiv.innerHTML += `<div class="detail-item"><strong>[Official] Owner Name:</strong> ${record.owner}</div>`;
    detailsDiv.innerHTML += `<div class="detail-item"><strong>[Official] Address:</strong> ${record.address}</div>`;
    detailsDiv.innerHTML += `<div class="detail-item"><strong>Last Field Verification Date:</strong> ${record.lastFieldCheck}</div>`;
}

function compareUserInput(record, userName, userAddress, comparisonDiv) {
    comparisonDiv.innerHTML = '<h3>Comparison with Your Input:</h3>';
    const nameMatch = userName.toLowerCase() === record.owner.toLowerCase();
    const addressMatch = userAddress.toLowerCase() === record.address.toLowerCase();
    let nameStatusClass = nameMatch ? 'comparison-match' : 'comparison-mismatch';
    let addressStatusClass = addressMatch ? 'comparison-match' : 'comparison-mismatch';
    if (!userName) { nameStatusClass = 'comparison-neutral'; }
    if (!userAddress) { addressStatusClass = 'comparison-neutral'; }
    comparisonDiv.innerHTML += `<div class="${nameStatusClass}">Owner Name Match: ${nameMatch ? '✅ MATCH' : '❌ MISMATCH/Not Provided'}</div>`;
    comparisonDiv.innerHTML += `<div class="${addressStatusClass}">Address Match: ${addressMatch ? '✅ MATCH' : '❌ MISMATCH/Not Provided'}</div>`;
    if (nameMatch && addressMatch && userName && userAddress) {
        comparisonDiv.innerHTML += `<p style="color: green; margin-top: 10px;">Your details perfectly match official records. High confidence in ownership.</p>`;
    } else if (userName || userAddress) {
        if (!nameMatch || !addressMatch) {
             comparisonDiv.innerHTML += `<p style="color: orange; margin-top: 10px;">Discrepancies found between your provided details and official records. Proceed with caution.</p>`;
        }
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', (event) => {
    showSection('home');
});
// ... (Keep all existing propertyDatabase, verifyProperty, displayOfficialResult, compareUserInput functions) ...

// Add these new functions to manage the T&C Modal
function showTermsModal() {
    const modal = document.getElementById('termsModal');
    modal.style.display = 'block';
}

function closeTermsModal() {
    const modal = document.getElementById('termsModal');
    modal.style.display = 'none';
}

// Close the modal if the user clicks anywhere outside of the content
window.onclick = function(event) {
    const modal = document.getElementById('termsModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}


// Function to switch between Home and Verify sections (updated to hide modal)
function showSection(sectionId) {
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('verify-section').style.display = 'none';
    document.getElementById('resultsArea').style.display = 'none'; 
    closeTermsModal(); // Ensure modal is closed when navigating

    if (sectionId === 'home') {
        document.getElementById('home-section').style.display = 'block';
    } else if (sectionId === 'verify') {
        document.getElementById('verify-section').style.display = 'block';
    }
    
    // Close mobile menu after clicking a link (improves mobile UX)
    const navLinks = document.getElementById('navLinks');
    if (navLinks.classList.contains('active')) {
        toggleMenu();
    }
}

// Function to toggle mobile menu visibility
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Initialize on load
document.addEventListener('DOMContentLoaded', (event) => {
    showSection('home');
});

// The rest of the verification functions (verifyProperty, displayOfficialResult, compareUserInput) go here as defined in the previous step.
// ... (Paste those functions below this point) ...

