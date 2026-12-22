
import { useState } from "react";

function CustomerAuth({ onCustomerLogin, onBack }) {
    const [isRegistering, setIsRegistering] = useState(false);
    const [message, setMessage] = useState("");

    const [loginForm, setLoginForm] = useState({
        mobile: "",
        password: ""
    });

    const [registerForm, setRegisterForm] = useState({
        name: "",
        mobile: "",
        email: "",
        city: "",
        occupation: "",
        income: "",
        password: "",
        confirmPassword: ""
    });

    function handleLoginChange(e) {
        setLoginForm({
            ...loginForm,
            [e.target.name]: e.target.value
        });
    }

    function handleRegisterChange(e) {
        setRegisterForm({
            ...registerForm,
            [e.target.name]: e.target.value
        });
    }

    function handleLogin(e) {
        e.preventDefault();

        const customers = JSON.parse(
            localStorage.getItem("finsarthiCustomers") || "[]"
        );

        const customer = customers.find(
            c =>
                c.mobile === loginForm.mobile &&
                c.password === loginForm.password
        );

        if (customer) {
            onCustomerLogin(customer);
        } else {
            setMessage("Invalid mobile number or password.");
        }
    }

    function handleRegister(e) {
        e.preventDefault();

        const customers = JSON.parse(
            localStorage.getItem("finsarthiCustomers") || "[]"
        );

        if (!/^[0-9]{10}$/.test(registerForm.mobile)) {
            setMessage("Enter a valid 10-digit mobile number.");
            return;
        }

        if (Number(registerForm.income) <= 0) {
            setMessage("Enter a valid monthly income.");
            return;
        }

        if (registerForm.password.length < 6) {
            setMessage("Password must contain at least 6 characters.");
            return;
        }

        if (registerForm.password !== registerForm.confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        if (customers.some(c => c.mobile === registerForm.mobile)) {
            setMessage("This mobile number is already registered.");
            return;
        }

        const nextId =
            Math.max(
                0,
                ...customers.map(
                    c => Number(c.id.replace("CUS", "")) || 0
                )
            ) + 1;

        const newCustomer = {
            id: `CUS${String(nextId).padStart(3, "0")}`,
            name: registerForm.name,
            mobile: registerForm.mobile,
            email: registerForm.email,
            city: registerForm.city,
            occupation: registerForm.occupation,
            income: registerForm.income,
            password: registerForm.password,
            accountType: "customer",
            registrationDate: new Date().toLocaleDateString("en-IN")
        };

        const updatedCustomers = [...customers, newCustomer];

        localStorage.setItem(
            "finsarthiCustomers",
            JSON.stringify(updatedCustomers)
        );

        setMessage("Registration successful! Please login.");

        setRegisterForm({
            name: "",
            mobile: "",
            email: "",
            city: "",
            occupation: "",
            income: "",
            password: "",
            confirmPassword: ""
        });

        setLoginForm({
            mobile: newCustomer.mobile,
            password: ""
        });

        setIsRegistering(false);
    }

    return (
        <div className="customer-auth">

            <h2>
                {isRegistering
                    ? "Create Customer Account"
                    : "Customer Login"}
            </h2>

            <p>
                {isRegistering
                    ? "Register to access FinSarthi services"
                    : "Login to access your customer account"}
            </p>

            {isRegistering ? (

                <form onSubmit={handleRegister}>

                    <label>Full Name</label>
                    <input
                        name="name"
                        value={registerForm.name}
                        onChange={handleRegisterChange}
                        placeholder="Enter your full name"
                        required
                    />

                    <label>Mobile Number</label>
                    <input
                        name="mobile"
                        value={registerForm.mobile}
                        onChange={handleRegisterChange}
                        placeholder="10-digit mobile number"
                        maxLength="10"
                        required
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={registerForm.email}
                        onChange={handleRegisterChange}
                        placeholder="Enter your email"
                    />

                    <label>City</label>
                    <input
                        name="city"
                        value={registerForm.city}
                        onChange={handleRegisterChange}
                        placeholder="Enter your city"
                        required
                    />

                    <label>Occupation</label>
                    <input
                        name="occupation"
                        value={registerForm.occupation}
                        onChange={handleRegisterChange}
                        placeholder="Enter your occupation"
                        required
                    />

                    <label>Monthly Income (₹)</label>
                    <input
                        type="number"
                        name="income"
                        value={registerForm.income}
                        onChange={handleRegisterChange}
                        placeholder="Enter monthly income"
                        min="1"
                        required
                    />

                    <label>Create Password</label>
                    <input
                        type="password"
                        name="password"
                        value={registerForm.password}
                        onChange={handleRegisterChange}
                        placeholder="Minimum 6 characters"
                        required
                    />

                    <label>Confirm Password</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        value={registerForm.confirmPassword}
                        onChange={handleRegisterChange}
                        placeholder="Re-enter password"
                        required
                    />

                    <button type="submit">
                        Create Account
                    </button>

                </form>

            ) : (

                <form onSubmit={handleLogin}>

                    <label>Mobile Number</label>
                    <input
                        type="text"
                        name="mobile"
                        value={loginForm.mobile}
                        onChange={handleLoginChange}
                        placeholder="Enter registered mobile number"
                        maxLength="10"
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={loginForm.password}
                        onChange={handleLoginChange}
                        placeholder="Enter your password"
                        required
                    />

                    <button type="submit">
                        Customer Login
                    </button>

                </form>

            )}

            {message && (
                <p className="login-message">{message}</p>
            )}

            <div className="customer-auth-links">

                {isRegistering ? (
                    <p>
                        Already have an account?{" "}
                        <button
                            type="button"
                            onClick={() => {
                                setIsRegistering(false);
                                setMessage("");
                            }}
                        >
                            Login
                        </button>
                    </p>
                ) : (
                    <p>
                        New customer?{" "}
                        <button
                            type="button"
                            onClick={() => {
                                setIsRegistering(true);
                                setMessage("");
                            }}
                        >
                            Register Here
                        </button>
                    </p>
                )}

                <button
                    type="button"
                    className="back-button"
                    onClick={onBack}
                >
                    ← Back to Main Login
                </button>

            </div>

        </div>
    );
}

export default CustomerAuth;
