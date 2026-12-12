
import { auth } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";


// ==========================================
// 1. AUTHENTICATION ELEMENTS
// ==========================================

const authScreen = document.getElementById("auth-screen");
const authForm = document.getElementById("auth-form");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const authTitle = document.getElementById("auth-title");
const authSubtitle = document.getElementById("auth-subtitle");
const authSubmit = document.getElementById("auth-submit");
const authError = document.getElementById("auth-error");
const authSuccess = document.getElementById("auth-success");

const passwordGroup = document.getElementById("auth-password-group");
const togglePassword = document.getElementById("toggle-password");
const forgotPassword = document.getElementById("forgot-password");

const authSwitchText = document.getElementById("auth-switch-text");
const authSwitchButton = document.getElementById("auth-switch-button");

const accountPanel = document.getElementById("account-panel");
const accountEmail = document.getElementById("account-email");
const logoutButton = document.getElementById("logout-button");

let authMode = "login";


// ==========================================
// 2. AUTHENTICATION MESSAGES
// ==========================================

function clearMessages() {

    authError.hidden = true;
    authSuccess.hidden = true;

}

function displayError(message) {

    clearMessages();

    authError.textContent = message;
    authError.hidden = false;

}

function displaySuccess(message) {

    clearMessages();

    authSuccess.textContent = message;
    authSuccess.hidden = false;

}


// ==========================================
// 3. SWITCH AUTHENTICATION MODES
// ==========================================

function setAuthMode(mode) {

    authMode = mode;

    clearMessages();

    authPassword.value = "";
    authPassword.type = "password";
    togglePassword.textContent = "Show";

    passwordGroup.hidden = mode === "reset";
    authPassword.required = mode !== "reset";
    forgotPassword.hidden = mode !== "login";


    if (mode === "login") {

        authTitle.textContent = "Welcome back!";

        authSubtitle.textContent =
            "Continue your learning journey.";

        authSubmit.textContent = "Sign In";

        authSwitchText.textContent = "New to Recall?";

        authSwitchButton.textContent = "Create an account";

        authPassword.autocomplete = "current-password";

    } else if (mode === "register") {

        authTitle.textContent = "Create your account";

        authSubtitle.textContent =
            "Start your learning journey today.";

        authSubmit.textContent = "Create Account";

        authSwitchText.textContent =
            "Already have an account?";

        authSwitchButton.textContent = "Sign In";

        authPassword.autocomplete = "new-password";

    } else {

        authTitle.textContent = "Reset your password";

        authSubtitle.textContent =
            "Enter your email to receive a password reset link.";

        authSubmit.textContent = "Send Reset Link";

        authSwitchText.textContent =
            "Remember your password?";

        authSwitchButton.textContent = "Back to Sign In";

    }

}


authSwitchButton.addEventListener("click", () => {

    setAuthMode(
        authMode === "login" ? "register" : "login"
    );

});


forgotPassword.addEventListener("click", () => {

    setAuthMode("reset");

});


// ==========================================
// 4. SHOW AND HIDE PASSWORD
// ==========================================

togglePassword.addEventListener("click", () => {

    const visible = authPassword.type === "password";

    authPassword.type = visible ? "text" : "password";

    togglePassword.textContent =
        visible ? "Hide" : "Show";

});


// ==========================================
// 5. FIREBASE ERROR MESSAGES
// ==========================================

function getAuthErrorMessage(error) {

    const messages = {

        "auth/invalid-email":
            "Please enter a valid email address.",

        "auth/invalid-credential":
            "Incorrect email or password.",

        "auth/user-not-found":
            "Incorrect email or password.",

        "auth/wrong-password":
            "Incorrect email or password.",

        "auth/email-already-in-use":
            "An account already exists with this email.",

        "auth/weak-password":
            "Please choose a stronger password.",

        "auth/too-many-requests":
            "Too many attempts. Please try again later.",

        "auth/network-request-failed":
            "Network error. Check your internet connection.",

        "auth/operation-not-allowed":
            "Email authentication is not enabled."

    };

    return messages[error.code] ||
        "Something went wrong. Please try again.";

}


// ==========================================
// 6. LOGIN, REGISTER AND PASSWORD RESET
// ==========================================

authForm.addEventListener("submit", async event => {

    event.preventDefault();

    clearMessages();

    const email = authEmail.value.trim();

    const password = authPassword.value;

    const mode = authMode;

    const originalText = authSubmit.textContent;

    authSubmit.disabled = true;
    authSwitchButton.disabled = true;
    forgotPassword.disabled = true;

    authSubmit.textContent = "Please wait...";


    try {

        if (mode === "register") {

            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

        } else if (mode === "login") {

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

        } else {

            await sendPasswordResetEmail(auth, email);

            displaySuccess(
                "If an account exists, a password reset link will be sent to your email."
            );

        }

    } catch (error) {

        console.error("Authentication error:", error.code);

        if (
            mode === "reset" &&
            error.code === "auth/user-not-found"
        ) {

            displaySuccess(
                "If an account exists, a password reset link will be sent to your email."
            );

        } else {

            displayError(getAuthErrorMessage(error));

        }

    } finally {

        authSubmit.disabled = false;
        authSwitchButton.disabled = false;
        forgotPassword.disabled = false;

        authSubmit.textContent = originalText;

    }

});


// ==========================================
// 7. LOGOUT
// ==========================================

logoutButton.addEventListener("click", async () => {

    try {

        await signOut(auth);

    } catch (error) {

        console.error("Logout error:", error.code);

        alert("Unable to sign out. Please try again.");

    }

});


// ==========================================
// 8. AUTHENTICATION STATE
// ==========================================

function setApplicationLocked(locked) {

    document.querySelectorAll(

        ".sidebar, .main-content, .mobile-header"

    ).forEach(element => {

        element.inert = locked;

    });

}


setApplicationLocked(true);



onAuthStateChanged(auth, user => {

    setApplicationLocked(true);

    authScreen.hidden = false;

    if (user) {

        try {

            window.loadAccountData(user.uid);

            accountPanel.hidden = false;

            accountEmail.textContent = user.email || "";

            authPassword.value = "";

            authScreen.hidden = true;

            setApplicationLocked(false);

        } catch (error) {

            console.error("Account loading error:", error);

            displayError(
                "Unable to load your learning data. Please refresh."
            );

        }

    } else {

        window.clearAccountData();

        accountPanel.hidden = true;

        accountEmail.textContent = "";

        authForm.reset();

        setAuthMode("login");

    }

});


// ==========================================
// 9. AUTHENTICATION THEME TOGGLE
// ==========================================

document.getElementById("auth-theme-toggle")

    .addEventListener("click", () => {

        document.getElementById("theme-toggle").click();

        document.getElementById("auth-logo").src =
            document.getElementById("brand-logo").src;

    });


document.getElementById("auth-logo").src =
    document.getElementById("brand-logo").src;


console.log("Recall authentication initialized!");
