document.addEventListener("DOMContentLoaded", function () {

    /* =========================================================
       MOBILE MENU ELEMENTS
    ========================================================= */

    const openMenu = document.getElementById("openMenu");
    const closeMenu = document.getElementById("closeMenu");
    const mobileMenu = document.getElementById("mobileMenu");
    const menuOverlay = document.getElementById("menuOverlay");


    /* =========================================================
       OPEN MOBILE MENU
    ========================================================= */

    function openMobileMenu() {

        if (mobileMenu) {
            mobileMenu.classList.add("active");
        }

        if (menuOverlay) {
            menuOverlay.classList.add("active");
        }

        /* Prevent background scrolling */
        document.body.style.overflow = "hidden";

    }


    /* =========================================================
       CLOSE MOBILE MENU
    ========================================================= */

    function closeMobileMenu() {

        if (mobileMenu) {
            mobileMenu.classList.remove("active");
        }

        if (menuOverlay) {
            menuOverlay.classList.remove("active");
        }

        /* Enable background scrolling */
        document.body.style.overflow = "";

    }


    /* =========================================================
       HAMBURGER BUTTON
    ========================================================= */

    if (openMenu) {

        openMenu.addEventListener(
            "click",
            openMobileMenu
        );

    }


    /* =========================================================
       EXIT / CLOSE BUTTON
    ========================================================= */

    if (closeMenu) {

        closeMenu.addEventListener(
            "click",
            closeMobileMenu
        );

    }


    /* =========================================================
       OVERLAY CLICK
    ========================================================= */

    if (menuOverlay) {

        menuOverlay.addEventListener(
            "click",
            closeMobileMenu
        );

    }


    /* =========================================================
       CLOSE MENU WHEN MOBILE LINK IS CLICKED
    ========================================================= */

    const mobileLinks =
        document.querySelectorAll(".mobile-nav a");

    mobileLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            closeMobileMenu
        );

    });


    /* =========================================================
       CLOSE WITH ESCAPE KEY
    ========================================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                closeMobileMenu();

            }

        }
    );


    /* =========================================================
       CLOSE MENU WHEN RESIZING TO DESKTOP
    ========================================================= */

    window.addEventListener(
        "resize",
        function () {

            if (window.innerWidth > 768) {

                closeMobileMenu();

            }

        }
    );

});

AOS.init({
        duration: 900,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100,
        delay: 0,
        anchorPlacement: 'top-bottom'
    });


/* =========================================================
   NEWSLETTER SUBSCRIBE VALIDATION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const newsletterForm =
        document.querySelector(".newsletter-form");

    if (!newsletterForm) return;

    const emailInput =
        newsletterForm.querySelector('input[type="email"]');

    const subscribeButton =
        newsletterForm.querySelector("button");


    /* =====================================================
       CREATE MESSAGE ELEMENT
    ===================================================== */

    const message = document.createElement("p");

    message.className = "newsletter-message";

    message.setAttribute("role", "alert");

    newsletterForm.appendChild(message);


    /* =====================================================
       FORM SUBMIT
    ===================================================== */

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const email = emailInput.value.trim();


        /* =================================================
           CLEAR PREVIOUS MESSAGE
        ================================================= */

        message.textContent = "";

        message.classList.remove(
            "error",
            "success"
        );


        /* =================================================
           EMPTY EMAIL
        ================================================= */

        if (email === "") {

            message.textContent =
                "Please enter your email address.";

            message.classList.add("error");

            emailInput.focus();

            return;
        }


        /* =================================================
           EMAIL VALIDATION
        ================================================= */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


        if (!emailPattern.test(email)) {

            message.textContent =
                "Please enter a valid email address.";

            message.classList.add("error");

            emailInput.focus();

            return;
        }


        /* =================================================
           DISABLE BUTTON
        ================================================= */

        subscribeButton.disabled = true;

        subscribeButton.textContent =
            "Subscribing...";


        /* =================================================
           SUCCESS
        ================================================= */

        setTimeout(function () {

            message.textContent =
                "Successfully subscribed! Redirecting...";

            message.classList.remove("error");

            message.classList.add("success");


            /* =============================================
               CLEAR FORM
            ============================================= */

            emailInput.value = "";


            /* =============================================
               RESTORE BUTTON
            ============================================= */

            subscribeButton.disabled = false;

            subscribeButton.textContent =
                "Subscribe";


            /* =============================================
               REDIRECT TO 404 PAGE
            ============================================= */

            setTimeout(function () {

                window.location.href = "404.html";

            }, 1500);


        }, 800);

    });


    /* =====================================================
       CLEAR ERROR WHEN USER STARTS TYPING
    ===================================================== */

    emailInput.addEventListener("input", function () {

        message.textContent = "";

        message.classList.remove(
            "error",
            "success"
        );

    });

});

