
/* Form Submission */
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

    this.reset();

});


/* 4. Automatic Slideshow */
const images = [
    {
        src: "ocean.jpg",
        caption: "Exploring New Places"
    },
    {
        src: "reading.jpg",
        caption: "Reading and Learning"
    },
    {
        src: "music.jpg",
        caption: "Listening to Songs and Music"
    }
];

let currentSlide = 0;

function changeSlide() {

    currentSlide++;

    if (currentSlide >= images.length) {
        currentSlide = 0;
    }

    document.getElementById("slideImage").src =
        images[currentSlide].src;

    document.getElementById("slideCaption").textContent =
        images[currentSlide].caption;
}

setInterval(changeSlide, 3000);


/* 7. Collapsible Section */
const questions = document.querySelectorAll(".faq-question");

questions.forEach(function(question) {

    question.addEventListener("click", function() {

        const faq = this.parentElement;

        faq.classList.toggle("active");

        const icon = this.querySelector("span");

        if (faq.classList.contains("active")) {
            icon.textContent = "-";
        } else {
            icon.textContent = "+";
        }

    });

});
