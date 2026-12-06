
import {
  Wheat,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight
} from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">

          {/* BRAND */}
          <div className="footer-brand">
            <a href="#home" className="brand footer-logo">
              <span className="brand-icon">
                <Wheat size={27} />
              </span>

              <span>
                <strong>GRAINORA</strong>
                <small>FOODS & GRAINS</small>
              </span>
            </a>

            <p>
              Your reliable partner for quality foodgrains.
              Focused on dependable sourcing, consistent
              quality and trusted business relationships.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#products">Our Products</a>
            <a href="#why-us">Why Choose Us</a>
            <a href="#contact">Contact</a>
          </div>

          {/* PRODUCTS */}
          <div className="footer-links">
            <h3>Our Products</h3>
            <a href="#products">Rice</a>
            <a href="#products">Wheat</a>
            <a href="#products">Pulses & Dal</a>
            <a href="#products">Maize</a>
          </div>

          {/* CONTACT */}
          <div className="footer-contact">
            <h3>Get In Touch</h3>

            <p>
              <MapPin size={17} />
              Your City, India
            </p>

            <p>
              <Phone size={17} />
              +91 XXXXX XXXXX
            </p>

            <p>
              <Mail size={17} />
              info@grainorafoods.com
            </p>

            <a href="#contact" className="footer-enquiry">
              Send an Enquiry <ArrowUpRight size={16} />
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Grainora Foods.
            All Rights Reserved.
          </p>

          <a href="#home">
            Back to Top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
