

import {
  Sprout,
  ClipboardCheck,
  Warehouse,
  Truck,
  Handshake,
  ArrowRight,
} from 'lucide-react';

function Supply() {
  const steps = [
    {
      icon: Sprout,
      title: 'Sourcing',
      description: 'Connecting with suitable grain sources and suppliers.',
    },
    {
      icon: ClipboardCheck,
      title: 'Quality Focus',
      description: 'Prioritizing product quality and consistency.',
    },
    {
      icon: Warehouse,
      title: 'Storage & Handling',
      description: 'Organizing products for proper handling and storage.',
    },
    {
      icon: Truck,
      title: 'Distribution',
      description: 'Coordinating bulk orders and transportation.',
    },
    {
      icon: Handshake,
      title: 'Customer Delivery',
      description: 'Working towards dependable customer fulfilment.',
    },
  ];

  return (
    <section className="supply section-padding" id="supply">
      <div className="supply-container">

        <div className="supply-heading">
          <span className="section-tag">OUR SUPPLY APPROACH</span>

          <h2>
            From Source
            <span> To Supply.</span>
          </h2>

          <p>
            A structured approach to foodgrain sourcing,
            handling and distribution, designed around
            dependable business relationships.
          </p>
        </div>

        <div className="supply-flow">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div className="supply-step" key={step.title}>
                <div className="supply-icon">
                  <Icon size={27} />
                </div>

                <span className="supply-step-number">
                  STEP 0{index + 1}
                </span>

                <h3>{step.title}</h3>
                <p>{step.description}</p>

                {index !== steps.length - 1 && (
                  <ArrowRight className="supply-arrow" size={20} />
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Supply;