/* =========================================================
   ACTIVE HEADER NAVIGATION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const desktopLinks = document.querySelectorAll(".desktop-nav a");
    const mobileLinks = document.querySelectorAll(".mobile-nav a");

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";


    /* =====================================================
       FUNCTION TO SET ACTIVE LINK
    ===================================================== */

    function setActiveLink(links) {

        links.forEach(function (link) {

            const linkPage =
                link.getAttribute("href");

            if (!linkPage) return;

            /*
             * Remove existing active class
             */
            link.classList.remove("active");


            /*
             * Ignore anchor links such as #about
             */
            if (linkPage.startsWith("#")) {
                return;
            }


            /*
             * Get only the page name
             */
            const cleanLinkPage =
                linkPage.split("/").pop().split("#")[0];


            /*
             * Highlight current page
             */
            if (
                cleanLinkPage === currentPage ||
                (currentPage === "" && cleanLinkPage === "index.html")
            ) {

                link.classList.add("active");

            }

        });

    }


    /* =====================================================
       INITIAL ACTIVE STATE
    ===================================================== */

    setActiveLink(desktopLinks);
    setActiveLink(mobileLinks);


    /* =====================================================
       CLICK ACTIVE STATE
    ===================================================== */

    [...desktopLinks, ...mobileLinks].forEach(function (link) {

        link.addEventListener("click", function () {

            /*
             * Remove active from all links
             */
            [...desktopLinks, ...mobileLinks].forEach(function (item) {
                item.classList.remove("active");
            });


            /*
             * Add active to clicked link
             */
            this.classList.add("active");

        });

    });

});



/* =========================================================
   FAQ ACCORDION
========================================================= */

const faqQuestions = document.querySelectorAll(".simple-faq-question");

faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

        const currentBox = this.closest(".simple-faq-box");

        // Close other FAQ boxes
        document.querySelectorAll(".simple-faq-box").forEach(function (box) {

            if (box !== currentBox) {
                box.classList.remove("active");
            }

        });

        // Toggle current FAQ
        currentBox.classList.toggle("active");

    });

});



document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       FAQ ELEMENTS
    ===================================================== */

    const faqItems = document.querySelectorAll(".faq-item");
    const faqQuestions = document.querySelectorAll(".faq-question");


    /* =====================================================
       OPEN FAQ FUNCTION
    ===================================================== */

    function openFAQ(item) {

        item.classList.add("active");

        const question = item.querySelector(".faq-question");

        if (question) {
            question.setAttribute("aria-expanded", "true");
        }
    }


    /* =====================================================
       CLOSE FAQ FUNCTION
    ===================================================== */

    function closeFAQ(item) {

        item.classList.remove("active");

        const question = item.querySelector(".faq-question");

        if (question) {
            question.setAttribute("aria-expanded", "false");
        }
    }


    /* =====================================================
       FAQ CLICK EVENT
    ===================================================== */

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const currentItem = this.closest(".faq-item");

            if (!currentItem) return;


            /* Check current state */

            const isOpen =
                currentItem.classList.contains("active");


            /* Close all FAQ items */

            faqItems.forEach(function (item) {

                closeFAQ(item);

            });


            /* Open clicked FAQ if it was closed */

            if (!isOpen) {

                openFAQ(currentItem);

            }

        });

    });


    /* =====================================================
       FIRST FAQ OPEN BY DEFAULT
    ===================================================== */

    if (faqItems.length > 0) {

        faqItems.forEach(function (item) {

            closeFAQ(item);

        });

        openFAQ(faqItems[0]);

    }


    /* =====================================================
       KEYBOARD ACCESSIBILITY
    ===================================================== */

    faqQuestions.forEach(function (question) {

        question.addEventListener("keydown", function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                this.click();

            }

        });

    });


    /* =====================================================
       AOS INITIALIZATION
    ===================================================== */

    if (typeof AOS !== "undefined") {

        AOS.init({

            duration: 900,

            easing: "ease-out-cubic",

            once: true,

            offset: 80,

            disable: false

        });

    }

});


