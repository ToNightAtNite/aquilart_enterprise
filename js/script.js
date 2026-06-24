// PRELOADER
window.addEventListener("load", () => {
    document.getElementById("preloader").style.display = "none";
});

// MOBILE MENU
function toggleMenu(){
    document.querySelector(".nav-links").classList.toggle("active");
}

// HERO SLIDER
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide(){
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");
    index = (index + 1) % slides.length;
}
setInterval(showSlide, 5000);

// SCROLL REVEAL
window.addEventListener("scroll", () => {
    document.querySelectorAll(".card").forEach(card => {
        let rect = card.getBoundingClientRect();
        if(rect.top < window.innerHeight - 100){
            card.style.opacity = 1;
            card.style.transform = "translateY(0)";
        }
    });
});

// PORTFOLIO FILTER
function filter(cat){
    document.querySelectorAll(".item").forEach(el => {
        el.style.display = (cat === "all" || el.classList.contains(cat)) ? "block" : "none";
    });
}