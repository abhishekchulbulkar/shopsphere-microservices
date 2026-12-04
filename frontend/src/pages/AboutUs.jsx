
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Target,
  Eye,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  User
} from 'lucide-react';

function AboutUs() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#founder') {
      const timer = setTimeout(() => {
        document.getElementById('founder')?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <>
      <Navbar />

      <div className="about-page">

        {/* Hero Section */}
        <section className="about-hero text-center">
          <div className="container">
            <span className="about-tag">WELCOME TO SHOPSPHERE</span>
            <h1>Shopping Made Smarter, Easier & Better</h1>
            <p>
              Your trusted destination for discovering quality products
              and enjoying a seamless online shopping experience.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <h2 className="about-heading">Our Story</h2>
              <p className="about-text">
                ShopSphere was created with a simple idea:
                to make online shopping convenient, accessible,
                and enjoyable for everyone.
              </p>
              <p className="about-text">
                We bring products from different categories together
                in one platform, helping customers discover what they
                need through a simple and user-friendly shopping experience.
              </p>
              <p className="about-text">
                Our focus is on customer satisfaction, convenience,
                and continuously improving the way people shop online.
              </p>
            </div>

            <div className="col-lg-6">
              <div className="about-story-card">
                <ShoppingBag size={65} />
                <h3>Discover. Shop. Enjoy.</h3>
                <p>
                  Everything you love, all in one shopping destination.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission and Vision */}
        <section className="about-mission-section py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="about-heading">Our Purpose</h2>
              <p className="about-subtitle">
                The principles that guide everything we do.
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-6">
                <div className="about-purpose-card">
                  <Target size={42} />
                  <h3>Our Mission</h3>
                  <p>
                    To provide customers with a convenient,
                    reliable, and enjoyable online shopping
                    experience through quality products,
                    user-friendly technology, and customer-focused service.
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div className="about-purpose-card">
                  <Eye size={42} />
                  <h3>Our Vision</h3>
                  <p>
                    To build a trusted and customer-centric shopping
                    destination that makes online shopping smarter,
                    simpler, and more accessible while continuously
                    growing with technology and innovation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="container py-5">
          <div className="text-center mb-5">
            <h2 className="about-heading">Why Choose ShopSphere?</h2>
            <p className="about-subtitle">
              Designed around a better shopping experience.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="about-feature-card">
                <ShoppingBag size={38} />
                <h4>Wide Product Selection</h4>
                <p>
                  Explore products across multiple shopping categories
                  in one convenient place.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="about-feature-card">
                <ShieldCheck size={38} />
                <h4>Customer Focus</h4>
                <p>
                  We aim to make every shopping interaction simple,
                  transparent, and convenient.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="about-feature-card">
                <Heart size={38} />
                <h4>Customer Satisfaction</h4>
                <p>
                  Your shopping experience and satisfaction
                  remain at the heart of our vision.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section
  id="founder"
  className="about-founder-section py-5"
>
          <div className="container">
            <div className="text-center mb-4">
              <h2 className="about-heading">Meet the Founder</h2>
              <p className="about-subtitle">
                The person behind the vision of ShopSphere.
              </p>
            </div>

            <div className="about-founder-card mx-auto">
            <div className="founder-image">
  <img src="/images/founder.jpg" alt="Abhishek Chulbulkar - Founder of ShopSphere" />
</div>

              <h3>Abhishek Chulbulkar</h3>
              <span className="founder-role">Founder & Creator</span>

              <p>
                ShopSphere was created by Abhishek Chulbulkar
                with a vision to build a modern, user-friendly,
                and reliable e-commerce platform.
              </p>

              <p>
                With an interest in software development and
                technology, he brought this idea to life by
                developing a platform focused on simplifying
                the online shopping experience.
              </p>

              <p className="founder-quote">
                "My vision is to create technology that makes
                everyday experiences simpler, smarter, and better."
              </p>
            </div>
          </div>
        </section>

        {/* Closing Section */}
        <section className="about-closing text-center py-5">
          <div className="container">
            <h2>Thank You for Choosing ShopSphere!</h2>
            <p>
              We're excited to be part of your shopping journey.
            </p>
          </div>
        </section>

      </div>

      <Footer />
    </>
  );
}

export default AboutUs;
