/* =========================================
   MOBILE NAVBAR
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("show")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});


/* Close mobile menu after clicking a link */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =========================================
   FAQ
========================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqItems.forEach(otherItem => {

            if (otherItem !== item) {
                otherItem.classList.remove("active");
            }

        });

        item.classList.toggle("active");

    });

});


/* =========================================
   PARTNERSHIP FORM
========================================= */

const partnershipForm =
    document.getElementById("partnershipForm");

const formMessage =
    document.getElementById("formMessage");


partnershipForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const university =
        document.getElementById("university").value.trim();

    const message =
        document.getElementById("message").value.trim();


    /* Basic validation */

    if (
        name === "" ||
        email === "" ||
        university === "" ||
        message === ""
    ) {

        formMessage.textContent =
            "Please fill in all required fields.";

        formMessage.style.color = "#d62828";

        return;

    }


    /* Email validation */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        formMessage.style.color = "#d62828";

        return;

    }


    /* Mock form submission */

    const formData = {

        name: name,
        email: email,
        university: university,
        message: message

    };

    console.log(
        "Partnership Request:",
        formData
    );


    /* Success message */

    formMessage.textContent =
        "Thank you! Your partnership request has been submitted successfully.";

    formMessage.style.color = "#16803c";


    /* Clear form */

    partnershipForm.reset();

});


/* =========================================
   SCROLL ANIMATION
========================================= */

const animatedElements =
    document.querySelectorAll(
        ".program-card, .benefit-box, .process-card, .testimonial-card, .faq-item, .apply-form"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );


animatedElements.forEach(element => {

    element.classList.add("scroll-hidden");

    observer.observe(element);

});


/* =========================================
   ADD SCROLL ANIMATION CSS
========================================= */

const animationStyle =
    document.createElement("style");

animationStyle.textContent = `

    .scroll-hidden {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity .7s ease, transform .7s ease;
    }

    .scroll-hidden.visible {
        opacity: 1;
        transform: translateY(0);
    }

`;

document.head.appendChild(animationStyle);


/* =========================================
   NAVBAR SHADOW ON SCROLL
========================================= */

const navbar =
    document.querySelector(".navbar");


window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 6px 25px rgba(0,0,0,.20)";

    } else {

        navbar.style.boxShadow =
            "0 4px 20px rgba(0,0,0,.12)";

    }

});