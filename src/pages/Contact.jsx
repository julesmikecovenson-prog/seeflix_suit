import React from "react";

const ContactForm = () => {
    return (
        <div className="contact-form-container">
            <h2>Get in Touch</h2>
            <p>We'd love to hear from you! Send us a message and we'll respond as soon as possible.</p>
            
            <form className="contact-form">
                <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Enter your full name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your email address"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                        id="message"
                        name="message"
                        rows="6"
                        placeholder="Tell us what you think..."
                        required
                    ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                    Send Message
                </button>
            </form>
        </div>
    );
};

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="contact-header">
                <h1>Contact Us</h1>
                <p>Have questions? We're here to help!</p>
            </div>
            
            <div className="contact-content">
                <ContactForm />
                
                <div className="contact-info">
                    <h3>Other Ways to Reach Us</h3>
                    <div className="info-item">
                        <strong>Email:</strong>
                        <p>support@seeflix.com</p>
                    </div>
                    <div className="info-item">
                        <strong>Phone:</strong>
                        <p>+509 4111-1586</p>
                    </div>
                    <div className="info-item">
                        <strong>Office Hours:</strong>
                        <p>Monday - Friday: 9AM - 6PM EST</p>
                    </div>
                    <div className="info-item">
                        <strong>Address:</strong>
                        <p>123 Entertainment Ave<br />Haiti, puis #12</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;