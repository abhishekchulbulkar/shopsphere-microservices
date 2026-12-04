
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Clock } from 'lucide-react';

function Deals() {
  return (
    <>
      <Navbar />

      <div className="container text-center py-5">
        <div className="py-5">
          <Clock size={65} color="#f59e0b" className="mb-4" />

          <h1 className="fw-bold">Coming Soon!</h1>

          <p className="text-muted mt-3">
            We're working on something exciting.
            Stay tuned for exclusive deals and offers!
          </p>

          <span className="badge bg-warning text-dark mt-2 px-3 py-2">
            Coming Soon
          </span>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Deals;
