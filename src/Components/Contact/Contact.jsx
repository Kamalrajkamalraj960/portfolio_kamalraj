import React, { useState } from 'react'
import './Contact.css'
import theme_pattern from '../../assets/theme_pattern.jpg'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'

const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    access_key: "6d0cddad-53b5-45de-b341-46f82e700595",
                    ...formData
                }),
            });

            const result = await response.json();
            if (result.success) {
                alert("Message sent successfully!");
                setFormData({ name: "", email: "", message: "" });
            } else {
                alert("Failed to send message. Please try again.");
            }
        } catch (error) {
            alert("An error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div id='contact' className='contact'>
            <div className="contact-title">
                <h1>Get In Touch</h1>
                <img src={theme_pattern} />
            </div>

            <div className="contact-section">

                <div className="contact-left">
                    <h1>Let's Talk</h1>
                    <p>I'm Currently Avaliable To Take On New Projects, So Feel Free To Send A Message About Anything That You Want Me To Work On. You Can Contact Me Anytime.</p>

                    <div className="contact-details">

                        <div className="contact-detail">
                            <img src={mail_icon} />
                            <p>kamalrajmanu@gmail.com</p>
                        </div>

                        <div className="contact-detail">
                            <img src={call_icon} />
                            <p>+91 9876543210</p>
                        </div>

                        <div className="contact-detail">
                            <img src={location_icon} />
                            <p>Kozhikode, Kerala, India</p>
                        </div>

                    </div>
                </div>

                <form onSubmit={handleSubmit} className='contact-right'>
                    <label>Your Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                    <label>Your Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <label>Write Your Message Here</label>
                    <textarea
                        name="message"
                        rows="8"
                        placeholder="Enter Your Message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    ></textarea>
                    <button type='submit' className='contact-submit' disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Submit Now"}
                    </button>
                </form>

            </div>
        </div>
    )
}

export default Contact
