"use client";
import { StepFour } from "./_feature/StepFour";
import { StepOne } from "./_feature/StepOne";
import { StepThree } from "./_feature/StepThree";
import { StepTwo } from "./_feature/StepTwo";

import "./index.css";
import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState(1);
  const handleNextStep = () => {
    setStep((prev) => Math.min(prev + 1, 4));
  };
  const handleBackStep = () => {
    setStep((prev) => (prev > 1 ? prev - 1 : prev));
  };
  return (
    <>
      {step === 1 && <StepOne handleNextStep={handleNextStep} />}
      {step === 2 && (
        <StepTwo
          handleNextStep={handleNextStep}
          handleBackStep={handleBackStep}
        />
      )}
      {step === 3 && (
        <StepThree
          handleNextStep={handleNextStep}
          handleBackStep={handleBackStep}
        />
      )}

      {step === 4 && <StepFour />}
    </>
  );
}
