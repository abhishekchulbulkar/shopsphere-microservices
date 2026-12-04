

import {
  ShoppingCart,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from 'lucide-react';

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube
} from 'react-icons/fa';

import { footerData } from '../data/footer';


// Map social media names to their brand icons.
// Add new social icons here when required.

const socialIcons = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  twitter: FaTwitter,
  youtube: FaYoutube
};


function Footer() {

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();

    // FUTURE INTEGRATION:
    // Connect this form to a newsletter API or backend service.
    // Do not collect or store subscriber emails only in frontend state.

    alert('Newsletter subscription will be available soon!');
  };

  return (
    <footer className="shopsphere-footer">

      <div className="container">

        <div className="row g-4 footer-main">

          {/* Brand information */}
          <div className="col-12 col-lg-4">

            <a href="/" className="footer-logo">
              <ShoppingCart size={27} />
              {footerData.brand.name}
            </a>

            <p className="footer-description">
              {footerData.brand.description}
            </p>

            {/* Social media links */}
            <div className="footer-socials">

              {footerData.socialLinks.map((social) => {

                const Icon = socialIcons[social.icon];

                return (
                  <a
                    key={social.id}
                    href={social.url}
                    className="footer-social-icon"
                    aria-label={social.name}
                    title={social.name}
                  >
                    {Icon && <Icon size={19} />}
                  </a>
                );
              })}

            </div>

          </div>

          {/* Quick navigation */}
          <div className="col-6 col-lg-2">

            <h5 className="footer-heading">
              Quick Links
            </h5>

            <ul className="footer-links">

              {footerData.quickLinks.map((link) => (
                <li key={link.id}>
                  <a href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Customer service */}
          <div className="col-6 col-lg-2">

            <h5 className="footer-heading">
              Customer Service
            </h5>

            <ul className="footer-links">

              {footerData.customerService.map((link) => (
                <li key={link.id}>
                  <a href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Contact information */}
          <div className="col-12 col-lg-4">

            <h5 className="footer-heading">
              Contact Us
            </h5>

            <div className="footer-contact">

              <p>
                <Mail size={17} />
                {footerData.contact.email}
              </p>

              <p>
                <Phone size={17} />
                {footerData.contact.phone}
              </p>

              <p>
                <MapPin size={17} />
                {footerData.contact.address}
              </p>

            </div>

            {/* Newsletter subscription */}
            <h6 className="newsletter-heading">
              Subscribe to Our Newsletter
            </h6>

            <form
              className="newsletter-form"
              onSubmit={handleNewsletterSubmit}
            >

              <input
                type="email"
                placeholder="Enter your email address"
                aria-label="Email address"
                required
              />

              <button
                type="submit"
                aria-label="Subscribe"
              >
                <ArrowRight size={19} />
              </button>

            </form>

          </div>

        </div>

        {/* Footer bottom */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} {footerData.brand.name}.
            All rights reserved.
          </p>

          <p>
            Designed with care for a better shopping experience.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
