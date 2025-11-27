import React, { useState } from 'react';
import styles from './Contact.module.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // This is a non-functional form as specified
        console.log('Form submitted:', formData);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className={`section ${styles.contact}`}>
            <div className="container">
                <h2 className={styles.heading}>Get In Touch</h2>
                <p className={styles.subtitle}>
                    Have a question or want to work together? Feel free to reach out!
                </p>

                <form onSubmit={handleSubmit} className={`glass ${styles.form}`}>
                    <div className={styles.formGroup}>
                        <label htmlFor="name" className={styles.label}>Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={styles.input}
                            placeholder="Your name"
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="email" className={styles.label}>Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={styles.input}
                            placeholder="your.email@example.com"
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="message" className={styles.label}>Message</label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            className={styles.textarea}
                            placeholder="Your message..."
                            rows="6"
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-glow">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