/* =========================================================
   CONTACT ENQUIRY FORM JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const enquiryForm = document.querySelector(".enquiry-form");

    if (!enquiryForm) return;


    /* =====================================================
       DROPDOWN ELEMENTS
    ===================================================== */

    const dropdown = document.getElementById("enquiry-dropdown");

    const dropdownToggle = dropdown
        ? dropdown.querySelector(".dropdown-toggle")
        : null;

    const dropdownSelected = dropdown
        ? dropdown.querySelector(".dropdown-selected")
        : null;

    const dropdownOptions = dropdown
        ? dropdown.querySelectorAll(".dropdown-option")
        : [];

    const enquiryTypeInput =
        document.getElementById("enquiry-type");


    /* =====================================================
       FORM ELEMENTS
    ===================================================== */

    const nameInput =
        document.getElementById("contact-name");

    const emailInput =
        document.getElementById("contact-email");

    const phoneInput =
        document.getElementById("contact-phone");

    const gradeInput =
        document.getElementById("student-grade");

    const messageInput =
        document.getElementById("contact-message");

    const submitButton =
        enquiryForm.querySelector(".contact-submit-btn");


    /* =====================================================
       DROPDOWN INITIAL STATE
       
       IMPORTANT:
       Empty value means user has not selected anything.
    ===================================================== */

    if (enquiryTypeInput) {
        enquiryTypeInput.value = "";
    }

    if (dropdownSelected) {
        dropdownSelected.textContent =
            "Select Enquiry Type";
    }

    dropdownOptions.forEach(function (option) {
        option.classList.remove("active");
    });


    /* =====================================================
       OPEN / CLOSE DROPDOWN
    ===================================================== */

    if (dropdownToggle) {

        dropdownToggle.addEventListener("click", function (event) {

            event.stopPropagation();

            const isOpen =
                dropdown.classList.contains("open");

            dropdown.classList.toggle("open");

            dropdownToggle.setAttribute(
                "aria-expanded",
                !isOpen
            );

            /* Remove dropdown error when opened */

            if (dropdown.classList.contains("open")) {

                dropdown.classList.remove(
                    "dropdown-error"
                );

            }

        });

    }


    /* =====================================================
       SELECT DROPDOWN OPTION
    ===================================================== */

    dropdownOptions.forEach(function (option) {

        option.addEventListener("click", function () {

            const value =
                this.getAttribute("data-value");

            const text =
                this.textContent.trim();


            /* Update selected text */

            if (dropdownSelected) {

                dropdownSelected.textContent =
                    text;

            }


            /* Update hidden input */

            if (enquiryTypeInput) {

                enquiryTypeInput.value =
                    value;

            }


            /* Remove active class */

            dropdownOptions.forEach(function (item) {

                item.classList.remove("active");

            });


            /* Add active class */

            this.classList.add("active");


            /* Remove dropdown error */

            if (dropdown) {

                dropdown.classList.remove(
                    "dropdown-error"
                );

            }


            /* Close dropdown */

            dropdown.classList.remove("open");

            dropdownToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


    /* =====================================================
       CLOSE DROPDOWN WHEN CLICKING OUTSIDE
    ===================================================== */

    document.addEventListener("click", function (event) {

        if (
            dropdown &&
            !dropdown.contains(event.target)
        ) {

            dropdown.classList.remove("open");

            if (dropdownToggle) {

                dropdownToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }

    });


    /* =====================================================
       ERROR MESSAGE
    ===================================================== */

    function showError(input, message) {

        if (!input) return;

        removeError(input);

        input.classList.add("input-error");

        const error =
            document.createElement("small");

        error.className = "form-error";

        error.textContent = message;

        input.parentElement.appendChild(error);

    }


    /* =====================================================
       REMOVE ERROR
    ===================================================== */

    function removeError(input) {

        if (!input) return;

        input.classList.remove("input-error");

        const oldError =
            input.parentElement.querySelector(
                ".form-error"
            );

        if (oldError) {

            oldError.remove();

        }

    }


    /* =====================================================
       REMOVE ALL ERRORS
    ===================================================== */

    function removeAllErrors() {

        enquiryForm
            .querySelectorAll(".form-error")
            .forEach(function (error) {

                error.remove();

            });


        enquiryForm
            .querySelectorAll(".input-error")
            .forEach(function (input) {

                input.classList.remove(
                    "input-error"
                );

            });


        if (dropdown) {

            dropdown.classList.remove(
                "dropdown-error"
            );

        }

    }


    /* =====================================================
       SUCCESS MESSAGE
    ===================================================== */

    function showSuccessMessage() {

        const existingMessage =
            enquiryForm.querySelector(
                ".form-success"
            );

        if (existingMessage) {

            existingMessage.remove();

        }


        const success =
            document.createElement("div");

        success.className =
            "form-success";

        success.innerHTML = `
            <i class="fas fa-circle-check"></i>
            <span>
                Your enquiry has been submitted successfully!
            </span>
        `;


        enquiryForm.insertBefore(
            success,
            submitButton
        );


        return success;

    }


    /* =====================================================
       NAME VALIDATION
    ===================================================== */

    function validateName() {

        const value =
            nameInput.value.trim();

        removeError(nameInput);


        if (value === "") {

            showError(
                nameInput,
                "Please enter your name."
            );

            return false;

        }


        const namePattern =
            /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;


        if (!namePattern.test(value)) {

            showError(
                nameInput,
                "Name should contain alphabets only."
            );

            return false;

        }


        return true;

    }


    /* =====================================================
       EMAIL VALIDATION
    ===================================================== */

    function validateEmail() {

        const value =
            emailInput.value.trim();

        removeError(emailInput);


        if (value === "") {

            showError(
                emailInput,
                "Please enter your email address."
            );

            return false;

        }


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


        if (!emailPattern.test(value)) {

            showError(
                emailInput,
                "Please enter a valid email address."
            );

            return false;

        }


        return true;

    }


    /* =====================================================
       PHONE VALIDATION
    ===================================================== */

    function validatePhone() {

        const value =
            phoneInput.value.trim();

        removeError(phoneInput);


        if (value === "") {

            showError(
                phoneInput,
                "Please enter your phone number."
            );

            return false;

        }


        const phonePattern =
            /^[0-9]{10}$/;


        if (!phonePattern.test(value)) {

            showError(
                phoneInput,
                "Phone number must contain exactly 10 digits."
            );

            return false;

        }


        return true;

    }


    /* =====================================================
       STUDENT GRADE VALIDATION
       REQUIRED
    ===================================================== */

    function validateGrade() {

        const value =
            gradeInput.value.trim();

        removeError(gradeInput);


        /* EMPTY CHECK */

        if (value === "") {

            showError(
                gradeInput,
                "Please enter the student grade."
            );

            return false;

        }


        /* ALPHABETS / NUMBERS / SPACES / HYPHEN */

        const gradePattern =
            /^[A-Za-z0-9 -]+$/;


        if (!gradePattern.test(value)) {

            showError(
                gradeInput,
                "Please enter a valid student grade."
            );

            return false;

        }


        return true;

    }


    /* =====================================================
       ENQUIRY TYPE VALIDATION
       REQUIRED
    ===================================================== */

    function validateEnquiryType() {

        if (!enquiryTypeInput || !dropdown) {

            return false;

        }


        const value =
            enquiryTypeInput.value.trim();


        /* EMPTY CHECK */

        if (value === "") {

            dropdown.classList.add(
                "dropdown-error"
            );

            return false;

        }


        dropdown.classList.remove(
            "dropdown-error"
        );


        return true;

    }


    /* =====================================================
       MESSAGE VALIDATION
    ===================================================== */

    function validateMessage() {

        const value =
            messageInput.value.trim();

        removeError(messageInput);


        if (value === "") {

            showError(
                messageInput,
                "Please enter your message."
            );

            return false;

        }


        if (value.length < 10) {

            showError(
                messageInput,
                "Please enter at least 10 characters."
            );

            return false;

        }


        return true;

    }


    /* =====================================================
       PHONE - ONLY NUMBERS
    ===================================================== */

    phoneInput.addEventListener(
        "input",
        function () {

            this.value =
                this.value.replace(/\D/g, "");


            /* Maximum 10 digits */

            if (this.value.length > 10) {

                this.value =
                    this.value.substring(
                        0,
                        10
                    );

            }


            removeError(this);

        }
    );


    /* =====================================================
       NAME - ONLY ALPHABETS
    ===================================================== */

    nameInput.addEventListener(
        "input",
        function () {

            this.value =
                this.value.replace(
                    /[^A-Za-z\s'-]/g,
                    ""
                );


            removeError(this);

        }
    );


    /* =====================================================
       EMAIL INPUT
    ===================================================== */

    emailInput.addEventListener(
        "input",
        function () {

            removeError(this);

        }
    );


    /* =====================================================
       GRADE INPUT
    ===================================================== */

    gradeInput.addEventListener(
        "input",
        function () {

            removeError(this);

        }
    );


    /* =====================================================
       MESSAGE INPUT
    ===================================================== */

    messageInput.addEventListener(
        "input",
        function () {

            removeError(this);

        }
    );


    /* =====================================================
       BLUR VALIDATION
    ===================================================== */

    nameInput.addEventListener(
        "blur",
        validateName
    );


    emailInput.addEventListener(
        "blur",
        validateEmail
    );


    phoneInput.addEventListener(
        "blur",
        validatePhone
    );


    gradeInput.addEventListener(
        "blur",
        validateGrade
    );


    messageInput.addEventListener(
        "blur",
        validateMessage
    );


    /* =====================================================
       FORM SUBMISSION
    ===================================================== */

    enquiryForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            /* Close dropdown */

            if (dropdown) {

                dropdown.classList.remove(
                    "open"
                );

            }


            /* Validate all fields */

            const validName =
                validateName();

            const validEmail =
                validateEmail();

            const validPhone =
                validatePhone();

            const validGrade =
                validateGrade();

            const validEnquiry =
                validateEnquiryType();

            const validMessage =
                validateMessage();


            /* =================================================
               CHECK VALIDATION
            ================================================= */

            if (
                !validName ||
                !validEmail ||
                !validPhone ||
                !validGrade ||
                !validEnquiry ||
                !validMessage
            ) {


                /* Find first error */

                const firstError =
                    enquiryForm.querySelector(
                        ".input-error"
                    );


                /* Scroll to first error */

                if (firstError) {

                    firstError.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                }
                else if (
                    dropdown &&
                    dropdown.classList.contains(
                        "dropdown-error"
                    )
                ) {

                    dropdown.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                }


                return;

            }


            /* =================================================
               ALL VALID
            ================================================= */

            showSuccessMessage();


            /* Disable button */

            submitButton.disabled =
                true;


            submitButton.innerHTML = `
                <i class="fas fa-check"></i>
                Submitted Successfully
            `;


            /* =================================================
               CLEAR FORM
            ================================================= */

            enquiryForm.reset();


            /* Remove remaining errors */

            removeAllErrors();


            /* =================================================
               RESET DROPDOWN
            ================================================= */

            if (dropdownSelected) {

                dropdownSelected.textContent =
                    "Select Enquiry Type";

            }


            if (enquiryTypeInput) {

                enquiryTypeInput.value = "";

            }


            dropdownOptions.forEach(
                function (option) {

                    option.classList.remove(
                        "active"
                    );

                }
            );


            if (dropdown) {

                dropdown.classList.remove(
                    "open"
                );

            }


            if (dropdownToggle) {

                dropdownToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }


            /* =================================================
               REDIRECT TO 404
            ================================================= */

            setTimeout(
                function () {

                    window.location.href =
                        "404.html";

                },
                1800
            );

        }
    );

});

/* =========================================================
   CONTACT FAQ ACCORDION
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const faqItems = document.querySelectorAll(".contact-faq-item");
    const faqQuestions = document.querySelectorAll(".contact-faq-question");

    /* Stop if Contact FAQ is not present */
    if (!faqItems.length || !faqQuestions.length) {
        return;
    }


    /* =====================================================
       FAQ CLICK
    ===================================================== */

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function (event) {

            event.preventDefault();

            const currentItem =
                this.closest(".contact-faq-item");

            if (!currentItem) {
                return;
            }


            /* Check whether current FAQ is already open */

            const isOpen =
                currentItem.classList.contains("active");


            /* =================================================
               CLOSE ALL FAQ ITEMS
            ================================================= */

            faqItems.forEach(function (item) {

                item.classList.remove("active");

                const itemQuestion =
                    item.querySelector(".contact-faq-question");

                if (itemQuestion) {

                    itemQuestion.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            });


            /* =================================================
               OPEN CURRENT FAQ
            ================================================= */

            if (!isOpen) {

                currentItem.classList.add("active");

                this.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        });

    });


    /* =====================================================
       INITIAL ARIA STATE
    ===================================================== */

    faqQuestions.forEach(function (question) {

        question.setAttribute(
            "aria-expanded",
            "false"
        );

    });


    /* =====================================================
       KEYBOARD ACCESSIBILITY
    ===================================================== */

    faqQuestions.forEach(function (question) {

        question.addEventListener("keydown", function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                this.click();

            }

        });

    });

});

