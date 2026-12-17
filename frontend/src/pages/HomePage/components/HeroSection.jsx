import React, { useState } from 'react';
import { useApp } from '../../../context';
import { TRUST_STATS } from '../../../constants';

export default function HeroSection() {
  const { navigateTo } = useApp();
  const [heroSearch, setHeroSearch] = useState('');

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigateTo('medicines', null, 'All');
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-badge">
          <span>✨</span> Verified by Licensed Clinical Pharmacists
        </div>
        <h1 className="hero-title">
          Your Genuine Medicines, <br />
          <span className="gradient-text">Delivered with Precision &amp; Care</span>
        </h1>
        <p className="hero-subtitle">
          Fast, secure, and licensed access to 100% genuine prescription medications, vitamins, pediatric healthcare, and daily wellness essentials.
        </p>

        <form className="hero-search-box" onSubmit={handleHeroSearch}>
          <input
            type="text"
            placeholder="Search by medicine name, brand, symptom..."
            value={heroSearch}
            onChange={(e) => setHeroSearch(e.target.value)}
            aria-label="Search medicines"
          />
          <button type="submit" className="btn btn-primary btn-lg hero-search-btn">
            Search
          </button>
        </form>

        <div className="stats-strip">
          {TRUST_STATS.map((stat) => (
            <div key={stat.lbl} className="stat-item">
              <div className="stat-val">{stat.val}</div>
              <div className="stat-lbl">{stat.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
