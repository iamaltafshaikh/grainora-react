
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

function About() {
  const points = [
    'Carefully sourced foodgrains',
    'Consistent quality standards',
    'Reliable bulk supply',
    'Customer-focused service',
  ];

  return (
    <section className="about section-padding" id="about">
      <div className="about-container">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=900"
            alt="Agricultural grain harvest"
          />

          <div className="about-image-label">
            <strong>Quality</strong>
            <span>From Source to Supply</span>
          </div>
        </div>

        <div className="about-content">
          <span className="section-tag">ABOUT GRAINORA FOODS</span>

          <h2>
            Connecting Quality
            <span> With Trust.</span>
          </h2>

          <p>
            Grainora Foods is focused on sourcing and supplying
            quality foodgrains to businesses and bulk buyers.
            We believe that dependable sourcing, consistent
            quality and trusted relationships are the foundation
            of a successful supply chain.
          </p>

          <p>
            From carefully selected grains to reliable delivery,
            our aim is to make foodgrain procurement simple,
            transparent and dependable.
          </p>

          <div className="about-points">
            {points.map((point) => (
              <div className="about-point" key={point}>
                <CheckCircle2 size={19} />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <a href="#contact" className="about-link">
            Connect With Us <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;
