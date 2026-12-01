"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3">
            <div className="container">

                <Link href="/" className="navbar-brand fw-bold fs-3 text-primary">
                    MyApp
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

                        <li className="nav-item">
                            <Link
                                href="/"
                                className={`nav-link ${pathname === "/" ? "active fw-bold" : ""}`}
                            >
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                href="/login"
                                className={`nav-link ${pathname === "/login" ? "active fw-bold" : ""}`}
                            >
                                Login
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                href="/register"
                                className="btn btn-primary px-4 rounded-pill"
                            >
                                Get Started
                            </Link>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
}