
// 1. Select the feedback form
const feedbackForm = document.querySelector("#feedbackForm");

// 2. Select all form fields
const employeeName = document.querySelector("#employeeName");
const email = document.querySelector("#email");
const department = document.querySelector("#department");
const category = document.querySelector("#category");
const rating = document.querySelector("#rating");
const message = document.querySelector("#message");

// 3. Select the success message element
const formMessage = document.querySelector("#formMessage");

// 4. Function to display an error
function showError(input, errorId, errorMessage) {
    const errorElement = document.querySelector(`#${errorId}`);

    errorElement.textContent = errorMessage;
    input.setAttribute("aria-invalid", "true");
}

// 5. Function to clear an error
function clearError(input, errorId) {
    const errorElement = document.querySelector(`#${errorId}`);

    errorElement.textContent = "";
    input.removeAttribute("aria-invalid");
}

// 6. Validate the form when submitted
feedbackForm.addEventListener("submit", function (event) {

    // Prevent the browser's default form submission
    event.preventDefault();

    // Clear previous errors
    const fields = [
        [employeeName, "employeeNameError"],
        [email, "emailError"],
        [department, "departmentError"],
        [category, "categoryError"],
        [rating, "ratingError"],
        [message, "messageError"]
    ];

    fields.forEach(([input, errorId]) => {
        clearError(input, errorId);
    });

    formMessage.textContent = "";

    let isValid = true;

    // Employee name validation
    if (employeeName.value.trim() === "") {
        showError(
            employeeName,
            "employeeNameError",
            "Please enter your name."
        );
        isValid = false;
    }

    // Email validation
    if (email.value.trim() === "") {
        showError(email, "emailError", "Please enter your email.");
        isValid = false;
    } else if (!email.checkValidity()) {
        showError(email, "emailError", "Please enter a valid email.");
        isValid = false;
    }

    // Department validation
    if (department.value === "") {
        showError(
            department,
            "departmentError",
            "Please select your department."
        );
        isValid = false;
    }

    // Category validation
    if (category.value === "") {
        showError(
            category,
            "categoryError",
            "Please select a feedback category."
        );
        isValid = false;
    }

    // Rating validation
    if (rating.value === "") {
        showError(rating, "ratingError", "Please select a rating.");
        isValid = false;
    }

    // Feedback message validation
    if (message.value.trim().length < 10) {
        showError(
            message,
            "messageError",
            "Feedback must contain at least 10 characters."
        );
        isValid = false;
    }

  if (isValid) {

    // Create feedback object
    const feedback = {
        id: Date.now(),
        employeeName: employeeName.value.trim(),
        email: email.value.trim(),
        department: department.value,
        category: category.value,
        rating: Number(rating.value),
        message: message.value.trim(),
        date: new Date().toISOString()
    };

    // Save feedback
    saveFeedback(feedback);

    // Display success message
    formMessage.textContent =
        "Your feedback has been saved successfully!";

    // Reset form
    feedbackForm.reset();
}

});
