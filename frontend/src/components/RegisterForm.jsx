import {useState} from "react";
import {validateRegistration} from "../utils/validateRegistration.js";

function RegisterForm() {
    const [form, setForm] = useState({
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [result, setResult] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const errors = result?.errors ?? {};

    function handleChange(event) {
        const { name, value } = event.target;
        setForm(previous => ({ ...previous, [name]: value }));
        setResult(null);
    }

    function handleSubmit(event) {
        event.preventDefault();

        const validationErrors = validateRegistration(form);

        if (Object.keys(validationErrors).length > 0) {
            setResult({ type: "error", errors: validationErrors });
            return;
        }

        setResult({
            type: "success",
            message: "Form is valid (demo only)."
        });
    }

    return (
        <form className="registration-form" onSubmit={handleSubmit} noValidate>
            <h2>Create Account</h2>

            <div>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "register-email-error" : undefined}
                    required
                />
                <div role="alert">
                    {errors.email && (
                        <p id="register-email-error" className="register-form-error">{errors.email}</p>
                    )}
                </div>
            </div>

            <div>
                <label htmlFor="password">Password</label>
                <div className="registration-password">
                    <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={form.password}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={errors.password ? "register-password-error" : "register-password-hint"}
                        required
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>
                {!errors.password && <p id="register-password-hint">Use at least 8 characters.</p>}
                <div role="alert">
                    {errors.password && (
                        <p id="register-password-error" className="register-form-error">{errors.password}</p>
                    )}
                </div>
            </div>

            <div>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={errors.confirmPassword ? "register-form-error" : undefined}
                    required
                />
                <div role="alert">
                    {errors.confirmPassword && (
                        <p id="register-form-error" className="register-form-error">{errors.confirmPassword}</p>
                    )}
                </div>
            </div>

            <button type="submit">
                Create account
            </button>
            <div role="status">
                {result?.type === "success" && (
                    <p className="register-form-success">{result.message}</p>
                )}
            </div>
        </form>
    );
}

export default RegisterForm;
