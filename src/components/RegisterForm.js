import React, { useState } from "react";
import "./RegisterForm.css";
import { API_ROUTES } from "../config/api";
// Payment Success Modal Component
const PaymentSuccessModal = ({ isOpen, onClose, paymentDetails, formData }) => {
  
  if (!isOpen) return null;
  
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-title">Payment Successful!</h2>
        <p className="modal-subtitle">Thank you for registering for Edu-Con Tech 2025</p>
        
        <div className="registration-summary">
          <h3>Registration Summary</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="label">Name:</span>
              <span className="value">{formData?.fullName || 'N/A'}</span>
            </div>
            <div className="summary-item">
              <span className="label">Email:</span>
              <span className="value">{formData?.email || 'N/A'}</span>
            </div>
            <div className="summary-item">
              <span className="label">Institute:</span>
              <span className="value">{formData?.instituteName || 'N/A'}</span>
            </div>
          </div>
        </div>
        
        <div className="payment-details">
          <h3>Payment Details</h3>
          <div className="payment-grid">
            <div className="payment-item">
              <span className="label">Transaction ID:</span>
              <span className="value">{paymentDetails?.transactionId || 'N/A'}</span>
            </div>
            <div className="payment-item">
              <span className="label">Amount:</span>
              <span className="value">₹{paymentDetails?.amount || 'N/A'}</span>
            </div>
            <div className="payment-item">
              <span className="label">Date:</span>
              <span className="value">{new Date().toLocaleDateString('en-IN')}</span>
            </div>
            <div className="payment-item">
              <span className="label">Time:</span>
              <span className="value">{new Date().toLocaleTimeString('en-IN')}</span>
            </div>
          </div>
        </div>
        
        <div className="modal-actions">
          <button onClick={onClose} className="close-button">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

function loadScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    alternatePhone: "",
    instituteName: "",
    designation: "",
    subjects: [],
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [modalFormData, setModalFormData] = useState(null); // Store form data for modal

  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  const subjectOptions = [
    { value: "physics", label: "Physics" },
    { value: "chemistry", label: "Chemistry" },
    { value: "mathematics", label: "Mathematics" },
    { value: "biology", label: "Biology" },
    { value: "all", label: "All Subjects (PCMB)" }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubjectChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      if (value === "all") {
        setFormData(prev => ({
          ...prev,
          subjects: ["physics", "chemistry", "mathematics", "biology"]
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          subjects: [...prev.subjects, value]
        }));
      }
    } else {
      if (value === "all") {
        setFormData(prev => ({
          ...prev,
          subjects: []
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          subjects: prev.subjects.filter(subject => subject !== value)
        }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Please enter a valid 10-digit phone number";
    }

    if (formData.alternatePhone.trim() && !/^\d{10}$/.test(formData.alternatePhone)) {
      newErrors.alternatePhone = "Please enter a valid 10-digit phone number";
    }

    if (!formData.instituteName.trim()) {
      newErrors.instituteName = "Institute/Coaching class name is required";
    }

    if (!formData.designation.trim()) {
      newErrors.designation = "Designation is required";
    }

    if (formData.subjects.length === 0) {
      newErrors.subjects = "Please select at least one subject";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.state) {
      newErrors.state = "State is required";
    }

    if (formData.pincode.trim() && !/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Please enter a valid 6-digit pincode";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return; 
     setLoading(true);
    try {
      // 1. Submit registration + get Razorpay order
      const res = await fetch(API_ROUTES.EVENT_REGISTER, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (!data || !data.orderId) {
        alert(data.message);
        return;
      }

      // 2. Load Razorpay
      const loaded = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
      if (!loaded) {
        alert("Razorpay SDK failed to load. Are you online?");
        return;
      }

      // 3. Open Razorpay Checkout
      const options = {
        key: data.key, // Replace with actual Razorpay key
        amount: data.amount,
        currency: data.currency,
        name: "Edu-Con Tech 2025",
        description: "Conference Registration",
        order_id: data.orderId,
        callback_url: API_ROUTES.PAYMENT_CALLBACK, // server verifies
        prefill: {
          name: formData.fullName,
          email: formData.email,
          contact: formData.phoneNumber
        },
        theme: { color: "#3399cc" },
        handler: function (response) {
          // Show loading state
          setLoading(true);
          
          fetch(API_ROUTES.VERIFY_PAYMENT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            })
          }).then(res => res.json())
                         .then(data => {
               if (data.status === 'ok') {
                 const formDataForModal = { ...formData };
                 setModalFormData(formDataForModal);                 
                 
                 setPaymentDetails({
                   transactionId: response.razorpay_payment_id,
                   amount: data.amount || 500, // Default amount if not provided
                   date: new Date().toISOString()
                 });
                 
                 setShowSuccessModal(true);
                 
                 setFormData({
                   fullName: "",
                   email: "",
                   phoneNumber: "",
                   alternatePhone: "",
                   instituteName: "",
                   designation: "",
                   subjects: [],
                   address: "",
                   city: "",
                   state: "",
                   pincode: ""
                 });
                 
                 setErrors({});
               } else {
                 alert('Payment verification failed: ' + (data.message || 'Unknown error'));
               }
             }).catch(error => {
               alert('Error verifying payment. Please contact support.');
             }).finally(() => {
               setLoading(false);
             });
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-form-container">
      <div className="register-form-card">
        <div className="form-header">
          <h1 className="form-title">Conference Registration</h1>
          <p className="form-subtitle">Join us for the Edu-Con Tech 2025 Conference</p>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          {/* Personal Information Section */}
          <div className="form-section">
            <h2 className="section-title">1. Personal Information</h2>
            
            <div className="form-group">
              <label htmlFor="fullName" className="form-label">
                Full Name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                className={`form-input ${errors.fullName ? 'error' : ''}`}
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address <span className="required">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email address"
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phoneNumber" className="form-label">
                  Phone Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  className={`form-input ${errors.phoneNumber ? 'error' : ''}`}
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                />
                {errors.phoneNumber && <span className="error-message">{errors.phoneNumber}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="alternatePhone" className="form-label">
                  Alternate Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  id="alternatePhone"
                  name="alternatePhone"
                  className={`form-input ${errors.alternatePhone ? 'error' : ''}`}
                  value={formData.alternatePhone}
                  onChange={handleInputChange}
                  placeholder="Enter alternate number (optional)"
                />
                {errors.alternatePhone && <span className="error-message">{errors.alternatePhone}</span>}
              </div>
            </div>
          </div>

          {/* Business/Institute Details Section */}
          <div className="form-section">
            <h2 className="section-title">2. Business / Institute Details</h2>
            
            <div className="form-group">
              <label htmlFor="instituteName" className="form-label">
                Institute / Coaching Class Name <span className="required">*</span>
              </label>
              <input
                type="text"
                id="instituteName"
                name="instituteName"
                className={`form-input ${errors.instituteName ? 'error' : ''}`}
                value={formData.instituteName}
                onChange={handleInputChange}
                placeholder="Enter your institute or coaching class name"
              />
              {errors.instituteName && <span className="error-message">{errors.instituteName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="designation" className="form-label">
                Designation <span className="required">*</span>
              </label>
              <input
                type="text"
                id="designation"
                name="designation"
                className={`form-input ${errors.designation ? 'error' : ''}`}
                value={formData.designation}
                onChange={handleInputChange}
                placeholder="Owner, Teacher, etc."
              />
              {errors.designation && <span className="error-message">{errors.designation}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Subjects They Teach <span className="required">*</span>
              </label>
              <div className="checkbox-group">
                {subjectOptions.map((subject) => (
                  <label key={subject.value} className="checkbox-item">
                    <input
                      type="checkbox"
                      value={subject.value}
                      checked={formData.subjects.includes(subject.value)}
                      onChange={handleSubjectChange}
                      className="checkbox-input"
                    />
                    <span className="checkbox-label">{subject.label}</span>
                  </label>
                ))}
              </div>
              {errors.subjects && <span className="error-message">{errors.subjects}</span>}
            </div>
          </div>

          {/* Location Details Section */}
          <div className="form-section">
            <h2 className="section-title">3. Location Details</h2>
            
            <div className="form-group">
              <label htmlFor="address" className="form-label">
                Full Address <span className="required">*</span>
              </label>
              <textarea
                id="address"
                name="address"
                className={`form-textarea ${errors.address ? 'error' : ''}`}
                value={formData.address}
                onChange={handleInputChange}
                rows="3"
                placeholder="Enter your complete address"
              ></textarea>
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city" className="form-label">
                  City <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  className={`form-input ${errors.city ? 'error' : ''}`}
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Enter your city"
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="state" className="form-label">
                  State <span className="required">*</span>
                </label>
                <select
                  id="state"
                  name="state"
                  className={`form-select ${errors.state ? 'error' : ''}`}
                  value={formData.state}
                  onChange={handleInputChange}
                >
                  <option value="">Select your state</option>
                  {states.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
                {errors.state && <span className="error-message">{errors.state}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="pincode" className="form-label">
                Pincode
              </label>
              <input
                type="text"
                id="pincode"
                name="pincode"
                className={`form-input ${errors.pincode ? 'error' : ''}`}
                value={formData.pincode}
                onChange={handleInputChange}
                placeholder="Enter your pincode (optional)"
                maxLength="6"
              />
              {errors.pincode && <span className="error-message">{errors.pincode}</span>}
            </div>
          </div>

          {/* Submit Button */}
          <div className="form-section">
            <button type="submit" className="submit-button">
              {loading ? "Processing..." : "Submit & Pay"}
            </button>
          </div>
        </form>
      </div>

             <PaymentSuccessModal
         isOpen={showSuccessModal}
         onClose={() => {
           setShowSuccessModal(false);
           setModalFormData(null); // Clear stored form data
           setPaymentDetails(null); // Clear payment details
         }}
         paymentDetails={paymentDetails}
         formData={modalFormData || formData}
       />
    </div>
  );
}
