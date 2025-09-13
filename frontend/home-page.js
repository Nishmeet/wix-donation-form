/**
 * WIX VELO - HOME PAGE DONATION FORM
 * 
 * INSTRUCTIONS:
 * 1. Copy this ENTIRE file content
 * 2. In Wix Editor -> Enable Velo -> Home Page -> Page Code
 * 3. Delete everything in the code editor
 * 4. Paste this code
 * 5. Save (Ctrl+S)
 */

// Import the backend payment function
import { createPayment } from 'backend/payments';
import wixPay from 'wix-pay';

// Global variable to track selected donation amount
let selectedDonationAmount = 0;

/**
 * This runs when your home page loads
 */
$w.onReady(function () {
    console.log("Donation form initialized on home page");
    
    // Initialize the form
    initializeDonationForm();
    
    // Set up button click handlers for preset amounts
    setupPresetAmountButtons();
    
    // Set up custom amount input handler
    setupCustomAmountInput();
    
    // Set up the main donate button
    setupDonateButton();
});

/**
 * Initialize the donation form with default values
 */
function initializeDonationForm() {
    // Set default text
    $w("#selectedAmount").text = "Select a donation amount";
    $w("#customAmount").placeholder = "Enter custom amount ($)";
    
    // Disable donate button initially
    $w("#donateButton").disable();
    $w("#donateButton").label = "Donate Now";
    
    // Clear any previous selections
    resetForm();
}

/**
 * Set up click handlers for the preset amount buttons
 */
function setupPresetAmountButtons() {
    $w("#amount10").onClick(() => {
        console.log("$10 button clicked");
        selectAmount(10);
    });
    
    $w("#amount25").onClick(() => {
        console.log("$25 button clicked");
        selectAmount(25);
    });
    
    $w("#amount50").onClick(() => {
        console.log("$50 button clicked");
        selectAmount(50);
    });
    
    $w("#amount100").onClick(() => {
        console.log("$100 button clicked");
        selectAmount(100);
    });
}

/**
 * Set up the custom amount input field
 */
function setupCustomAmountInput() {
    $w("#customAmount").onInput(() => {
        const customValue = parseFloat($w("#customAmount").value);
        console.log("Custom amount entered:", customValue);
        
        if (customValue > 0) {
            selectAmount(customValue);
            clearPresetButtonHighlights();
        } else if ($w("#customAmount").value === "") {
            // If input is cleared, reset form
            resetForm();
        }
    });
}

/**
 * Set up the main donate button
 */
function setupDonateButton() {
    $w("#donateButton").onClick(() => {
        console.log("Donate button clicked, amount:", selectedDonationAmount);
        processDonation();
    });
}

/**
 * Handle amount selection (both preset and custom)
 */
function selectAmount(amount) {
    selectedDonationAmount = amount;
    
    // Update display
    $w("#selectedAmount").text = `Selected: $${amount}`;
    
    // Clear custom input if a preset button was clicked
    if ([10, 25, 50, 100].includes(amount)) {
        $w("#customAmount").value = "";
    }
    
    // Highlight the selected preset button (if applicable)
    highlightSelectedButton(amount);
    
    // Enable the donate button
    $w("#donateButton").enable();
    
    console.log("Amount selected:", amount);
}

/**
 * Highlight the selected preset amount button
 */
function highlightSelectedButton(amount) {
    // First, reset all button styles
    resetButtonStyles();
    
    // Then highlight the selected button (if it's a preset amount)
    const buttonId = `#amount${amount}`;
    if ([10, 25, 50, 100].includes(amount) && $w(buttonId)) {
        $w(buttonId).style.backgroundColor = "#007bff";
        $w(buttonId).style.color = "#ffffff";
        $w(buttonId).style.borderColor = "#007bff";
    }
}

/**
 * Reset all preset button styles to default
 */
function resetButtonStyles() {
    const buttonIds = ["#amount10", "#amount25", "#amount50", "#amount100"];
    
    buttonIds.forEach(id => {
        if ($w(id)) {
            $w(id).style.backgroundColor = "#f8f9fa";
            $w(id).style.color = "#333333";
            $w(id).style.borderColor = "#dee2e6";
        }
    });
}

/**
 * Clear preset button highlights (used when custom amount is entered)
 */
function clearPresetButtonHighlights() {
    resetButtonStyles();
}

/**
 * Process the donation payment
 */
async function processDonation() {
    // Validate amount
    if (selectedDonationAmount <= 0) {
        $w("#selectedAmount").text = "⚠️ Please select a donation amount";
        $w("#selectedAmount").style.color = "#dc3545"; // Red color
        return;
    }
    
    try {
        // Show loading state
        $w("#donateButton").label = "Processing...";
        $w("#donateButton").disable();
        $w("#selectedAmount").text = "Processing your donation...";
        $w("#selectedAmount").style.color = "#007bff"; // Blue color
        
        console.log("Creating payment for amount:", selectedDonationAmount);
        
        // Create payment using backend function
        const payment = await createPayment(selectedDonationAmount);
        
        console.log("Payment created:", payment);
        
        // Start the Wix payment process
        const result = await wixPay.startPayment(payment.id);
        
        console.log("Payment result:", result);
        
        // Handle payment result
        if (result.status === "Successful") {
            // Success - show thank you message
            $w("#selectedAmount").text = `🎉 Thank you for your $${selectedDonationAmount} donation!`;
            $w("#selectedAmount").style.color = "#28a745"; // Green color
            
            // Reset form after success
            setTimeout(() => {
                resetForm();
            }, 3000); // Reset after 3 seconds
            
        } else {
            // Payment failed or was cancelled
            $w("#selectedAmount").text = "❌ Payment was not completed. Please try again.";
            $w("#selectedAmount").style.color = "#dc3545"; // Red color
        }
        
    } catch (error) {
        console.error("Payment error:", error);
        $w("#selectedAmount").text = "❌ Payment error. Please try again.";
        $w("#selectedAmount").style.color = "#dc3545"; // Red color
    } finally {
        // Reset button state
        $w("#donateButton").label = "Donate Now";
        $w("#donateButton").enable();
    }
}

/**
 * Reset the entire form to initial state
 */
function resetForm() {
    selectedDonationAmount = 0;
    $w("#customAmount").value = "";
    $w("#selectedAmount").text = "Select a donation amount";
    $w("#selectedAmount").style.color = "#333333"; // Default color
    resetButtonStyles();
    $w("#donateButton").disable();
    
    console.log("Form reset");
}

/**
 * Optional: Add validation for custom amounts
 */
function validateCustomAmount(amount) {
    if (isNaN(amount) || amount <= 0) {
        return false;
    }
    
    // Optional: Set minimum/maximum amounts
    if (amount < 1) {
        $w("#selectedAmount").text = "⚠️ Minimum donation is $1";
        return false;
    }
    
    if (amount > 10000) {
        $w("#selectedAmount").text = "⚠️ Maximum donation is $10,000";
        return false;
    }
    
    return true;
}
