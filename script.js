
const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");

const successMessage =
    document.getElementById("successMessage");

// Function to display error messages
function showError(input, errorId, message) {

    const errorElement = document.getElementById(errorId);

    errorElement.textContent = message;

    input.setAttribute("aria-invalid", "true");
}

// Function to clear errors
function clearError(input, errorId) {

    const errorElement = document.getElementById(errorId);

    errorElement.textContent = "";

    input.removeAttribute("aria-invalid");
}

// Validate the form
function validateForm() {

    let isValid = true;

    successMessage.textContent = "";

    // Name validation
    if (nameInput.value.trim() === "") {

        showError(
            nameInput,
            "nameError",
            "Please enter your name."
        );

        isValid = false;

    } else {
        clearError(nameInput, "nameError");
    }

    // Email validation
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value.trim() === "") {

        showError(
            emailInput,
            "emailError",
            "Please enter your email."
        );

        isValid = false;

    } else if (!emailPattern.test(emailInput.value.trim())) {

        showError(
            emailInput,
            "emailError",
            "Please enter a valid email address."
        );

        isValid = false;

    } else {
        clearError(emailInput, "emailError");
    }

    // Subject validation
    if (subjectInput.value.trim() === "") {

        showError(
            subjectInput,
            "subjectError",
            "Please enter a subject."
        );

        isValid = false;

    } else {
        clearError(subjectInput, "subjectError");
    }

    // Message validation
    if (messageInput.value.trim() === "") {

        showError(
            messageInput,
            "messageError",
            "Please enter your message."
        );

        isValid = false;

    } else {
        clearError(messageInput, "messageError");
    }

    return isValid;
}

// Form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (validateForm()) {

        successMessage.textContent =
            "Your form has been validated successfully!";

        form.reset();

        // Clear validation states after reset
        clearError(nameInput, "nameError");
        clearError(emailInput, "emailError");
        clearError(subjectInput, "subjectError");
        clearError(messageInput, "messageError");
    }

});

// Clear individual errors while typing
[
    [nameInput, "nameError"],
    [emailInput, "emailError"],
    [subjectInput, "subjectError"],
    [messageInput, "messageError"]
].forEach(([input, errorId]) => {

    input.addEventListener("input", function() {
        clearError(input, errorId);
        successMessage.textContent = "";
    });

});
