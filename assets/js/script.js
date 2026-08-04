//===============================
// HERO BANNER
//===============================

// Bootstrap Carousel

const heroCarousel = document.querySelector("#heroCarousel");

const carousel = new bootstrap.Carousel(heroCarousel, {
    interval: 5000,
    ride: "carousel",
    pause: false,
    touch: true,
    wrap: true
});

//===============================
// Animate Content
//===============================

heroCarousel.addEventListener("slide.bs.carousel", function () {

    const contents = document.querySelectorAll(".hero-content");

    contents.forEach(content => {

        content.style.opacity = "0";
        content.style.transform = "translateX(-80px)";

    });

});

//===============================

heroCarousel.addEventListener("slid.bs.carousel", function () {

    const activeContent =
        document.querySelector(".carousel-item.active .hero-content");

    activeContent.style.transition = ".8s";

    activeContent.style.opacity = "1";
    activeContent.style.transform = "translateX(0)";

});

//===============================
// Background Zoom Animation
//===============================

const slides = document.querySelectorAll(".banner-bg");

function resetZoom() {

    slides.forEach(slide => {

        slide.style.animation = "none";

        slide.offsetHeight;

        slide.style.animation =
            "zoomBanner 8s linear infinite alternate";

    });

}

heroCarousel.addEventListener("slid.bs.carousel", resetZoom);

//===============================
// Initial Animation
//===============================

window.addEventListener("load", () => {

    const activeContent =
        document.querySelector(".carousel-item.active .hero-content");

    activeContent.style.opacity = "1";
    activeContent.style.transform = "translateX(0)";

});