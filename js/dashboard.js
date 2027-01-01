document.addEventListener("DOMContentLoaded", () => {

    // Get feedback records from Local Storage
    const feedbackList = getFeedback();

    // Get dashboard elements
    const totalFeedback = document.getElementById("totalFeedback");
    const averageRating = document.getElementById("averageRating");
    const totalDepartments = document.getElementById("totalDepartments");
    const recentFeedback = document.getElementById("recentFeedback");

    // Display total feedback
    totalFeedback.textContent = feedbackList.length;

    // Calculate average rating
    const totalRating = feedbackList.reduce(
        (sum, feedback) => sum + Number(feedback.rating),
        0
    );

    const average = feedbackList.length > 0
        ? totalRating / feedbackList.length
        : 0;

    averageRating.textContent = average.toFixed(1);

    // Calculate unique departments
    const departments = new Set(
        feedbackList.map(feedback => feedback.department)
    );

    totalDepartments.textContent = departments.size;

    // Display recent feedback
    displayRecentFeedback(feedbackList, recentFeedback);

});


// Display latest five feedback records
function displayRecentFeedback(feedbackList, container) {

    container.innerHTML = "";

    if (feedbackList.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No feedback available yet.";
        container.appendChild(message);
        return;
    }

    // Sort feedback by newest date
    const recentList = [...feedbackList].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
    );

    // Display only five records
    recentList.slice(0, 5).forEach(feedback => {

        const item = document.createElement("div");
        item.classList.add("recent-feedback-item");

        const name = document.createElement("h3");
        name.textContent = feedback.employeeName;

        const department = document.createElement("p");
        department.textContent = `Department: ${feedback.department}`;

        const rating = document.createElement("p");
        rating.textContent = `Rating: ${feedback.rating}/5`;

        item.append(name, department, rating);

        container.appendChild(item);

    });

}