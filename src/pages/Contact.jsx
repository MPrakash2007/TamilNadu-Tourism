import { useState } from "react";

import Layout from "../components/Layout/Layout";

import "../styles/contact.css";

function Contact() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = () => {

    if (!name.trim() || !email.trim() || !message.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    setShowPopup(true);

    setName("");
    setEmail("");
    setMessage("");

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <Layout>

      <section className="contact-page">

        <div className="page-header">

          <h1>Contact Us</h1>

          <p>
            Get in touch with us for travel guidance, tourism details and support.
          </p>

        </div>

        <div className="contact-container">

          {/* LEFT SIDE */}

          <div className="contact-info">

            <h2>Tamil Nadu Tourism</h2>

            <p>
              Explore the beauty, culture and heritage of Tamil Nadu with us.
            </p>

            <div className="info-box">

              <p><b>📍 Location:</b> Chennai, Tamil Nadu</p>

              <p><b>📧 Email:</b> info@tntourism.com</p>

              <p><b>📞 Phone:</b> +91 98765 43210</p>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="contact-form">

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>

            <button onClick={handleSubmit}>
              Send Message
            </button>

          </div>

        </div>

        {/* SUCCESS POPUP */}

        {showPopup && (

          <div className="popup-overlay">

            <div className="popup">

              <div className="success-circle">
                ✓
              </div>

              <h2>Message Sent Successfully!</h2>

              <p>
                Thank you for contacting Tamil Nadu Tourism.
                <br />
                We have received your message and will get back to you soon.
              </p>

              <button
                onClick={() => setShowPopup(false)}
              >
                Continue
              </button>

            </div>

          </div>

        )}

      </section>

    </Layout>
  );
}

export default Contact;