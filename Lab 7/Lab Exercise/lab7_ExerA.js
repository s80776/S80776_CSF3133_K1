
// automatic Slideshow
let slideIndex = 0;

function showSlides() {
    const slides = document.querySelectorAll(".slide");

    // hide all slides
    slides.forEach(function (slide) {
        slide.style.display = "none";
    });

    // move to next slide
    slideIndex++;

    // return to the first slide after the last slide
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // display current slide
    slides[slideIndex - 1].style.display = "block";

    // change slide every 3 seconds
    setTimeout(showSlides, 3000);
}

// start slideshow
showSlides();


// Volunteer Registration Progress Bar
let progress = 0;

const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progressText");
const fullMessage = document.getElementById("fullMessage");
const progressTrack = document.getElementById("progressTrack");

// update progress bar
function updateProgress() {
    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "%";

    progressTrack.setAttribute("aria-valuenow", progress);

    if (progress >= 100) {
        fullMessage.textContent = "Registration full!";
        joinButton.disabled = true;
    } else {
        fullMessage.textContent = "";
        joinButton.disabled = false;
    }
}

// increase progress by 10% when clicked
joinButton.addEventListener("click", function () {
    progress = Math.min(progress + 10, 100);
    updateProgress();
});

// reset progress bar
resetButton.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});


// Collapsible Section
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const answer = this.nextElementSibling;

        // show/hide answer
        const isOpen = answer.classList.toggle("open");

        // update button state
        this.setAttribute("aria-expanded", isOpen);

        // change + to -
        this.querySelector("span").textContent = isOpen ? "−" : "+";

    });

});
