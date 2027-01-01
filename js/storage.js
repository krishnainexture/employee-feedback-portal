
const STORAGE_KEY = "employeeFeedback";

// Retrieve feedback records
function getFeedback() {

    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
            return [];
        }

        const feedbackList = JSON.parse(savedData);

        if (!Array.isArray(feedbackList)) {
            console.error("Stored feedback data is not an array.");
            return [];
        }

        return feedbackList;

    } catch (error) {
        console.error("Unable to retrieve feedback:", error);
        return [];
    }
}

// Save feedback
function saveFeedback(feedback) {

    try {
        const feedbackList = getFeedback();

        feedbackList.push(feedback);

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(feedbackList)
        );

        return true;

    } catch (error) {
        console.error("Unable to save feedback:", error);
        return false;
    }
}

// Update feedback
function updateFeedback(updatedFeedback) {

    const feedbackList = getFeedback();

    const updatedList = feedbackList.map(feedback =>
        feedback.id === updatedFeedback.id
            ? updatedFeedback
            : feedback
    );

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
