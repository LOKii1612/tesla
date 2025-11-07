import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion'; // Framer Motion remains for animations
import './UserForm.css';

// --- ZOD VALIDATION SCHEMA ---
const userSchema = z.object({
  firstName: z.string().min(2, { message: "First name is required." }),
  lastName: z.string().min(2, { message: "Last name is required." }),
  email: z.string().email({ message: "A valid email is required." }),
  phone: z.string().regex(/^(\+?\d{1,3})?[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/, { message: "Invalid phone number." }),
  modelInterest: z.string().min(1, { message: "Please select a model." }),
  termsAccepted: z.boolean().refine(val => val === true, { message: "You must accept the terms." }),
});

const UserForm = () => {
  const [isSubmittedSuccessfully, setIsSubmittedSuccessfully] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isDirty },
    reset
  } = useForm({
    resolver: zodResolver(userSchema),
    mode: 'onChange',
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Use the correctly configured API endpoint
      await axios.post('http://localhost:5000/api/users', data); 
      setIsSubmittedSuccessfully(true);
      reset();
    } catch (error) {
      console.error('Submission error:', error);
      alert(`Submission failed: ${error.response?.data?.message || error.message}. Check console for details.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsSubmittedSuccessfully(false);
    reset();
  };

  return (
    <div className="form-page-wrapper">
      <AnimatePresence mode="wait">
        {isSubmittedSuccessfully ? (
          // --- Success Message ---
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="form-container form-success-message"
          >
            <h2 className="success-icon-header">
              <span className="success-checkmark">✅</span> Success!
            </h2>
            <p className="form-subtitle">
              Your details have been successfully stored. A Tesla representative will contact you shortly.
            </p>
            <button
              onClick={resetForm}
              className="submit-button reset-button"
            >
              Submit Another Consultation
            </button>
          </motion.div>
        ) : (
          // --- Main Form ---
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="form-container"
          >
            <h2>Schedule a Consultation</h2>
            <p className="form-subtitle">
              Secure your spot and learn more about Tesla products.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="tesla-form">
              {/* First & Last Name */}
              <div className="form-row">
                <div className="input-group">
                  <input
                    type="text"
                    placeholder="First Name *"
                    {...register('firstName')}
                    className={errors.firstName ? 'input-error' : ''}
                  />
                  {errors.firstName && <p className="error-message">{errors.firstName.message}</p>}
                </div>

                <div className="input-group">
                  <input
                    type="text"
                    placeholder="Last Name *"
                    {...register('lastName')}
                    className={errors.lastName ? 'input-error' : ''}
                  />
                  {errors.lastName && <p className="error-message">{errors.lastName.message}</p>}
                </div>
              </div>

              {/* Email */}
              <div className="form-row">
                <div className="input-group full-width">
                  <input
                    type="email"
                    placeholder="Email *"
                    {...register('email')}
                    className={errors.email ? 'input-error' : ''}
                  />
                  {errors.email && <p className="error-message">{errors.email.message}</p>}
                </div>
              </div>

              {/* Phone Number */}
              <div className="form-row">
                <div className="input-group full-width">
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    {...register('phone')}
                    className={errors.phone ? 'input-error' : ''}
                  />
                  {errors.phone && <p className="error-message">{errors.phone.message}</p>}
                </div>
              </div>

              {/* Model Select */}
              <div className="form-row">
                <div className="input-group full-width">
                  <select
                    {...register('modelInterest')}
                    className={errors.modelInterest ? 'input-error' : ''}
                  >
                    <option value="">Interested In *</option>
                    <option value="ModelS">Model S</option>
                    <option value="Model3">Model 3</option>
                    <option value="ModelY">Model Y</option>
                    <option value="SolarRoof">Solar Roof</option>
                    <option value="Powerwall">Powerwall</option>
                  </select>
                  {errors.modelInterest && <p className="error-message">{errors.modelInterest.message}</p>}
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="form-row form-checkbox">
                <input
                  type="checkbox"
                  id="terms"
                  {...register('termsAccepted')}
                />
                <label htmlFor="terms" className="checkbox-label">
                  I agree to the Tesla <a href="/#" target="_blank">Privacy Policy</a> and <a href="/#" target="_blank">Terms of Use</a>. *
                </label>
              </div>
              {errors.termsAccepted && <p className="error-message checkbox-error">{errors.termsAccepted.message}</p>}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isValid || isSubmitting || !isDirty}
                className="submit-button"
              >
                {isSubmitting ? 'Submitting...' : 'Request Consultation'}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserForm;