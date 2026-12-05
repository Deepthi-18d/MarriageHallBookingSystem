
// ======================================
// CUSTOMER NAME INPUT VALIDATION
// ======================================

const customerNameInput = document.getElementById("customerName");

// Block numbers and special characters while typing
customerNameInput.addEventListener("keydown", function (event) {

    // Allow navigation and editing keys
    const allowedKeys = [
        "Backspace",
        "Delete",
        "Tab",
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End"
    ];

    if (
        allowedKeys.includes(event.key) ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey
    ) {
        return;
    }

    // Allow only uppercase letters, lowercase letters and spaces
    if (event.key.length === 1 && !/^[A-Za-z ]$/.test(event.key)) {
        event.preventDefault();
    }
});

// Block invalid text insertion
customerNameInput.addEventListener("beforeinput", function (event) {

    if (
        event.data !== null &&
        event.data !== undefined &&
        !/^[A-Za-z ]+$/.test(event.data)
    ) {
        event.preventDefault();
    }
});

// Block invalid pasted text
customerNameInput.addEventListener("paste", function (event) {

    const pastedText = event.clipboardData.getData("text");

    if (!/^[A-Za-z ]+$/.test(pastedText)) {
        event.preventDefault();
    }
});
