
// =========================================
// MOTORUSH - COMPLETE FORM VALIDATION
// Client Registration, Client Login & Admin Login
// =========================================


// =========================================
// COMMON VALIDATION FUNCTIONS
// =========================================

function showError(id, message) {

    const errorElement = document.getElementById(id);

    if (errorElement) {
        errorElement.textContent = message;
    }

}


function clearFormErrors(form) {

    form.querySelectorAll(
        ".rider-field-error, .form-error, .error-message, [data-error]"
    ).forEach(function (element) {

        element.textContent = "";

    });

}


function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}


function isValidPhone(phone) {

    return /^[0-9]{10}$/.test(phone);

}


function getRegisteredUsers() {

    try {

        return JSON.parse(
            localStorage.getItem("motorushUsers") || "[]"
        );

    } catch (error) {

        return [];

    }

}


function saveRegisteredUsers(users) {

    localStorage.setItem(
        "motorushUsers",
        JSON.stringify(users)
    );

}


// =========================================
// 1. CLIENT REGISTRATION VALIDATION
// =========================================

const clientRegisterForm = document.getElementById("clientRegisterForm");

if (clientRegisterForm) {

    clientRegisterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        clearFormErrors(clientRegisterForm);

        let valid = true;

        const fullName = document.getElementById("fullName");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirmPassword");
        const terms = document.getElementById("terms");


        // NAME VALIDATION

        if (!fullName || !fullName.value.trim()) {

            showError("fullNameError", "Full name is required.");
            valid = false;

        } else if (!/^[A-Za-z\s.'-]{3,60}$/.test(fullName.value.trim())) {

            showError(
                "fullNameError",
                "Enter a valid name (3–60 characters)."
            );

            valid = false;

        }


        // EMAIL VALIDATION

        if (!email || !email.value.trim()) {

            showError("emailError", "Email address is required.");
            valid = false;

        } else if (!isValidEmail(email.value.trim())) {

            showError("emailError", "Enter a valid email address.");
            valid = false;

        }


        // PHONE VALIDATION

        if (!phone || !phone.value.trim()) {

            showError("phoneError", "Phone number is required.");
            valid = false;

        } else if (!isValidPhone(phone.value.trim())) {

            showError(
                "phoneError",
                "Enter a valid 10-digit phone number."
            );

            valid = false;

        }


        // PASSWORD VALIDATION

        if (!password || !password.value) {

            showError("passwordError", "Password is required.");
            valid = false;

        } else if (password.value.length < 8) {

            showError(
                "passwordError",
                "Password must contain at least 8 characters."
            );

            valid = false;

        } else if (
            !/[A-Z]/.test(password.value) ||
            !/[a-z]/.test(password.value) ||
            !/[0-9]/.test(password.value)
        ) {

            showError(
                "passwordError",
                "Use uppercase, lowercase and at least one number."
            );

            valid = false;

        }


        // CONFIRM PASSWORD VALIDATION

        if (!confirmPassword || !confirmPassword.value) {

            showError(
                "confirmPasswordError",
                "Please confirm your password."
            );

            valid = false;

        } else if (password && password.value !== confirmPassword.value) {

            showError(
                "confirmPasswordError",
                "Passwords do not match."
            );

            valid = false;

        }


        // TERMS VALIDATION

        if (!terms || !terms.checked) {

            showError(
                "termsError",
                "Please accept the terms and conditions."
            );

            valid = false;

        }


        // STOP IF VALIDATION FAILS

        if (!valid) {
            return;
        }


        // GET EXISTING USERS

        const users = getRegisteredUsers();

        const normalizedEmail = email.value.trim().toLowerCase();


        // CHECK DUPLICATE EMAIL

        const emailExists = users.some(function (user) {

            return user.email.toLowerCase() === normalizedEmail;

        });


        if (emailExists) {

            showError(
                "emailError",
                "This email is already registered."
            );

            return;

        }


        // CREATE NEW USER

        const newUser = {

            id: Date.now(),

            name: fullName.value.trim(),

            email: normalizedEmail,

            phone: phone.value.trim(),

            password: password.value,

            joined: new Date().toISOString().split("T")[0],

            status: "Active",

            role: "client"

        };


        // SAVE USER DETAILS

        users.push(newUser);

        saveRegisteredUsers(users);


        // SUCCESS MESSAGE

        alert(
            "Registration successful! Your account has been created."
        );


        // REDIRECT TO LOGIN PAGE

        window.location.href = "client-login.html";

    });

}


// =========================================
// 2. CLIENT LOGIN VALIDATION
// =========================================

const clientLoginForm = document.getElementById("clientLoginForm");

