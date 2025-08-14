import React, { useState } from "react";
import "./App.css";
import axios from "axios";

// Header Component
function Header() {
  return (
    <header className="header">
      <h1>TruthAbra</h1>
      <nav>
        <a href="#how">How to Use</a>
        <a href="#about">About</a>
        <a href="#cautions">Cautions</a>
      </nav>
    </header>
  );
}

// FactCard Component
function FactCard({ message, similarity_score, related_posts }) {
  return (
    <div className="fact-card">
      <p><strong>Message:</strong> {message || "No message provided"}</p>
      <p><strong>Similarity Score:</strong> {similarity_score !== undefined ? similarity_score : "N/A"}</p>
      <div>
        <strong>Related Posts:</strong>
        {Array.isArray(related_posts) && related_posts.length > 0 ? (
          <ul>
            {related_posts.map((post, index) => (
              <li key={index}>{post}</li>
            ))}
          </ul>
        ) : (
          <p>No related posts available.</p>
        )}
      </div>
    </div>
  );
}

// How To Use Section
function HowToUse() {
  return (
    <section id="how">
      <h2>How to Use</h2>
      <ul>
        <li>Enter specified claim (include date,time of the event)</li>
        <li>In case of not getting results, kindly wait for 2-3 minutes (server may be overloaded)</li>
        <li>Click the search button, after entering the claim</li>
        <li>And let Truthabra do it's job!</li>
      </ul>
    </section>
  );
}

// About Section
function About() {
  return (
    <section id="about">
      <h2>About TruthAbra</h2>
      <p>
        TruthAbra is your smart companion in the fight against misinformation.
        With just a few clicks, it helps you uncover the truth behind common claims and viral posts.
        Powered by clarity and backed by facts, TruthAbra delivers quick verdicts with supporting posts.
        Whether you're browsing headlines or debating at dinner, trust TruthAbra to keep you informed and confident.
      </p>
    </section>
  );
}

// Cautions Section
function Cautions() {
  return (
    <section id="cautions">
      <h2>Description & Cautions</h2>
      <p>
        TruthAbra is designed to make fact-checking fast, clear, and accessible for everyone.
        It focuses on widely discussed topics and common claims to help users quickly separate fact from fiction.
        Our explanations are brief but rooted in trustworthy sources and up-to-date research.
        TruthAbra is a helpful guide, not a substitute for professional fact-checking organizations or scientific bodies.
        Always cross-reference with credible news outlets and official sources when accuracy is critical.
        Some topics may be complex or evolving — when in doubt, dig deeper.
      </p>
    </section>
  );
}

// Why TruthAbra Section
function WhyTruthAbra() {
  return (
    <section className="why-truthabra">
      <h2 className="heading">Why TruthAbra?</h2>
      <p className="description">
        TruthAbra helps you fact-check trending social media claims, providing real-time
        comparisons with trusted Reddit accounts to stop fake news before it spreads.
      </p>

      <div className="box-easy">
        <h3>Easy to Use</h3>
        <p>Clean UI with simple search and instant results. Get clear fact-checks in seconds — no jargon, no clutter.</p>
      </div>

      <div className="box-fast">
        <h3>Fast</h3>
        <p>
          TruthAbra helps you verify claims instantly, 
          so you spend less time searching and more time knowing the truth.
        </p>
      </div>

      <div className="box-reliable">
        <h3>Reliable</h3>
        <p>
          TruthAbra is built on facts, not guesses. 
          It sources information from credible experts and trusted organizations to ensure every verdict is dependable.
        </p>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} TruthAbra. All rights reserved.</p>
      <p>Built for promoting truth and fighting misinformation.</p>
      <div className="footer-links">
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#how">How to Use</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#cautions">Cautions</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Support</h4>
          <ul>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#help">Help Center</a></li>
            <li><a href="#feedback">Feedback</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Contact</h4>
          <ul>
            <li><a href="sarojini46k@gmail.com">Email Us</a></li>
            <li><a href="#social">Social Media</a></li>
            <li><a href="#newsletter">Newsletter</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    if (!query.trim()) {
      alert("Please enter a valid claim.");
      return;
    }

    try {
      const response = await axios.post("https://41a9-43-230-199-242.ngrok-free.app",
        { claim: query },
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("Raw response:", response.data);

      // Assuming the response is an object with message, similarity_score, and related_posts
      setResults([response.data]);
    } catch (error) {
      console.error("Error fetching data from backend:", error);
      setResults([]);
    }
  };

  return (
    <div className="container">
      {/* Video Background */}
      <div className="video-background">
        <video autoPlay muted loop id="background-video">
          <source src="background-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      
      <Header />
      <main>
        <div className="search-section">
          <input
            type="text"
            placeholder="Enter a claim to fact-check..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        <div className="results">
          {results.length > 0 ? (
            results.map((fact, idx) => (
              <FactCard
                key={idx}
                message={fact.message}
                similarity_score={fact.similarity_score}
                related_posts={fact.related_posts}
              />
            ))
          ) : (
            <p>No results yet. Try searching for a claim.</p>
          )}
        </div>

        <HowToUse />
        <About />
        <Cautions />
        <WhyTruthAbra />
      </main>
      <Footer />
    </div>
  );
}
