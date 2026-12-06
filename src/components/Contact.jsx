
import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
} from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    product: '',
    quantity: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Replace with your actual WhatsApp number.
    const whatsappNumber = '91XXXXXXXXXX';

    const message = `
Hello Grainora Foods!

I would like to make a product enquiry.

Name: ${formData.name}
Phone: ${formData.phone}
Product: ${formData.product}
Quantity: ${formData.quantity}

Message: ${formData.message}
    `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank');
  };

  return (
    <section className="contact section-padding" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="section-tag">GET IN TOUCH</span>

          <h2>
            Let's Discuss Your
            <span> Requirements.</span>
          </h2>

          <p>
            Looking for a reliable foodgrain supplier?
            Send us your enquiry and let's explore how
            we can work together.
          </p>
        </div>

        <div className="contact-grid">

          <div className="contact-info">
            <h3>Contact Information</h3>

            <p className="contact-info-intro">
              Reach out to us for product details,
              bulk orders and business enquiries.
            </p>

            <div className="contact-detail">
              <span><Phone size={20} /></span>
              <div>
                <small>Phone Number</small>
                <strong>+91 XXXXX XXXXX</strong>
              </div>
            </div>

            <div className="contact-detail">
              <span><Mail size={20} /></span>
              <div>
                <small>Email Address</small>
                <strong>info@grainorafoods.com</strong>
              </div>
            </div>

            <div className="contact-detail">
              <span><MapPin size={20} /></span>
              <div>
                <small>Business Location</small>
                <strong>Your City, India</strong>
              </div>
            </div>

            <div className="contact-detail">
              <span><Clock size={20} /></span>
              <div>
                <small>Business Hours</small>
                <strong>Monday – Saturday</strong>
              </div>
            </div>

            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noreferrer"
              className="whatsapp-button"
            >
              <MessageCircle size={19} />
              Chat on WhatsApp
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send an Enquiry</h3>

            <div className="form-row">
              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Interested Product</label>
                <select
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a product</option>
                  <option value="Rice">Rice</option>
                  <option value="Wheat">Wheat</option>
                  <option value="Pulses & Dal">Pulses & Dal</option>
                  <option value="Maize">Maize</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Required Quantity</label>
                <input
                  type="text"
                  name="quantity"
                  placeholder="e.g. 500 kg"
                  value={formData.quantity}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Tell us about your requirements..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="submit-button">
              Send Enquiry <Send size={17} />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
