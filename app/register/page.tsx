
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";

export default function Register() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        password: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setMessage("");

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        try {
            setLoading(true);

            const res = await fetch("/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    address: formData.address,
                    password: formData.password
                })
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Registration failed");
                return;
            }

            setMessage("Registration successful! Redirecting to login...");

            setTimeout(() => {
                router.push("/login");
            }, 1500);

        } catch (err) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />

            <section className="auth-section py-5">
                <div className="container">
                    <div className="row justify-content-center align-items-center">

                        <div className="col-md-7 col-lg-5">

                            <div className="auth-card">

                                <div className="text-center mb-4">
                                    <div className="auth-icon">👤</div>
                                    <h2 className="fw-bold">Create Account</h2>
                                    <p className="text-secondary">
                                        Register to get started
                                    </p>
                                </div>

                                {error && (
                                    <div className="alert alert-danger">
                                        {error}
                                    </div>
                                )}

                                {message && (
                                    <div className="alert alert-success">
                                        {message}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit}>

                                    <div className="mb-3">
                                        <label className="form-label">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control"
                                            placeholder="Enter your name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            placeholder="Enter your email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Address</label>
                                        <input
                                            type="text"
                                            name="address"
                                            className="form-control"
                                            placeholder="Enter your address"
                                            value={formData.address}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Password</label>

                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            className="form-control"
                                            placeholder="Enter password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                            minLength={6}
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Confirm Password</label>

                                        <input
                                            type={showPassword ? "text" : "password"}
                                            name="confirmPassword"
                                            className="form-control"
                                            placeholder="Confirm password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-check mb-3">
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            id="showPassword"
                                            checked={showPassword}
                                            onChange={(e) =>
                                                setShowPassword(e.target.checked)
                                            }
                                        />

                                        <label className="form-check-label" htmlFor="showPassword">
                                            Show password
                                        </label>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100 py-2"
                                        disabled={loading}
                                    >
                                        {loading ? "Creating Account..." : "Register"}
                                    </button>

                                </form>

                                <p className="text-center mt-4 mb-0">
                                    Already have an account?{" "}
                                    <Link href="/login" className="text-primary fw-bold">
                                        Login
                                    </Link>
                                </p>

                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
