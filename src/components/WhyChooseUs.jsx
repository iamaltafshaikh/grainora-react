
import {
  ShieldCheck,
  Truck,
  Handshake,
  Scale,
} from 'lucide-react';

function WhyChooseUs() {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Quality Focus',
      description:
        'We prioritize carefully sourced foodgrains and consistent quality standards.',
    },
    {
      icon: Truck,
      title: 'Reliable Supply',
      description:
        'We aim to maintain dependable supply for your regular and bulk requirements.',
    },
    {
      icon: Handshake,
      title: 'Trusted Partnerships',
      description:
        'We believe in building long-term business relationships through transparency.',
    },
    {
      icon: Scale,
      title: 'Fair Value',
      description:
        'We focus on competitive sourcing and solutions that support your business.',
    },
  ];

  return (
    <section className="why-us section-padding" id="why-us">
      <div className="why-container">

        <div className="why-heading">
          <span className="section-tag">WHY CHOOSE US</span>

          <h2>
            A Reliable Partner
            <span> For Your Business.</span>
          </h2>

          <p>
            More than a foodgrain supplier, we aim to be a
            dependable partner in your procurement journey.
          </p>
        </div>

        <div className="why-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="why-card" key={feature.title}>
                <span className="why-number">
                  0{index + 1}
                </span>

                <div className="why-icon">
                  <Icon size={29} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;
