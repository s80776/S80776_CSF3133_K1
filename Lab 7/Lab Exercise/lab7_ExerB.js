
// Contact Button
// Scroll to the Join section when Contact button is clicked.
const contactButton = document.getElementById("contactButton");

contactButton.addEventListener("click", function () {
    document.getElementById("join").scrollIntoView({
        behavior: "smooth"
    });
});


// Form Progress Bar
// Each completed field contributes 25% to the progress.
const joinForm = document.getElementById("joinForm");

const formFields = [
    document.getElementById("fullName"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressMessage = document.getElementById("progressMessage");
const progressTrack = document.getElementById("progressTrack");


// Update the progress bar based on completed fields.
function updateProgress() {
    let completedFields = 0;

    formFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            completedFields++;
        }
    });

    const percentage = completedFields * 25;

    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "%";

    progressTrack.setAttribute("aria-valuenow", percentage);

    if (percentage === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = "Complete all fields to continue.";
    }
}


// Update progress when users type or select an option.
formFields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});


// Form Submission
joinForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (joinForm.checkValidity()) {
        document.getElementById("formMessage").textContent =
            "Thank you for joining KampusFit Club!";

        joinForm.reset();
        updateProgress();
    }
});
