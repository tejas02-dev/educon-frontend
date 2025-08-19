import React, { useState } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import './Awards.css';
import { API_ROUTES } from '../config/api';

const Awards = () => {
  const categories = [
    'Maharashtra Education Icon Leadership Award 2025',
    'Best Coaching Class Award.',
    'Coaching Class Excellence and Innovation Award.',
    'Subject Teaching Excellence Award.',
    'Digital Leadership in Education Award.'
  ];

  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    instituteName: '',
    designation: '',
    experienceYears: '',
    address: '',
    opinion: '',
    awardCategory: '',
    profilePdf: null
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0] ? e.target.files[0] : null;
    setFormData((prev) => ({ ...prev, profilePdf: file }));
    if (errors.profilePdf) {
      setErrors((prev) => ({ ...prev, profilePdf: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Name is required';

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Enter a valid 10-digit phone number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!formData.instituteName.trim()) newErrors.instituteName = 'Institute name is required';
    if (!formData.designation.trim()) newErrors.designation = 'Designation is required';

    if (formData.experienceYears === '' || formData.experienceYears === null) {
      newErrors.experienceYears = 'Experience is required';
    } else if (Number(formData.experienceYears) < 0) {
      newErrors.experienceYears = 'Experience cannot be negative';
    }

    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.opinion.trim()) {
      newErrors.opinion = 'Your opinion is required';
    } else if (formData.opinion.length > 500) {
      newErrors.opinion = 'Maximum 500 characters allowed';
    }
    if (!formData.awardCategory) newErrors.awardCategory = 'Select an award category';

    if (!formData.profilePdf) {
      newErrors.profilePdf = 'Profile PDF is required';
    } else if (formData.profilePdf && formData.profilePdf.type !== 'application/pdf') {
      newErrors.profilePdf = 'Only PDF files are allowed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try{
      const multipart = new FormData();
      multipart.append('fullName', formData.fullName);
      multipart.append('phoneNumber', formData.phoneNumber);
      multipart.append('email', formData.email);
      multipart.append('instituteName', formData.instituteName);
      multipart.append('designation', formData.designation);
      multipart.append('experienceYears', String(formData.experienceYears));
      multipart.append('address', formData.address);
      multipart.append('opinion', formData.opinion);
      multipart.append('awardCategory', formData.awardCategory);
      if (formData.profilePdf) {
        multipart.append('profilePdf', formData.profilePdf);
      }

      const res = await fetch(API_ROUTES.NOMINATE, {
        method: "POST",
        body: multipart
      });
      const data = await res.json();
      if(res.ok && data.status === 'ok'){
        alert('Thank you for your nomination. Our team will get in touch with you shortly.');
        setFormData({
          fullName: '',
          phoneNumber: '',
          email: '',
          instituteName: '',
          designation: '',
          experienceYears: '',
          address: '',
          opinion: '',
          awardCategory: '',
          profilePdf: null
        });
      } else {
        alert(data.message || 'Failed to submit nomination');
      }
    } catch (error) {
      alert('Error submitting nomination. Please try again.');
    }

    setErrors({});
    e.target.reset();
  };

  return (
    <section id="awards" className="section awards-section">
      <div className="container">
        <div className="awards-header">
          <h2 className="section-title">Awards by</h2>

          <div className="awards-logos">
            <div className="awards-logo-item">
              <img src="/images/ADYPU-logo.webp" alt="Ajinkya D.Y. Patil University" className="awards-partner-logo" />
              <span className="awards-logo-label">Ajinkya D.Y. Patil University</span>
            </div>
            <div className="awards-logo-divider">&amp;</div>
            <div className="awards-logo-item">
              <img src="/images/addonsi-logo.png" alt="ADDONS-i" className="awards-partner-logo" />
              <span className="awards-logo-label">ADDONS-i</span>
            </div>
          </div>
        </div>

        <div className="awards-content-grid">
          <div className="awards-left">
            <h3 className="awards-heading">Nominate yourself for Awards</h3>
            <p className="awards-tagline">Your journey is an inspiration.</p>

            <div className="awards-description">
              <p>
                Behind every successful student, there is a teacher or a leader who has given their days and nights, their Heart and Soul, to the cause of education.
              </p>
              <p>
                From overcoming challenges with limited resources, your Dedication, Patience, and Vision have shaped countless futures and strengthened our nation’s foundation.
              </p>
              <p>
                Now it’s time the world should know your story—nominate yourself for these prestigious awards and let their legacy shine.
              </p>
            </div>

            <h4 className="awards-categories-title">Award categories</h4>
            <ul className="awards-categories">
              {categories.map((cat, idx) => (
                <li key={idx} className="awards-category-item">
                  <FaCheckCircle className="awards-check" />
                  <span>{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="awards-form-card">
            <h4 className="awards-form-title">Nomination Form</h4>
            <div className="awards-note">You must register yourself for the event before nominating yourself</div>
            <form className="awards-form" onSubmit={handleSubmit}>
              <div className="awards-form-row">
                <div className="awards-form-group">
                  <label className="awards-label" htmlFor="fullName">Name</label>
                  <input
                    className={`awards-input ${errors.fullName ? 'error' : ''}`}
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                  />
                  {errors.fullName && <span className="awards-error-message">{errors.fullName}</span>}
                </div>
                <div className="awards-form-group">
                  <label className="awards-label" htmlFor="phoneNumber">Phone Number</label>
                  <input
                    className={`awards-input ${errors.phoneNumber ? 'error' : ''}`}
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    placeholder="10-digit number"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                  />
                  {errors.phoneNumber && <span className="awards-error-message">{errors.phoneNumber}</span>}
                </div>
              </div>

              <div className="awards-form-row">
                <div className="awards-form-group">
                  <label className="awards-label" htmlFor="email">Email</label>
                  <input
                    className={`awards-input ${errors.email ? 'error' : ''}`}
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  {errors.email && <span className="awards-error-message">{errors.email}</span>}
                </div>
                <div className="awards-form-group">
                  <label className="awards-label" htmlFor="instituteName">Institute Name</label>
                  <input
                    className={`awards-input ${errors.instituteName ? 'error' : ''}`}
                    type="text"
                    id="instituteName"
                    name="instituteName"
                    placeholder="Your institute"
                    value={formData.instituteName}
                    onChange={handleInputChange}
                  />
                  {errors.instituteName && <span className="awards-error-message">{errors.instituteName}</span>}
                </div>
              </div>

              <div className="awards-form-row">
                <div className="awards-form-group">
                  <label className="awards-label" htmlFor="designation">Designation</label>
                  <input
                    className={`awards-input ${errors.designation ? 'error' : ''}`}
                    type="text"
                    id="designation"
                    name="designation"
                    placeholder="e.g., Principal, Teacher"
                    value={formData.designation}
                    onChange={handleInputChange}
                  />
                  {errors.designation && <span className="awards-error-message">{errors.designation}</span>}
                </div>
                <div className="awards-form-group">
                  <label className="awards-label" htmlFor="experienceYears">Experience (years)</label>
                  <input
                    className={`awards-input ${errors.experienceYears ? 'error' : ''}`}
                    type="number"
                    id="experienceYears"
                    name="experienceYears"
                    placeholder="e.g., 10"
                    min="0"
                    step="1"
                    value={formData.experienceYears}
                    onChange={handleInputChange}
                  />
                  {errors.experienceYears && <span className="awards-error-message">{errors.experienceYears}</span>}
                </div>
              </div>

              <div className="awards-form-group">
                <label className="awards-label" htmlFor="address">Address</label>
                <textarea
                  className={`awards-textarea ${errors.address ? 'error' : ''}`}
                  id="address"
                  name="address"
                  rows="2"
                  placeholder="Your address"
                  value={formData.address}
                  onChange={handleInputChange}
                ></textarea>
                {errors.address && <span className="awards-error-message">{errors.address}</span>}
              </div>

              <div className="awards-form-group">
                <label className="awards-label" htmlFor="opinion">Your opinion on education</label>
                <textarea
                  className={`awards-textarea ${errors.opinion ? 'error' : ''}`}
                  id="opinion"
                  name="opinion"
                  rows="3"
                  placeholder="Share your thoughts..."
                  value={formData.opinion}
                  onChange={handleInputChange}
                  maxLength={500}
                  required
                ></textarea>
                {errors.opinion && <span className="awards-error-message">{errors.opinion}</span>}
              </div>

              <div className="awards-form-row">
                <div className="awards-form-group">
                  <label className="awards-label" htmlFor="awardCategory">Award Category</label>
                  <select
                    className={`awards-select ${errors.awardCategory ? 'error' : ''}`}
                    id="awardCategory"
                    name="awardCategory"
                    value={formData.awardCategory}
                    onChange={handleInputChange}
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat, idx) => (
                      <option key={idx} value={cat}>{cat}</option>
                    ))}
                  </select>
                  {errors.awardCategory && <span className="awards-error-message">{errors.awardCategory}</span>}
                </div>
                <div className="awards-form-group">
                  <label className="awards-label" htmlFor="profilePdf">Upload Profile (PDF)</label>
                  <input
                    className={`awards-input ${errors.profilePdf ? 'error' : ''}`}
                    type="file"
                    id="profilePdf"
                    name="profilePdf"
                    accept="application/pdf"
                    onChange={handleFileChange}
                  />
                  {errors.profilePdf && <span className="awards-error-message">{errors.profilePdf}</span>}
                </div>
              </div>

              <button type="submit" className="btn btn-primary awards-submit-btn">Nominate</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;


