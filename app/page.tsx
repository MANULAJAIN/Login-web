import Link from "next/link";
import Navbar from "./components/Navbar";

export default function Home() {

  

  return (
    <>
      <Navbar />

      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-75">

            <div className="col-lg-6">
              <span className="badge bg-primary-subtle text-primary mb-3 p-2">
                WELCOME TO MYAPP
              </span>

              <h1 className="display-4 fw-bold mb-4">
                Manage Your Student Account
                <span className="text-primary"> Easily.</span>
              </h1>

              <p className="text-secondary fs-5 mb-4">
                A simple and secure platform to manage your
                personal information and access your dashboard.
              </p>

              <div className="d-flex gap-3 flex-wrap">
                <Link href="/register" className="btn btn-primary btn-lg px-4">
                  Get Started
                </Link>

                <Link href="/login" className="btn btn-outline-primary btn-lg px-4">
                  Login
                </Link>
              </div>
            </div>

            <div className="col-lg-6 mt-5 mt-lg-0">
              <div className="hero-card">
                <div className="text-center">
                  <div className="hero-icon">🎓</div>
                  <h2 className="fw-bold mt-3">Student Portal</h2>
                  <p className="text-secondary">
                    Your account, your information, all in one place.
                  </p>
                </div>

                <div className="feature-item">
                  <span>🔐</span>
                  <div>
                    <h6>Secure Authentication</h6>
                    <small>Protected with JWT</small>
                  </div>
                </div>

                <div className="feature-item">
                  <span>📊</span>
                  <div>
                    <h6>Personal Dashboard</h6>
                    <small>Access your account details</small>
                  </div>
                </div>

                <div className="feature-item">
                  <span>👤</span>
                  <div>
                    <h6>Profile Management</h6>
                    <small>Manage your information</small>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}