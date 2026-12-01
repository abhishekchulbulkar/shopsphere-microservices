
import {
  Truck,
  ShieldCheck,
  RefreshCcw,
  Headset
} from 'lucide-react';

import { benefits } from '../data/benefits';

// Map icon names from benefits.js to Lucide components.
// TO ADD A NEW ICON: Import it above and add it to this mapping.
const benefitIcons = {
  truck: Truck,
  shield: ShieldCheck,
  return: RefreshCcw,
  support: Headset
};

function BenefitsSection() {

  return (
    <section className="benefits-section">

      <div className="container">

        <div className="row g-3">

          {benefits.map((benefit) => {

            // Find the correct icon for each benefit.
            const Icon = benefitIcons[benefit.icon] || ShieldCheck;

            return (
              <div
                className="col-6 col-lg-3"
                key={benefit.id}
              >

                <div className="benefit-card">

                  <div className="benefit-icon">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <div className="benefit-content">

                    <h6>{benefit.title}</h6>

                    <p>{benefit.description}</p>

                  </div>

                </div>

              </div>
            );

          })}

        </div>

      </div>

    </section>
  );
}

export default BenefitsSection;
