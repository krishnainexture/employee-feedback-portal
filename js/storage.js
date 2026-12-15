
// Storage key used by our application
const STORAGE_KEY = "employeeFeedback";

// Save feedback
function saveFeedback(feedback) {

    // Get existing feedback records
    const feedbackList = getFeedback();

    // Add new feedback to the array
    feedbackList.push(feedback);

    // Save updated array in Local Storage
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(feedbackList)
    );
}

// Retrieve feedback
function getFeedback() {

    const savedData = localStorage.getItem(STORAGE_KEY);

    // Return an empty array if nothing is saved
    return savedData ? JSON.parse(savedData) : [];
}

// Update feedback
function updateFeedback(updatedFeedback) {

    const feedbackList = getFeedback();

    const updatedList = feedbackList.map(feedback => {

        if (feedback.id === updatedFeedback.id) {
            return updatedFeedback;
        }

        return feedback;
    });

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedList)
    );
}

// Delete feedback
function deleteFeedback(id) {

    const feedbackList = getFeedback();

    const updatedList = feedbackList.filter(
        feedback => feedback.id !== id
    );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedList)
    );
}

// store in local storage
