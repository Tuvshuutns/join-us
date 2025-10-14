"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";

export const StepThree = ({ handleNextStep, handleBackStep }) => {
  const dateRef = useRef(null);
  const fileRef = useRef(null);
  const continueBtnRef = useRef(null);

  const [formData, setFormData] = useState({
    dateOfBirth: "",
    profileImage: null,
  });

  const [errors, setErrors] = useState({
    dateOfBirth: "",
    profileImage: "",
  });

  const [preview, setPreview] = useState(null);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        profileImage: file,
      }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = "Please select a date.";
    }

    if (!formData.profileImage) {
      newErrors.profileImage = "Image cannot be blank";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  useEffect(() => {
    const savedData = localStorage.getItem("formData");
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        if (parsed && typeof parsed === "object") {
          setFormData((prev) => ({ ...prev, ...parsed }));
        }
      } catch (error) {
        console.error("Failed to parse saved form data", error);
      }
    }
  }, []);

  useEffect(() => {
    const savedData = localStorage.getItem("preview");
    if (savedData) {
      try {
        setPreview(JSON.parse(savedData));
      } catch (error) {
        console.error("Failed to parse saved preview data", error);
      }
    }
  }, []);

  const handleContinue = () => {
    if (validateForm()) {
      localStorage.setItem("formData", JSON.stringify(formData));
      localStorage.setItem("preview", JSON.stringify(preview));
      handleNextStep();
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <Image
            className="logo"
            src="/pine.svg"
            alt="Join Us logo"
            width={64}
            height={64}
            priority
          />
          <h1>Join Us! 😎</h1>
          <p>Please provide all current information accurately.</p>
        </div>

        <div className="form">
          <p>
            Date of Birth <span className="required">*</span>
          </p>
          <input
            ref={dateRef}
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => handleChange("dateOfBirth", e.target.value)}
            className={errors.dateOfBirth ? "error" : "form-input"}
          />
          {errors.dateOfBirth && (
            <p className="error-message">{errors.dateOfBirth}</p>
          )}
          <p>
            Profile Image <span className="required">*</span>
          </p>
          <div className="s">
            <div className="file">
              <input
                className="filePic"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
              />
              {preview ? (
                <Image
                  src={preview}
                  alt="Profile preview"
                  className="preview"
                  width={128}
                  height={128}
                  unoptimized
                />
              ) : (
                <div className="fileContent">
                  <div className="fileContentpic">
                    <Image
                      src="/pic.png"
                      alt="Placeholder upload icon"
                      width={48}
                      height={48}
                    />
                  </div>
                  <p>Add Image</p>
                </div>
              )}
            </div>
          </div>

          {errors.profileImage && (
            <p className="error-message">{errors.profileImage}</p>
          )}
        </div>
      </div>

      <div className="buttons">
        <button className="Back" onClick={handleBackStep}>
          <Image
            src="/Vector1.png"
            alt="Previous step arrow"
            width={16}
            height={16}
          />{" "}
          Back
        </button>
        <button
          ref={continueBtnRef}
          className="Continue"
          onClick={handleContinue}
        >
          Submit 3/3{" "}
          <Image
            src="/Vector.png"
            alt="Submit arrow"
            width={16}
            height={16}
          />
        </button>
      </div>
    </div>
  );
};
