'use client';

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import styles from "./style.module.css";
import Image from "next/image";

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),
  phone: yup
    .string()
    .matches(/^[0-9]+$/, "Phone number must contain only numbers")
    .min(10, "Phone number must be at least 10 digits")
    .required("Phone number is required"),
  service: yup.string().required("Please select a service"),
  allianceObjective: yup
    .string()
    .max(200, "Maximum 200 characters")
    .required("Alliance objective is required"),
});

const services = [
  "Joint Venture Partnership",
  "Investment in initiates",
  "Merger",
  "Acquisition",
  "Others",
];

const AllianceForm = () => {
  const [country, setCountry] = useState(null);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    // Handle form submission
  };

  return (
    <>
      {/* Show select country section by default */}
      {!country && (
        <div className={styles.selectCountry}>
          <h3>Fill in the form to send us a message</h3>
          <p>Select location</p>
          <div className={styles.countries}>
            <div 
              className={styles.country} 
              onClick={() => setCountry("NG")}
            >
              <div className={styles.countryImage}>
                <Image src='/images/Nigeria-Career-flag.jpg' fill alt="Nigeria Flag"/>
              </div>
              <p>Nigeria</p>
            </div>
            <div 
              className={styles.country} 
              onClick={() => setCountry("UG")}
            >
              <div className={styles.countryImage}>
                <Image src='/images/Uganda-Career-flag.jpg' fill alt="Uganda Flag"/>
              </div>
              <p>Uganda</p>
            </div>
          </div>
        </div>
      )}

      {/* Show the form only when a country is selected */}
      {(country === "NG" || country === "UG") && (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>

        <div onClick={() => setCountry(null)}  className={styles.back}> Go back</div>
          <div className={styles.inputGroup}>
            <label htmlFor="name">Name</label>
            <input
              className={styles.input}
              id="name"
              type="text"
              {...register("name")}
              placeholder="Enter your name"
            />
            {errors.name && <p className={styles.error}>{errors.name.message}</p>}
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
            {errors.email && <p className={styles.error}>{errors.email.message}</p>}
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="phone">Phone</label>
            <input
              className={styles.input}
              id="phone"
              type="tel"
              {...register("phone")}
              placeholder="Enter your phone number"
            />
            {errors.phone && <p className={styles.error}>{errors.phone.message}</p>}
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="service">Service Offered</label>
            <select
              id="service"
              className={styles.select}
              {...register("service")}
              defaultValue=""
            >
              <option value="" disabled>Select a service</option>
              {services.map((service, index) => (
                <option key={`service-${index}`} value={service}>
                  {service}
                </option>
              ))}
            </select>
            {errors.service && <p className={styles.error}>{errors.service.message}</p>}
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="allianceObjective">Alliance Objective and Introduction</label>
            <textarea
              id="allianceObjective"
              {...register("allianceObjective")}
              placeholder="Write message here. (max 200 characters)"
              rows="5"
              maxLength="200"
              className={styles.textarea}
            />
            {errors.allianceObjective && <p className={styles.error}>{errors.allianceObjective.message}</p>}
          </div>

          <button type="submit" className={styles.submitButton}>
            Submit
          </button>
        </form>
      )}
    </>
  );
};

export default AllianceForm;
