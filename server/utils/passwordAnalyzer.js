function analyzePassword(password) {

    let score = 0;
    let feedback = [];

    // Length Check
    if (password.length >= 8) {
        score++;
    } else {
        feedback.push("Use at least 8 characters.");
    }

    // Uppercase Check
    if (/[A-Z]/.test(password)) {
        score++;
    } else {
        feedback.push("Add uppercase letters.");
    }

    // Lowercase Check
    if (/[a-z]/.test(password)) {
        score++;
    } else {
        feedback.push("Add lowercase letters.");
    }

    // Number Check
    if (/[0-9]/.test(password)) {
        score++;
    } else {
        feedback.push("Include numbers.");
    }

    // Special Character Check
    if (/[!@#$%^&*]/.test(password)) {
        score++;
    } else {
        feedback.push("Use special characters.");
    }

    let strength = "Weak";

    if (score >= 5) {
        strength = "Strong";
    } else if (score >= 3) {
        strength = "Medium";
    }

    return {
        strength,
        score,
        feedback
    };
}

module.exports = analyzePassword;