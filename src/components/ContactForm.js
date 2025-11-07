import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    // Clear success message when user starts typing
    if (submitStatus) {
      setSubmitStatus('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      console.log('Submitting form data:', formData);
      
      const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      // Check if response is ok (status 200-299)
      if (response.ok) {
        const data = await response.json().catch(() => null);
        console.log('Success response data:', data);
        setSubmitStatus('Form Submitted');
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });
      } else {
        // Try to get error message from response
        let errorMessage = 'Submission failed. Please try again.';
        try {
          const errorData = await response.json();
          console.error('Error response data:', errorData);
          if (errorData.message || errorData.error) {
            errorMessage = errorData.message || errorData.error || errorMessage;
          } else if (errorData.detail) {
            errorMessage = errorData.detail;
          } else if (typeof errorData === 'object') {
            // Handle validation errors
            const errorKeys = Object.keys(errorData);
            if (errorKeys.length > 0) {
              errorMessage = errorData[errorKeys[0]][0] || errorMessage;
            }
          }
        } catch (parseError) {
          // If we can't parse the error, use default message
          console.error('Could not parse error response:', parseError);
          console.error('Response status:', response.status);
          console.error('Response statusText:', response.statusText);
        }
        setSubmitStatus(errorMessage);
      }
    } catch (error) {
      console.error('Network error submitting form:', error);
      setSubmitStatus('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-form-container">
      <div className="contact-form-wrapper">
        <h1 className="form-title">Join the Story</h1>
        <p className="form-subtitle">Ready to bring your vision to life? Let's talk.</p>
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'input-error' : ''}
              placeholder="Your name*"
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
              placeholder="Your email*"
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          <div className="form-group">
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={errors.phone ? 'input-error' : ''}
              placeholder="Phone"
            />
            {errors.phone && <span className="error-message">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className={errors.message ? 'input-error' : ''}
              placeholder="Your message*"
              rows="5"
            />
            {errors.message && <span className="error-message">{errors.message}</span>}
          </div>

          {submitStatus && (
            <div className={`status-message ${submitStatus === 'Form Submitted' ? 'success' : 'error'}`}>
              {submitStatus}
            </div>
          )}

          <button 
            type="submit" 
            className="submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
        <div className="contact-info">
          <span className="contact-email">vernita@varnanfilms.co.in</span>
          <span className="contact-separator">|</span>
          <span className="contact-phone">+91 98736 84567</span>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;

