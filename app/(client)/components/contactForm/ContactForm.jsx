"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import styles from "./contactForm.module.css";

const schema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),
  message: yup.string().required("Message is required"),
  services: yup.string().required("Please select a service"),
});

const services = {
  wasteManagement: [
    "Waste Management Consultancy Services",
    "Thermal Destruction",
    "Asbestos Decontamination/Removal",
    "Wastewater Treatment",
    "E-Waste Processing",
    "Thermal Recovery Process",
  ],
  industrialCleaning: [
    "FPSO Desludging",
    "Tank and Vessel Cleaning",
    "Heat Exchanger Cleaning & Repair",
    "Chiller and Boiler",
    "Jetting and Surface Preparation",
    "Pipe and Drainage Cleaning",
  ],
};

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/sendEmail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setShowPopup(true);
        reset(); // Clear form fields after successful submission
        setTimeout(() => setShowPopup(false), 3000); // Auto-hide popup after 3 seconds
      } else {
        alert("Failed to send your message. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
    

      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>

          {/* Popup Notification */}
      {showPopup && (
        <div className={styles.popup}>
          <p>Message sent successfully!</p>
        </div>
      )}
        <div className={styles.row}>
          <div className={styles.inputGroup}>
            <label htmlFor="firstName">First name</label>
            <input
              className={styles.input}
              id="firstName"
              type="text"
              {...register("firstName")}
              placeholder="Enter your first name"
            />
            {errors.firstName && (
              <p className={styles.error}>{errors.firstName.message}</p>
            )}
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="lastName">Last name</label>
            <input
              className={styles.input}
              id="lastName"
              type="text"
              {...register("lastName")}
              placeholder="Enter your last name"
            />
            {errors.lastName && (
              <p className={styles.error}>{errors.lastName.message}</p>
            )}
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="email">Email address</label>
          <input
            className={styles.input}
            id="email"
            type="email"
            {...register("email")}
            placeholder="Enter your email address"
          />
          {errors.email && (
            <p className={styles.error}>{errors.email.message}</p>
          )}
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="services">Select Service</label>
          <select
            id="services"
            className={styles.select}
            {...register("services")}
            defaultValue=""
          >
            <option value="" disabled>
              Select a service
            </option>
            <optgroup label="Waste Management Services">
              {services.wasteManagement.map((service, index) => (
                <option key={`waste-${index}`} value={service}>
                  {service}
                </option>
              ))}
            </optgroup>
            <optgroup label="Industrial Cleaning Services">
              {services.industrialCleaning.map((service, index) => (
                <option key={`cleaning-${index}`} value={service}>
                  {service}
                </option>
              ))}
            </optgroup>
          </select>
          {errors.services && (
            <p className={styles.error}>{errors.services.message}</p>
          )}
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            {...register("message")}
            placeholder="Write a message"
            rows="5"
            className={styles.textarea}
          />
          {errors.message && (
            <p className={styles.error}>{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          disabled={isSubmitting}
        >
          {isSubmitting ? <span className={styles.spinner}></span> : "Send message"}
        </button>
      </form>
    </>
  );
};

export default ContactForm;
