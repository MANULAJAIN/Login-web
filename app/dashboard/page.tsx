
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";

interface User {
    id: string;
    name: string;
    email: string;
    address: string | null;
}

export default function Dashboard() {
    const router = useRouter();

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const handleLogout = async () => {
        try {
            const res = await fetch("/api/logout", {
                method: "POST",
            });

            if (res.ok) {
                router.replace("/login");
                router.refresh();
            }

        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch("/api/profile", {
                    method: "GET",
                    cache: "no-store"
                });

                const data = await res.json();

                if (res.status === 401) {
                    router.replace("/login");
                    return;
                }

                if (!res.ok) {
                    setError(data.message || "Unable to load profile");
                    return;
                }

                setUser(data.user);

            } catch (error) {
                setError("Something went wrong!");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [router]);

    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="spinner-border text-primary"></div>
                <p className="mt-3">Loading dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">{error}</div>
            </div>
        );
    }

    if (!user) return null;


    return (
        <>
            <Navbar />

            <section className="dashboard-section py-5">
                <div className="container">

                    <div className="dashboard-welcome mb-4">
                        <h2 className="fw-bold">
                            Welcome, {user.name}! 👋
                        </h2>

                        <p className="text-secondary mb-0">
                            Here's an overview of your student account.
                        </p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="btn btn-danger mb-4">
                        Logout
                    </button>
                    <div className="row g-4">

                        <div className="col-md-4">
                            <div className="dashboard-stat">
                                <div className="stat-icon">👤</div>
                                <h6>Account Status</h6>
                                <h4 className="text-success">Active</h4>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="dashboard-stat">
                                <div className="stat-icon">📧</div>
                                <h6>Email Address</h6>
                                <h5 className="text-break">{user.email}</h5>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="dashboard-stat">
                                <div className="stat-icon">🎓</div>
                                <h6>Student Portal</h6>
                                <h5>My Account</h5>
                            </div>
                        </div>

                    </div>

                    <div className="profile-card mt-5">

                        <h4 className="fw-bold mb-4">
                            My Profile
                        </h4>

                        <div className="profile-avatar">
                            {user.name.charAt(0).toUpperCase()}
                        </div>

                        <h4 className="fw-bold mt-3">{user.name}</h4>

                        <p className="text-secondary">
                            Student Account
                        </p>

                        <hr />

                        <div className="row g-3">

                            <div className="col-md-6">
                                <label className="text-secondary">
                                    Full Name
                                </label>
                                <h6>{user.name}</h6>
                            </div>

                            <div className="col-md-6">
                                <label className="text-secondary">
                                    Email Address
                                </label>
                                <h6>{user.email}</h6>
                            </div>

                            <div className="col-md-6">
                                <label className="text-secondary">
                                    Address
                                </label>
                                <h6>{user.address || "Not provided"}</h6>
                            </div>

                            <div className="col-md-6">
                                <label className="text-secondary">
                                    Account ID
                                </label>
                                <h6 className="text-break">{user.id}</h6>
                            </div>

                        </div>

                    </div>

                </div>
            </section>
        </>
    );
}
