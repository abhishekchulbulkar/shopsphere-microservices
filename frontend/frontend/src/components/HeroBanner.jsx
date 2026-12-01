
import { useState } from 'react';

import {
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

import { banners } from '../data/banners';

function HeroBanner() {

  // Stores the currently active banner index.
  const [activeIndex, setActiveIndex] = useState(0);

  // Get the currently selected banner.
  const currentBanner = banners[activeIndex];

  // Display the previous banner.
  const previousBanner = () => {
    setActiveIndex((previousIndex) =>
      previousIndex === 0
        ? banners.length - 1
        : previousIndex - 1
    );
  };

  // Display the next banner.
  const nextBanner = () => {
    setActiveIndex((previousIndex) =>
      (previousIndex + 1) % banners.length
    );
  };

  // Select a banner using its indicator.
  const selectBanner = (index) => {
    setActiveIndex(index);
  };

  // Safety check if no banners are available.
  if (!currentBanner) {
    return null;
  }

  return (
    <section className="hero-section">

      {/* Background promotional image */}
      <div
        className="hero-background"
        style={{
          backgroundImage: `url("${currentBanner.image}")`
        }}
      >

        {/* Dark overlay improves text visibility */}
        <div className="hero-overlay">

          <div className="container hero-container">

            {/* Promotional content */}
            <div className="hero-content">

              <span className="hero-tag">
                {currentBanner.tag}
              </span>

              <h1>
                {currentBanner.title}
              </h1>

              <p>
                {currentBanner.description}
              </p>

              {/* Future integration:
                  Connect this button to React Router
                  and navigate to the selected category. */}
              <button className="hero-button">
                {currentBanner.buttonText}
                <ArrowRight size={19} />
              </button>

            </div>

          </div>

        </div>
      </div>

      {/* Previous and next controls */}
      <button
        className="hero-arrow hero-prev"
        onClick={previousBanner}
        aria-label="Previous banner"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        className="hero-arrow hero-next"
        onClick={nextBanner}
        aria-label="Next banner"
      >
        <ChevronRight size={24} />
      </button>

      {/* Banner indicators */}
      <div className="hero-indicators">

        {banners.map((banner, index) => (
          <button
            key={banner.id}
            className={`hero-dot ${
              activeIndex === index ? 'active' : ''
            }`}
            onClick={() => selectBanner(index)}
            aria-label={`Show banner ${index + 1}`}
          />
        ))}

      </div>

    </section>
  );
}

export default HeroBanner;
