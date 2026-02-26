let slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide() {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
}

setInterval(showSlide, 3000);