/* =========================================================
   CUSTOM SUBJECT DROPDOWN
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const dropdown =
        document.getElementById("contact-subject-dropdown");

    if (!dropdown) {
        return;
    }


    const toggle =
        dropdown.querySelector(".custom-dropdown-toggle");

    const selectedText =
        dropdown.querySelector(".custom-dropdown-selected");

    const options =
        dropdown.querySelectorAll(".custom-dropdown-option");

    const hiddenInput =
        dropdown.querySelector("#contact-subject");


    /* =====================================================
       OPEN / CLOSE DROPDOWN
    ===================================================== */

    toggle.addEventListener("click", function (event) {

        event.stopPropagation();

        const isOpen =
            dropdown.classList.contains("active");


        /* Close dropdown */
        document
            .querySelectorAll(".custom-dropdown.active")
            .forEach(function (item) {

                item.classList.remove("active");

                const itemToggle =
                    item.querySelector(".custom-dropdown-toggle");

                if (itemToggle) {
                    itemToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            });


        /* Open current dropdown */
        if (!isOpen) {

            dropdown.classList.add("active");

            toggle.setAttribute(
                "aria-expanded",
                "true"
            );

        }

    });


    /* =====================================================
       SELECT OPTION
    ===================================================== */

    options.forEach(function (option) {

        option.addEventListener("click", function () {

            const value =
                this.getAttribute("data-value");

            const text =
                this.textContent.trim();


            /* Update selected text */

            selectedText.textContent = text;


            /* Update hidden input */

            hiddenInput.value = value;


            /* Remove selected class */

            options.forEach(function (item) {

                item.classList.remove("selected");

            });


            /* Add selected class */

            this.classList.add("selected");


            /* Close dropdown */

            dropdown.classList.remove("active");

            toggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


    /* =====================================================
       CLOSE WHEN CLICKING OUTSIDE
    ===================================================== */

    document.addEventListener("click", function (event) {

        if (!dropdown.contains(event.target)) {

            dropdown.classList.remove("active");

            toggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

});



document.addEventListener("DOMContentLoaded", function () {

    /* =========================================================
       GET IN TOUCH FORM
       IMPORTANT:
       This form uses UNIQUE IDs so it will not interfere
       with the Submit Enquiry form.
    ========================================================= */

    const getTouchForm =
        document.getElementById("getTouchForm");

    if (!getTouchForm) {
        return;
    }


    /* =========================================================
       ELEMENTS
    ========================================================= */

    const nameInput =
        document.getElementById("get-touch-name");

    const emailInput =
        document.getElementById("get-touch-email");

    const subjectInput =
        document.getElementById("get-touch-subject");

    const messageInput =
        document.getElementById("get-touch-message");

    const dropdown =
        document.getElementById(
            "get-touch-subject-dropdown"
        );

    const submitButton =
        getTouchForm.querySelector(
            ".get-touch-submit"
        );


    /* =========================================================
       DROPDOWN ELEMENTS
    ========================================================= */

    const dropdownToggle =
        dropdown
            ? dropdown.querySelector(
                ".custom-dropdown-toggle"
            )
            : null;

    const dropdownSelected =
        dropdown
            ? dropdown.querySelector(
                ".custom-dropdown-selected"
            )
            : null;

    const dropdownOptions =
        dropdown
            ? dropdown.querySelectorAll(
                ".custom-dropdown-option"
            )
            : [];


    /* =========================================================
       CUSTOM DROPDOWN
    ========================================================= */

    if (dropdown && dropdownToggle) {

        dropdownToggle.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();

                /* Close other custom dropdowns */

                document
                    .querySelectorAll(
                        ".custom-dropdown.active"
                    )
                    .forEach(function (item) {

                        if (item !== dropdown) {

                            item.classList.remove(
                                "active"
                            );

                            const otherToggle =
                                item.querySelector(
                                    ".custom-dropdown-toggle"
                                );

                            if (otherToggle) {

                                otherToggle.setAttribute(
                                    "aria-expanded",
                                    "false"
                                );

                            }

                        }

                    });


                /* Toggle current dropdown */

                const isOpen =
                    dropdown.classList.contains(
                        "active"
                    );

                dropdown.classList.toggle(
                    "active"
                );

                dropdownToggle.setAttribute(
                    "aria-expanded",
                    !isOpen
                );

            }
        );

    }


    /* =========================================================
       SELECT SUBJECT
    ========================================================= */

    dropdownOptions.forEach(function (option) {

        option.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();


                const value =
                    this.getAttribute(
                        "data-value"
                    );

                const text =
                    this.textContent.trim();


                /* Update visible text */

                if (dropdownSelected) {

                    dropdownSelected.textContent =
                        text;

                }


                /* Update hidden input */

                if (subjectInput) {

                    subjectInput.value =
                        value;

                }


                /* Selected class */

                dropdownOptions.forEach(
                    function (item) {

                        item.classList.remove(
                            "selected"
                        );

                    }
                );

                this.classList.add(
                    "selected"
                );


                /* Close dropdown */

                dropdown.classList.remove(
                    "active"
                );

                dropdownToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }
        );

    });


    /* =========================================================
       CLOSE DROPDOWN OUTSIDE
    ========================================================= */

    document.addEventListener(
        "click",
        function (event) {

            if (
                dropdown &&
                !dropdown.contains(event.target)
            ) {

                dropdown.classList.remove(
                    "active"
                );

                if (dropdownToggle) {

                    dropdownToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }

        }
    );


    /* =========================================================
       NAME - ALPHABETS ONLY
    ========================================================= */

    if (nameInput) {

        nameInput.addEventListener(
            "input",
            function () {

                this.value =
                    this.value.replace(
                        /[^A-Za-z\s]/g,
                        ""
                    );

            }
        );

    }


    /* =========================================================
       ERROR MESSAGE
    ========================================================= */

    function showError(input, message) {

        removeError(input);

        input.classList.add(
            "input-error"
        );

        const error =
            document.createElement("small");

        error.className =
            "get-touch-error";

        error.textContent =
            message;

        input.parentElement.appendChild(
            error
        );

    }


    /* =========================================================
       REMOVE ERROR
    ========================================================= */

    function removeError(input) {

        if (!input) {
            return;
        }

        input.classList.remove(
            "input-error"
        );

        const oldError =
            input.parentElement.querySelector(
                ".get-touch-error"
            );

        if (oldError) {

            oldError.remove();

        }

    }


    /* =========================================================
       REMOVE ALL ERRORS
    ========================================================= */

    function clearErrors() {

        getTouchForm
            .querySelectorAll(
                ".get-touch-error"
            )
            .forEach(function (error) {

                error.remove();

            });


        getTouchForm
            .querySelectorAll(
                ".input-error"
            )
            .forEach(function (input) {

                input.classList.remove(
                    "input-error"
                );

            });

    }


    /* =========================================================
       FORM SUBMIT
    ========================================================= */

    getTouchForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();
            event.stopPropagation();


            /* -----------------------------------------
               GET VALUES
            ----------------------------------------- */

            const name =
                nameInput.value.trim();

            const email =
                emailInput.value.trim();

            const subject =
                subjectInput.value.trim();

            const message =
                messageInput.value.trim();


            clearErrors();


            /* =================================================
               NAME
            ================================================= */

            if (name === "") {

                showError(
                    nameInput,
                    "Please enter your name."
                );

                nameInput.focus();

                return;

            }


            const namePattern =
                /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;


            if (!namePattern.test(name)) {

                showError(
                    nameInput,
                    "Name should contain alphabets only."
                );

                nameInput.focus();

                return;

            }


            /* =================================================
               EMAIL
            ================================================= */

            if (email === "") {

                showError(
                    emailInput,
                    "Please enter your email address."
                );

                emailInput.focus();

                return;

            }


            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


            if (!emailPattern.test(email)) {

                showError(
                    emailInput,
                    "Please enter a valid email address."
                );

                emailInput.focus();

                return;

            }


            /* =================================================
               SUBJECT
            ================================================= */

            if (subject === "") {

                alert(
                    "Please select a subject."
                );


                if (dropdown) {

                    dropdown.classList.add(
                        "active"
                    );

                    dropdownToggle.setAttribute(
                        "aria-expanded",
                        "true"
                    );

                    dropdownToggle.focus();

                }

                return;

            }


            /* =================================================
               MESSAGE
            ================================================= */

            if (message === "") {

                showError(
                    messageInput,
                    "Please enter your message."
                );

                messageInput.focus();

                return;

            }


            if (message.length < 5) {

                showError(
                    messageInput,
                    "Please enter at least 5 characters."
                );

                messageInput.focus();

                return;

            }


            /* =================================================
               SUCCESS
            ================================================= */

            const success =
                document.createElement("div");

            success.className =
                "get-touch-success";

            success.innerHTML =
                '<i class="fa-solid fa-circle-check"></i>' +
                '<span>Message sent successfully!</span>';


            getTouchForm.insertBefore(
                success,
                submitButton
            );


            /* =================================================
               DISABLE BUTTON
            ================================================= */

            submitButton.disabled =
                true;

            submitButton.innerHTML =
                '<i class="fa-solid fa-check"></i> Message Sent';


            /* =================================================
               CLEAR FORM
            ================================================= */

            nameInput.value = "";
            emailInput.value = "";
            messageInput.value = "";

            subjectInput.value = "";


            /* Reset dropdown */

            if (dropdownSelected) {

                dropdownSelected.textContent =
                    "Select Subject";

            }


            dropdownOptions.forEach(
                function (option) {

                    option.classList.remove(
                        "selected"
                    );

                }
            );


            dropdown.classList.remove(
                "active"
            );

            dropdownToggle.setAttribute(
                "aria-expanded",
                "false"
            );


            /* =================================================
               REDIRECT ONLY GET IN TOUCH FORM
            ================================================= */

            setTimeout(
                function () {

                    window.location.href =
                        "404.html";

                },
                1800
            );

        }
    );

});



document.addEventListener("DOMContentLoaded", function () {

    const stayForm = document.querySelector(".stay-connected-form");
    const emailInput = stayForm.querySelector('input[type="email"]');
    const subscribeButton = stayForm.querySelector("button");

    if (!stayForm || !emailInput || !subscribeButton) return;


    /* =====================================================
       MESSAGE ELEMENT
    ===================================================== */

    const message = document.createElement("div");

    message.className = "stay-connected-message";

    message.style.marginTop = "10px";
    message.style.fontSize = "14px";
    message.style.fontWeight = "500";
    message.style.transition = "all 0.3s ease";

    stayForm.appendChild(message);


    /* =====================================================
       EMAIL VALIDATION
    ===================================================== */

    function isValidEmail(email) {

        const emailPattern =
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        return emailPattern.test(email);

    }


    /* =====================================================
       SUBSCRIBE BUTTON
    ===================================================== */

    subscribeButton.addEventListener("click", function (e) {

        e.preventDefault();

        const email = emailInput.value.trim();


        /* ================================================
           EMPTY EMAIL
        ================================================ */

        if (email === "") {

            message.textContent = "Please enter your email address.";
            message.style.color = "#dc2626";

            emailInput.focus();

            return;
        }


        /* ================================================
           INVALID EMAIL
        ================================================ */

        if (!isValidEmail(email)) {

            message.textContent =
                "Please enter a valid email address.";

            message.style.color = "#dc2626";

            emailInput.focus();

            return;
        }


        /* ================================================
           SUCCESS
        ================================================ */

        message.textContent =
            "Thank you! You have successfully subscribed.";

        message.style.color = "#16a34a";


        /* ================================================
           CLEAR FORM
        ================================================ */

        emailInput.value = "";


        /* ================================================
           DISABLE BUTTON TEMPORARILY
        ================================================ */

        subscribeButton.disabled = true;
        subscribeButton.style.opacity = "0.7";
        subscribeButton.style.cursor = "not-allowed";


        /* ================================================
           REDIRECT TO 404 PAGE
        ================================================ */

        setTimeout(function () {

            window.location.href = "404.html";

        }, 1800);

    });


    /* =====================================================
       CLEAR ERROR WHEN USER STARTS TYPING
    ===================================================== */

    emailInput.addEventListener("input", function () {

        message.textContent = "";

    });

});
