
document.addEventListener("DOMContentLoaded", () => {

    // Get HTML elements
    const searchFeedback = document.getElementById("searchFeedback");
    const departmentFilter = document.getElementById("departmentFilter");
    const ratingFilter = document.getElementById("ratingFilter");
    const sortFeedback = document.getElementById("sortFeedback");
    const feedbackCount = document.getElementById("feedbackCount");
    const feedbackTableBody = document.getElementById("feedbackTableBody");

    // Check whether all required elements exist
    if (
        !searchFeedback ||
        !departmentFilter ||
        !ratingFilter ||
        !sortFeedback ||
        !feedbackCount ||
        !feedbackTableBody
    ) {
        console.error("Feedback list: Required HTML elements are missing.");
        return;
    }

    // Display records when the page loads
    displayFeedback();

    // Listen for user interactions
    searchFeedback.addEventListener("input", displayFeedback);
    departmentFilter.addEventListener("change", displayFeedback);
    ratingFilter.addEventListener("change", displayFeedback);
    sortFeedback.addEventListener("change", displayFeedback);

    // Convert values safely to lowercase strings
    function normalize(value) {
        return String(value ?? "").trim().toLowerCase();
    }

    // Display feedback records
    function displayFeedback() {

        // Get records from Local Storage
        let feedbackList = getFeedback();

        // Search across multiple fields
        const searchValue = normalize(searchFeedback.value);

        if (searchValue !== "") {
            feedbackList = feedbackList.filter(feedback => {

                return (
                    normalize(feedback.employeeName).includes(searchValue) ||
                    normalize(feedback.email).includes(searchValue) ||
                    normalize(feedback.department).includes(searchValue) ||
                    normalize(feedback.category).includes(searchValue) ||
                    normalize(feedback.message).includes(searchValue)
                );

            });
        }

        // Filter by department
        const selectedDepartment = departmentFilter.value;

        if (selectedDepartment !== "") {
            feedbackList = feedbackList.filter(
                feedback => feedback.department === selectedDepartment
            );
        }

        // Filter by rating
        const selectedRating = ratingFilter.value;

        if (selectedRating !== "") {
            feedbackList = feedbackList.filter(
                feedback => Number(feedback.rating) === Number(selectedRating)
            );
        }

        // Sort records
        const sortValue = sortFeedback.value;

        feedbackList.sort((a, b) => {

            if (sortValue === "newest") {
                return new Date(b.date) - new Date(a.date);
            }

            if (sortValue === "oldest") {
                return new Date(a.date) - new Date(b.date);
            }

            if (sortValue === "highest") {
                return Number(b.rating) - Number(a.rating);
            }

            if (sortValue === "lowest") {
                return Number(a.rating) - Number(b.rating);
            }

            return 0;
        });

        // Update result count
        feedbackCount.textContent = `Total: ${feedbackList.length}`;

        // Clear old table rows
        feedbackTableBody.innerHTML = "";

        // Show message when no records match
        if (feedbackList.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 6;
            cell.textContent = "No matching feedback records found.";

            row.appendChild(cell);
            feedbackTableBody.appendChild(row);

            return;
        }

        // Create table rows
        feedbackList.forEach(feedback => {

            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = feedback.employeeName || "N/A";

            const departmentCell = document.createElement("td");
            departmentCell.textContent = feedback.department || "N/A";

            const categoryCell = document.createElement("td");
            categoryCell.textContent = feedback.category || "N/A";

            const ratingCell = document.createElement("td");
            ratingCell.textContent = `${feedback.rating ?? "N/A"}/5`;

            const dateCell = document.createElement("td");
            const feedbackDate = new Date(feedback.date);

            dateCell.textContent = isNaN(feedbackDate.getTime())
                ? "Invalid date"
                : feedbackDate.toLocaleDateString();

            // View action
            const actionCell = document.createElement("td");

            const viewLink = document.createElement("a");
            viewLink.textContent = "View";
            viewLink.href =
                `feedback-details.html?id=${encodeURIComponent(feedback.id)}`;

            // Delete action
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {

                const confirmed = confirm(
                    `Delete feedback from ${feedback.employeeName || "this employee"}?`
                );

                if (confirmed) {
                    deleteFeedback(feedback.id);
                    displayFeedback();
                }

            });

            actionCell.append(viewLink, " ", deleteButton);

            row.append(
                nameCell,
                departmentCell,
                categoryCell,
                ratingCell,
                dateCell,
                actionCell
            );

            feedbackTableBody.appendChild(row);

        });

    }

});