if (clientLoginForm) {

    const loginEmail = document.getElementById("loginEmail");

    const rememberMe = document.getElementById("rememberMe");


    // RESTORE REMEMBERED EMAIL

    const rememberedEmail = localStorage.getItem(
        "motorushRememberedEmail"
    );

    if (rememberedEmail && loginEmail) {

        loginEmail.value = rememberedEmail;

        if (rememberMe) {
            rememberMe.checked = true;
        }

    }


    clientLoginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        clearFormErrors(clientLoginForm);

        let valid = true;

        const email = document.getElementById("loginEmail");

        const password = document.getElementById("loginPassword");


        // EMAIL VALIDATION

        if (!email || !email.value.trim()) {

            showError(
                "loginEmailError",
                "Email address is required."
            );

            valid = false;

        } else if (!isValidEmail(email.value.trim())) {

            showError(
                "loginEmailError",
                "Enter a valid email address."
            );

            valid = false;

        }


        // PASSWORD VALIDATION

        if (!password || !password.value) {

            showError(
                "loginPasswordError",
                "Password is required."
            );

            valid = false;

        } else if (password.value.length < 8) {

            showError(
                "loginPasswordError",
                "Password must contain at least 8 characters."
            );

            valid = false;

        }


        if (!valid) {
            return;
        }


        // GET REGISTERED USERS

        const users = getRegisteredUsers();

        const normalizedEmail = email.value.trim().toLowerCase();


        // CHECK LOGIN DETAILS

        const loggedInUser = users.find(function (user) {

            return (
                user.email.toLowerCase() === normalizedEmail &&
                user.password === password.value &&
                user.role === "client" &&
                user.status === "Active"
            );

        });


        if (loggedInUser) {

            // SAVE CLIENT SESSION

            sessionStorage.setItem(
                "motorushClient",
                JSON.stringify({
                    id: loggedInUser.id,
                    name: loggedInUser.name,
                    email: loggedInUser.email,
                    role: "client"
                })
            );


            // REMEMBER EMAIL

            if (rememberMe && rememberMe.checked) {

                localStorage.setItem(
                    "motorushRememberedEmail",
                    normalizedEmail
                );

            } else {

                localStorage.removeItem("motorushRememberedEmail");

            }


            alert("Login successful! Welcome to MotoRush.");


            // REDIRECT TO CLIENT DASHBOARD

            window.location.href = "client-dashboard.html";

        } else {

            showError(
                "loginPasswordError",
                "Invalid email or password. Please try again."
            );

        }

    });

}


// =========================================
// 3. ADMIN LOGIN VALIDATION
// =========================================

const adminLoginForm = document.getElementById("adminLoginForm");

if (adminLoginForm) {

    adminLoginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        clearFormErrors(adminLoginForm);

        let valid = true;

        const email = document.getElementById("adminEmail");

        const password = document.getElementById("adminPassword");


        // DEMO ADMIN ACCOUNT

        const adminEmail = "admin@motorush.com";

        const adminPassword = "Admin@123";


        // ADMIN EMAIL VALIDATION

        if (!email || !email.value.trim()) {

            showError(
                "adminEmailError",
                "Admin email is required."
            );

            valid = false;

        } else if (!isValidEmail(email.value.trim())) {

            showError(
                "adminEmailError",
                "Enter a valid admin email address."
            );

            valid = false;

        }


        // ADMIN PASSWORD VALIDATION

        if (!password || !password.value) {

            showError(
                "adminPasswordError",
                "Admin password is required."
            );

            valid = false;

        } else if (password.value.length < 8) {

            showError(
                "adminPasswordError",
                "Password must contain at least 8 characters."
            );

            valid = false;

        }


        if (!valid) {
            return;
        }


        // CHECK ADMIN CREDENTIALS

        if (
            email.value.trim().toLowerCase() === adminEmail &&
            password.value === adminPassword
        ) {

            // SAVE ADMIN SESSION

            sessionStorage.setItem(
                "motorushAdmin",
                JSON.stringify({
                    email: adminEmail,
                    role: "admin"
                })
            );


            alert("Admin login successful! Welcome to MotoRush Admin.");


            // REDIRECT TO ADMIN DASHBOARD

            window.location.href = "admin-dashboard.html";

        } else {

            showError(
                "adminPasswordError",
                "Invalid admin email or password."
            );

        }

    });

}


// =========================================
// 4. CLIENT LOGOUT
// =========================================

function clientLogout() {

    sessionStorage.removeItem("motorushClient");

    window.location.href = "client-login.html";

}


// =========================================
// 5. ADMIN LOGOUT
// =========================================

function adminLogout() {

    sessionStorage.removeItem("motorushAdmin");

    window.location.href = "admin-login.html";

}
