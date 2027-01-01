document.addEventListener("DOMContentLoaded", () => {

    // Get all required HTML elements
    const employeeName = document.getElementById("detailEmployeeName");
    const email = document.getElementById("detailEmail");
    const department = document.getElementById("detailDepartment");
    const category = document.getElementById("detailCategory");
    const rating = document.getElementById("detailRating");
    const date = document.getElementById("detailDate");
    const message = document.getElementById("detailMessage");
    const detailsError = document.getElementById("detailsError");

    // Get feedback ID from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const feedbackId = urlParams.get("id");

    // Check whether an ID is available
    if (!feedbackId) {
        showError("Feedback ID is missing.");
        return;
    }

    // Get all saved feedback records
    const feedbackList = getFeedback();

    // Find the selected feedback record
    const feedback = feedbackList.find(
        item => String(item.id) === feedbackId
    );

    // Check whether the feedback record exists
    if (!feedback) {
        showError("Feedback record not found.");
        return;
    }

    // Display feedback details
    employeeName.textContent = feedback.employeeName || "N/A";
    email.textContent = feedback.email || "N/A";
    department.textContent = feedback.department || "N/A";
    category.textContent = feedback.category || "N/A";
    rating.textContent = `${feedback.rating ?? "N/A"}/5`;

    // Format feedback date
    const feedbackDate = new Date(feedback.date);

    date.textContent = isNaN(feedbackDate.getTime())
        ? "Invalid date"
        : feedbackDate.toLocaleDateString();

    message.textContent = feedback.message || "No message available.";

    // Display error message when record is unavailable
    function showError(errorMessage) {
        detailsError.textContent = errorMessage;
    }
});