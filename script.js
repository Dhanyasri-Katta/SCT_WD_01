// Navbar color change on scroll

window.addEventListener("scroll", function () {

    const navbar = document.getElementById("navbar");

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});

// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});

// Close menu after clicking a link

const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link){

    link.addEventListener("click", function(){

        navLinks.classList.remove("active");

    });

});