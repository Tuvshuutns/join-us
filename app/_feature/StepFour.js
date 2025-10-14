"use client";
import Image from "next/image";

export const StepFour = () => {
  return (
    <div className="container4">
      <div className="header">
        <Image
          className="logo"
          src="/pine.svg"
          alt="Join Us logo"
          width={64}
          height={64}
          priority
        />
        <h1>You&apos;re All Set 🔥</h1>
        <p>We have received your submission. Thank you!</p>
      </div>
    </div>
  );
};
