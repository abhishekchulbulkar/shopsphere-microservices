
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import BenefitsSection from '../components/BenefitsSection';
import CategorySection from '../components/CategorySection';
import ProductSection from '../components/ProductSection';
import Footer from '../components/Footer';

function Home() {
  return (
    <>
      {/* Main navigation */}
      <Navbar />

      {/* Promotional banner */}
      <HeroBanner />

      {/* Shopping benefits */}
      <BenefitsSection />

      {/* Shop by Category */}
      <CategorySection />

      {/* Trending Products */}
      <ProductSection />

      {/* Website footer */}
      <Footer />
    </>
  );
}

export default Home;
