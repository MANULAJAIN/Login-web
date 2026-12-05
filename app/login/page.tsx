
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password
          
        }),
      });

      const data = await res.json() 

      sessionStorage.setItem("user", JSON.stringify(data));  


      


      if (!res.ok) {
        setError(data.message || "Invalid email or password");
        return;
      }

      router.push("/dashboard");
      router.refresh();

    } catch (error) {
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
                  <div className="auth-icon">🔐</div>

                  <h2 className="fw-bold">Welcome Back!</h2>

                  <p className="text-secondary">
                    Login to access your account
                  </p>
                </div>

                {error && (
                  <div className="alert alert-danger">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>

                  <div className="mb-3">
                    <label className="form-label">
                      Email Address
                    </label>

                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Password
                    </label>

                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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

                    <label
                      className="form-check-label"
                      htmlFor="showPassword"
                    >
                      Show password
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100 py-2"
                    disabled={loading}
                  >
                    {loading ? "Logging in..." : "Login"}
                  </button>

                </form>

                <p className="text-center mt-4 mb-0">
                  Don't have an account?{" "}
                  <Link
                    href="/register"
                    className="text-primary fw-bold"
                  >
                    Register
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
