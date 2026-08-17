
document.addEventListener("DOMContentLoaded", function () {

    /* =========================================================
       GET IN TOUCH FORM
    ========================================================= */

    const form = document.querySelector(".get-touch-form");

    if (!form) {
        console.log("Get in Touch form not found");
        return;
    }


    /* =========================================================
       FORM ELEMENTS
    ========================================================= */

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");

    const dropdown = document.getElementById(
        "contact-subject-dropdown"
    );


    /* =========================================================
       CUSTOM DROPDOWN
    ========================================================= */

    if (dropdown) {

        const toggle = dropdown.querySelector(
            ".custom-dropdown-toggle"
        );

        const selectedText = dropdown.querySelector(
            ".custom-dropdown-selected"
        );

        const options = dropdown.querySelectorAll(
            ".custom-dropdown-option"
        );


        /* -----------------------------------------
           OPEN DROPDOWN
        ----------------------------------------- */

        if (toggle) {

            toggle.addEventListener("click", function (e) {

                e.preventDefault();
                e.stopPropagation();

                dropdown.classList.toggle("active");

                toggle.setAttribute(
                    "aria-expanded",
                    dropdown.classList.contains("active")
                );

            });

        }


        /* -----------------------------------------
           SELECT OPTION
        ----------------------------------------- */

        options.forEach(function (option) {

            option.addEventListener("click", function (e) {

                e.preventDefault();
                e.stopPropagation();

                const value =
                    option.getAttribute("data-value");

                const text =
                    option.textContent.trim();


                /* Update visible text */

                if (selectedText) {
                    selectedText.textContent = text;
                }


                /* Update hidden input */

                if (subjectInput) {
                    subjectInput.value = value;
                }


                /* Selected class */

                options.forEach(function (item) {
                    item.classList.remove("selected");
                });

                option.classList.add("selected");


                /* Close */

                dropdown.classList.remove("active");

                if (toggle) {
                    toggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            });

        });

    }


    /* =========================================================
       CLOSE DROPDOWN WHEN CLICKING OUTSIDE
    ========================================================= */

    document.addEventListener("click", function (e) {

        if (
            dropdown &&
            !dropdown.contains(e.target)
        ) {

            dropdown.classList.remove("active");

            const toggle = dropdown.querySelector(
                ".custom-dropdown-toggle"
            );

            if (toggle) {
                toggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }

        }

    });


    /* =========================================================
       NAME - ALPHABETS ONLY
    ========================================================= */

    if (nameInput) {

        nameInput.addEventListener("input", function () {

            this.value = this.value.replace(
                /[^A-Za-z ]/g,
                ""
            );

        });

    }


    /* =========================================================
       FORM SUBMIT
    ========================================================= */

    form.addEventListener("submit", function (e) {

        e.preventDefault();


        /* -----------------------------------------
           VALUES
        ----------------------------------------- */

        const name =
            nameInput.value.trim();

        const email =
            emailInput.value.trim();

        const subject =
            subjectInput.value.trim();

        const message =
            messageInput.value.trim();


        /* =====================================================
           NAME VALIDATION
        ===================================================== */

        if (name === "") {

            alert("Please enter your name.");

            nameInput.focus();

            return;
        }


        const nameRegex =
            /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;


        if (!nameRegex.test(name)) {

            alert(
                "Name should contain alphabets only."
            );

            nameInput.focus();

            return;
        }


        /* =====================================================
           EMAIL VALIDATION
        ===================================================== */

        if (email === "") {

            alert(
                "Please enter your email address."
            );

            emailInput.focus();

            return;
        }


        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;


        if (!emailRegex.test(email)) {

            alert(
                "Please enter a valid email address."
            );

            emailInput.focus();

            return;
        }


        /* =====================================================
           SUBJECT VALIDATION
        ===================================================== */

        if (subject === "") {

            alert(
                "Please select a subject."
            );


            if (dropdown) {

                dropdown.classList.add("active");

                const toggle =
                    dropdown.querySelector(
                        ".custom-dropdown-toggle"
                    );

                if (toggle) {

                    toggle.setAttribute(
                        "aria-expanded",
                        "true"
                    );

                    toggle.focus();

                }

            }

            return;
        }


        /* =====================================================
           MESSAGE VALIDATION
        ===================================================== */

        if (message === "") {

            alert(
                "Please enter your message."
            );

            messageInput.focus();

            return;
        }


        /* =====================================================
           MESSAGE LENGTH
        ===================================================== */

        if (message.length < 5) {

            alert(
                "Please enter at least 5 characters."
            );

            messageInput.focus();

            return;
        }


        /* =====================================================
           SUCCESS MESSAGE
        ===================================================== */

        alert(
            "Your message has been sent successfully!"
        );


        /* =====================================================
           CLEAR FORM
        ===================================================== */

        form.reset();


        /* Clear hidden subject */

        if (subjectInput) {
            subjectInput.value = "";
        }


        /* =====================================================
           RESET CUSTOM DROPDOWN
        ===================================================== */

        if (dropdown) {

            const selectedText =
                dropdown.querySelector(
                    ".custom-dropdown-selected"
                );

            const options =
                dropdown.querySelectorAll(
                    ".custom-dropdown-option"
                );

            const toggle =
                dropdown.querySelector(
                    ".custom-dropdown-toggle"
                );


            if (selectedText) {

                selectedText.textContent =
                    "Select Subject";

            }


            options.forEach(function (option) {

                option.classList.remove(
                    "selected"
                );

            });


            dropdown.classList.remove(
                "active"
            );


            if (toggle) {

                toggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }


        /* =====================================================
           REDIRECT
        ===================================================== */

        setTimeout(function () {

            window.location.href = "404.html";

        }, 500);

    });


});
