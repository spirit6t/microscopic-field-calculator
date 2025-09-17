document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('calculator-form');
    const calculateButton = document.getElementById('calculate-button');
    const resultContainer = document.getElementById('result');
    const resultsSection = document.getElementById('results-section');
    const errorSection = document.getElementById('error-section');
    const errorMessage = document.getElementById('error-message');

    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        calculateFieldOfView();
    });

    // Calculate button click handler (backup)
    calculateButton.addEventListener('click', function(e) {
        e.preventDefault();
        calculateFieldOfView();
    });

    // Input validation and real-time feedback
    const eyepieceInput = document.getElementById('eyepiece-size');
    const magnificationInput = document.getElementById('magnification');

    [eyepieceInput, magnificationInput].forEach(input => {
        input.addEventListener('input', function() {
            // Clear previous errors
            hideError();
            
            // Validate input
            const value = parseFloat(this.value);
            if (this.value && (isNaN(value) || value <= 0)) {
                this.style.borderColor = '#dc2626';
            } else {
                this.style.borderColor = '#e5e7eb';
            }
        });
    });

    function calculateFieldOfView() {
        // Get input values
        const eyepieceSize = parseFloat(eyepieceInput.value);
        const magnification = parseFloat(magnificationInput.value);

        // Validate inputs
        if (!validateInputs(eyepieceSize, magnification)) {
            return;
        }

        // Perform calculations
        const calculations = performCalculations(eyepieceSize, magnification);

        // Display results
        displayResults(calculations);
    }

    function validateInputs(eyepieceSize, magnification) {
        // Check if inputs are valid numbers
        if (isNaN(eyepieceSize) || isNaN(magnification)) {
            showError('Please enter valid numbers for both Eyepiece Size and Magnification.');
            return false;
        }

        // Check if inputs are positive
        if (eyepieceSize <= 0 || magnification <= 0) {
            showError('Both Eyepiece Size and Magnification must be positive numbers.');
            return false;
        }

        // Check reasonable ranges
        if (eyepieceSize < 5 || eyepieceSize > 50) {
            showError('Eyepiece Size should typically be between 5 and 50 mm.');
            return false;
        }

        if (magnification < 1 || magnification > 1000) {
            showError('Magnification should typically be between 1x and 1000x.');
            return false;
        }

        return true;
    }

    function performCalculations(eyepieceSize, magnification) {
        // Basic field of view calculation
        const fieldOfView = eyepieceSize / magnification;
        
        // Radius calculation
        const radius = fieldOfView / 2;
        
        // Area calculation (using π = 3.14159 for better precision)
        const radiusSquared = Math.pow(radius, 2);
        const area = radiusSquared * Math.PI;
        
        // Fields per 2 mm² calculation
        const fieldsPer2mmSquared = 2 / area;
        
        // Fields per 5 mm² calculation
        const fieldsPer5mmSquared = 5 / area;
        
        // Diameter calculation (for reference)
        const diameter = fieldOfView;

        return {
            fieldOfView: fieldOfView,
            diameter: diameter,
            radius: radius,
            area: area,
            fieldsPer2mmSquared: fieldsPer2mmSquared,
            fieldsPer5mmSquared: fieldsPer5mmSquared
        };
    }

    function displayResults(calculations) {
        // Hide error section
        hideError();

        // Create result items
        const resultItems = [
            {
                label: 'Field of View',
                value: calculations.fieldOfView.toFixed(3),
                unit: 'mm',
                description: 'Total diameter of the microscopic field'
            },
            {
                label: 'Radius',
                value: calculations.radius.toFixed(3),
                unit: 'mm',
                description: 'Radius of the microscopic field'
            },
            {
                label: 'Area',
                value: calculations.area.toFixed(4),
                unit: 'mm²',
                description: 'Area of the microscopic field'
            },
            {
                label: 'Fields per 2 mm²',
                value: calculations.fieldsPer2mmSquared.toFixed(1),
                unit: 'fields',
                description: 'Number of microscopic fields needed to cover 2 mm²'
            },
            {
                label: 'Fields per 5 mm²',
                value: calculations.fieldsPer5mmSquared.toFixed(1),
                unit: 'fields',
                description: 'Number of microscopic fields needed to cover 5 mm²'
            }
        ];

        // Generate HTML for results
        const resultsHTML = resultItems.map(item => `
            <div class="result-item">
                <div class="result-label">${item.label}</div>
                <div class="result-value">
                    ${item.value} <span class="result-unit">${item.unit}</span>
                </div>
                <div class="result-description">${item.description}</div>
            </div>
        `).join('');

        // Update the result container
        resultContainer.innerHTML = resultsHTML;

        // Show results section
        resultsSection.style.display = 'block';

        // Scroll to results
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorSection.style.display = 'block';
        resultsSection.style.display = 'none';
        
        // Scroll to error
        errorSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function hideError() {
        errorSection.style.display = 'none';
    }

    // Add some helpful presets
    function addPresetButtons() {
        const inputSection = document.querySelector('.input-section');
        const presetContainer = document.createElement('div');
        presetContainer.className = 'preset-container';
        presetContainer.innerHTML = `
            <h3>Quick Presets</h3>
            <div class="preset-buttons">
                <button type="button" class="preset-btn" data-eyepiece="18" data-magnification="10">10x Objective (18mm)</button>
                <button type="button" class="preset-btn" data-eyepiece="18" data-magnification="20">20x Objective (18mm)</button>
                <button type="button" class="preset-btn" data-eyepiece="18" data-magnification="40">40x Objective (18mm)</button>
                <button type="button" class="preset-btn" data-eyepiece="18" data-magnification="100">100x Objective (18mm)</button>
            </div>
        `;
        
        inputSection.appendChild(presetContainer);

        // Add preset button functionality
        presetContainer.addEventListener('click', function(e) {
            if (e.target.classList.contains('preset-btn')) {
                const eyepiece = e.target.dataset.eyepiece;
                const magnification = e.target.dataset.magnification;
                
                eyepieceInput.value = eyepiece;
                magnificationInput.value = magnification;
                
                // Trigger calculation
                calculateFieldOfView();
            }
        });
    }

    // Initialize presets
    addPresetButtons();

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Enter to calculate
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            calculateFieldOfView();
        }
    });

    // ===== MITOTIC COUNTING FUNCTIONALITY =====
    
    // Mitotic counting variables
    let mitoticCounts = [];
    let currentFieldCount = 10; // Default to 10 HPFs

    // Mitotic counting elements
    const fieldCountRadios = document.querySelectorAll('input[name="field-count"]');
    const currentFieldText = document.getElementById('current-field-text');
    const mitoticCountInput = document.getElementById('mitotic-count');
    const addMitoticBtn = document.getElementById('add-mitotic-btn');
    const calculateMitoticBtn = document.getElementById('calculate-mitotic-btn');
    const resetMitoticBtn = document.getElementById('reset-mitotic-btn');
    const mitoticProgress = document.getElementById('mitotic-progress');
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const mitoticEntries = document.getElementById('mitotic-entries');
    const entriesList = document.getElementById('entries-list');
    const mitoticResultsSection = document.getElementById('mitotic-results-section');
    const mitoticResult = document.getElementById('mitotic-result');
    const mitoticErrorSection = document.getElementById('mitotic-error-section');
    const mitoticErrorMessage = document.getElementById('mitotic-error-message');

    // Initialize mitotic counting
    initializeMitoticCounting();

    function initializeMitoticCounting() {
        console.log('Initializing mitotic counting...');
        
        // Field count radio button handlers
        fieldCountRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.checked) {
                    currentFieldCount = parseInt(this.value);
                    console.log('Field count changed to:', currentFieldCount);
                    resetMitoticCounting();
                }
            });
        });

        // Button event listeners
        addMitoticBtn.addEventListener('click', addMitoticCount);
        calculateMitoticBtn.addEventListener('click', calculateMitoticActivity);
        resetMitoticBtn.addEventListener('click', resetMitoticCounting);

        // Input validation for mitotic count
        mitoticCountInput.addEventListener('input', function() {
            hideMitoticError();
            const value = parseInt(this.value);
            if (this.value && (isNaN(value) || value < 0)) {
                this.style.borderColor = '#dc2626';
            } else {
                this.style.borderColor = '#e5e7eb';
            }
        });

        // Enter key to add count
        mitoticCountInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                addMitoticCount();
            }
        });

        // Initialize display
        updateCurrentFieldDisplay();
        console.log('Mitotic counting initialized successfully');
    }

    function addMitoticCount() {
        console.log('Add mitotic count clicked');
        const count = parseInt(mitoticCountInput.value);
        console.log('Count value:', count);

        // Validate input
        if (isNaN(count) || count < 0) {
            showMitoticError('Please enter a valid mitotic count (0 or greater).');
            return;
        }

        // Add count to array
        mitoticCounts.push(count);
        console.log('Mitotic counts array:', mitoticCounts);
        
        // Update display
        updateProgress();
        updateEntriesList();
        updateCurrentFieldDisplay();
        
        // Clear input
        mitoticCountInput.value = '';
        mitoticCountInput.focus();

        // Check if all fields are completed
        if (mitoticCounts.length >= currentFieldCount) {
            calculateMitoticBtn.disabled = false;
            addMitoticBtn.disabled = true;
            mitoticCountInput.disabled = true;
            currentFieldText.textContent = `All ${currentFieldCount} fields completed! Click "Calculate Mitotic Activity" to see results.`;
            currentFieldText.style.color = '#059669';
        }
    }

    function calculateMitoticActivity() {
        if (mitoticCounts.length < currentFieldCount) {
            showMitoticError(`Please complete all ${currentFieldCount} fields before calculating.`);
            return;
        }

        // Calculate results
        const totalCount = mitoticCounts.reduce((sum, count) => sum + count, 0);
        const averageCount = totalCount / mitoticCounts.length;
        const fieldsCompleted = mitoticCounts.length;

        // Display results
        displayMitoticResults({
            totalCount: totalCount,
            averageCount: averageCount,
            fieldsCompleted: fieldsCompleted,
            individualCounts: [...mitoticCounts]
        });
    }

    function displayMitoticResults(results) {
        hideMitoticError();

        const resultItems = [
            {
                label: 'Total Mitotic Count',
                value: results.totalCount.toFixed(0),
                unit: 'mitoses',
                description: `Sum of all ${results.fieldsCompleted} HPF counts`
            },
            {
                label: 'Average per HPF',
                value: results.averageCount.toFixed(2),
                unit: 'mitoses/HPF',
                description: `Average mitotic count per high power field`
            },
            {
                label: 'Fields Analyzed',
                value: results.fieldsCompleted.toFixed(0),
                unit: 'HPFs',
                description: `Number of high power fields counted`
            }
        ];

        // Generate HTML for results
        const resultsHTML = resultItems.map(item => `
            <div class="mitotic-result-item">
                <div class="mitotic-result-label">${item.label}</div>
                <div class="mitotic-result-value">
                    ${item.value} <span class="mitotic-result-unit">${item.unit}</span>
                </div>
                <div class="mitotic-result-description">${item.description}</div>
            </div>
        `).join('');

        // Update the result container
        mitoticResult.innerHTML = resultsHTML;

        // Show results section
        mitoticResultsSection.style.display = 'block';

        // Scroll to results
        mitoticResultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function updateCurrentFieldDisplay() {
        if (mitoticCounts.length < currentFieldCount) {
            const nextField = mitoticCounts.length + 1;
            currentFieldText.textContent = `Enter mitotic count for Field ${nextField} of ${currentFieldCount}:`;
            currentFieldText.style.color = '#0c4a6e';
        }
    }

    function updateProgress() {
        const progress = (mitoticCounts.length / currentFieldCount) * 100;
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${mitoticCounts.length} of ${currentFieldCount} fields completed`;
        
        // Show progress section
        mitoticProgress.style.display = 'block';
    }

    function updateEntriesList() {
        const entriesHTML = mitoticCounts.map((count, index) => `
            <div class="entry-item">
                <div class="field-number">Field ${index + 1}</div>
                <div class="count-value">${count}</div>
            </div>
        `).join('');

        entriesList.innerHTML = entriesHTML;
        
        // Show entries section
        mitoticEntries.style.display = 'block';
    }

    function resetMitoticCounting() {
        mitoticCounts = [];
        
        // Reset UI elements
        mitoticCountInput.value = '';
        mitoticCountInput.disabled = false;
        mitoticCountInput.focus();
        
        addMitoticBtn.disabled = false;
        calculateMitoticBtn.disabled = true;
        
        // Hide sections
        mitoticProgress.style.display = 'none';
        mitoticEntries.style.display = 'none';
        mitoticResultsSection.style.display = 'none';
        hideMitoticError();
        
        // Reset progress
        progressFill.style.width = '0%';
        
        // Update display
        updateCurrentFieldDisplay();
    }

    function showMitoticError(message) {
        mitoticErrorMessage.textContent = message;
        mitoticErrorSection.style.display = 'block';
        mitoticResultsSection.style.display = 'none';
        
        // Scroll to error
        mitoticErrorSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function hideMitoticError() {
        mitoticErrorSection.style.display = 'none';
    }
});
