import React from 'react';
import {
  HeroSection,
  CategoriesSection,
  FeaturedMedicationsSection,
  PromoBanner,
  ValuePropositionSection
} from './components';
import './HomePage.css';

export default function HomePage() {
  return (
    <div className="home-page">
      <HeroSection />
      <CategoriesSection />
      <FeaturedMedicationsSection />
      <PromoBanner />
      <ValuePropositionSection />
    </div>
  );
}
