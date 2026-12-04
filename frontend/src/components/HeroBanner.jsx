
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

import { banners } from '../data/banners';

function HeroBanner() {

  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const currentBanner = banners[activeIndex];

  const previousBanner = () => {
    setActiveIndex((index) =>
      index === 0 ? banners.length - 1 : index - 1
    );
  };

  const nextBanner = () => {
    setActiveIndex((index) =>
      (index + 1) % banners.length
    );
  };

const handleShopNow = () => {
  if (currentBanner.link) {
    navigate(currentBanner.link);
  }
};

  if (!currentBanner) return null;

  return (
    <section className="hero-section">

      <div
        className="hero-background"
        style={{
          backgroundImage: `url("${currentBanner.image}")`
        }}
      >

        <div className="hero-overlay">

          <div className="container hero-container">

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

              <button
                className="hero-button"
                onClick={handleShopNow}
              >
                {currentBanner.buttonText}
                <ArrowRight size={19} />
              </button>

              <div className="hero-trust-text">
                <span>✓ Quality Products</span>
                <span>✓ Secure Shopping</span>
                <span>✓ Great Value</span>
              </div>

            </div>

          </div>

        </div>
      </div>

      <button
        className="hero-arrow hero-prev"
        onClick={previousBanner}
        aria-label="Previous banner"
      >
        <ChevronLeft size={23} />
      </button>

      <button
        className="hero-arrow hero-next"
        onClick={nextBanner}
        aria-label="Next banner"
      >
        <ChevronRight size={23} />
      </button>

      <div className="hero-indicators">
        {banners.map((banner, index) => (
          <button
            key={banner.id}
            className={`hero-dot ${
              activeIndex === index ? 'active' : ''
            }`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show banner ${index + 1}`}
          />
        ))}
      </div>

    </section>
  );
}

export default HeroBanner;
