import React, { useState } from "react";
import "./App.css";

const sampleFacts = [
  {
    claim: "The moon is made of cheese.",
    verdict: "False",
    explanation: "Scientific studies and moon landings confirm it's rock, not cheese.",
  },
  {
    claim: "Water boils at 100°C at sea level.",
    verdict: "True",
    explanation: "Under standard atmospheric conditions, this is accurate.",
  },
  {
    claim: "Vaccines cause autism.",
    verdict: "False",
    explanation: "This has been thoroughly debunked by scientific research.",
  },
];

function Header() {
  return (
    <header className="header">
      <h1>TruthAbraaa</h1>
      <nav>
        <a href="#how">How to Use</a>
        <a href="#about">About</a>
        <a href="#cautions">Cautions</a>
      </nav>
    </header>
  );
}

function FactCard({ claim, verdict, explanation }) {
  return (
    <div className="fact-card">
      <h3>{claim}</h3>
      <p className={`verdict ${verdict.toLowerCase()}`}>Verdict: {verdict}</p>
      <p>{explanation}</p>
    </div>
  );
}

function HowToUse() {
  return (
    <section id="how">
      <h2>How to Use</h2>
      <ul>
        <li>Enter a claim in the search box.</li>
        <li>Press the Search button.</li>
        <li>View fact-check results if available.</li>
      </ul>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <h2>About TruthAbraaa</h2>
      <p>
        TruthAbraaa is a simple fact-checking tool to help you verify information online quickly and clearly.
      </p>
    </section>
  );
}

function Cautions() {
  return (
    <section id="cautions">
      <h2>Description & Cautions</h2>
      <p>
        This tool does not replace thorough research or professional fact-checking sources. Always cross-reference with trusted platforms.
      </p>
    </section>
  );
}

export default function WhyTruthAbra() {
  return (
    <section className="why-truthabra">
      <h2 className="heading">Why TruthAbra?</h2>
      <p className="description">
        TruthAbra helps you fact-check trending social media claims, providing real-time
        comparisons with trusted Twitter accounts to stop fake news before it spreads.
      </p>

      {/* Each box is in a separate div */}
      <div className="box easy">
        <h3>Easy to Use</h3>
        <p>Clean UI with simple search and instant results.</p>
      </div>

      <div className="box fast">
        <h3>Fast</h3>
        <p>Get fact-check results in real time from multiple sources.</p>
      </div>

      <div className="box reliable">
        <h3>Reliable</h3>
        <p>We compare info against trusted Twitter handles and verified news.</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <img src="footer-image.jpg" alt="Footer Logo" className="footer-logo" />
      <p>&copy; {new Date().getFullYear()} TruthAbraaa. All rights reserved.</p>
      <p>Built for promoting truth and fighting misinformation.</p>
    </footer>
  );
}
 
export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = () => {
    const matched = sampleFacts.filter((fact) =>
      fact.claim.toLowerCase().includes(query.toLowerCase())
    );
    setResults(matched);
  };


  
  return (
    <div className="container">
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
            results.map((fact, idx) => <FactCard key={idx} {...fact} />)
          ) : (
            <p>No results yet. Try searching for a claim.</p>
          )}
        </div>
        <HowToUse />
        <About />
        <Cautions />
        <WhyTruthAbra/>
      </main>
      <Footer />
    </div>
  );
}
