import React from "react";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/64/Cisco_logo.svg"
            alt="Cisco"
          />
          <span>Networking Academy</span>
        </div>
        <nav className="nav-links">
          <a href="#">Explore</a>
          <a href="#">Teach</a>
          <a href="#">Partner</a>
          <a href="#">Login</a>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="hero">
        <div className="hero-text">
          <p className="highlight">🔥 The cybersecurity job market is hot!</p>
          <h1>
            Learn the <span>skills</span>,<br /> land your dream job.
          </h1>
          <p className="desc">
            Free online courses and certification-aligned pathways in
            Cybersecurity, Networking, and Python.
          </p>
          <div className="buttons">
            <button className="btn primary">Start Learning</button>
            <button className="btn outline">Explore Subjects</button>
          </div>
        </div>

        <div className="hero-images">
          <img
            src="https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=400&q=80"
            alt="office1"
          />
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=400&q=80"
            alt="office2"
          />
        </div>
      </main>

      {/* Stats Section */}
      <section className="stats">
        <div>
          <h2>28.3M+</h2>
          <p>Students since 1997</p>
        </div>
        <div>
          <h2>30,800+</h2>
          <p>Educators worldwide</p>
        </div>
        <div>
          <h2>12,200+</h2>
          <p>Organizations teaching</p>
        </div>
        <div>
          <h2>97%</h2>
          <p>Students found opportunities</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        © 2025 Cisco Networking Academy Clone — Built by{" "}
        <span className="hadi">Hadi 🔰</span>
      </footer>
    </div>
  );
};




export default App;
