
import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <span className="hero-tag">
          <Leaf size={16} />
          QUALITY YOU CAN TRUST
        </span>

        <h1>
          From Trusted Farms
          <br />
          <span>To Your Business.</span>
        </h1>

        <p>
          Your reliable partner for quality foodgrains.
          We connect trusted sourcing with dependable supply
          to serve businesses with consistency and care.
        </p>

        <div className="hero-buttons">
          <a href="#products" className="btn-primary">
            Explore Products <ArrowRight size={18} />
          </a>

          <a href="#contact" className="btn-outline">
            Contact Us
          </a>
        </div>

        <div className="hero-features">
          <div>
            <ShieldCheck size={21} />
            <span>Quality Focused</span>
          </div>

          <div>
            <Truck size={21} />
            <span>Reliable Supply</span>
          </div>

          <div>
            <Leaf size={21} />
            <span>Trusted Sourcing</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
