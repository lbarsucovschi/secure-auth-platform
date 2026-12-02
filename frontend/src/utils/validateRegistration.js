export function validateRegistration(form) {
    const errors = {};
    const email = form.email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        errors.email = "Email is required";
    } else if (!emailPattern.test(email)) {
        errors.email = "Invalid email format";
    }

    if (form.password.length < 8) {
        errors.password = "Password must contain at least 8 characters";
    }

    if (form.confirmPassword !== form.password) {
        errors.confirmPassword = "Passwords don't match";
    }

    return errors;
}
