// src/components/HowItWorksSection.js
import React from "react";

function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      title: "Register Your Account",
      description:
        "Sign up and verify your identity securely online to become a registered voter.",
      icon: "📝",
    },
    {
      number: 2,
      title: "Browse Candidates",
      description:
        "Explore profiles of all candidates and their party manifestos.",
      icon: "🔎",
    },
    {
      number: 3,
      title: "Cast Your Vote",
      description:
        "Log in on election day and securely cast your vote for your chosen candidates.",
      icon: "🗳️",
    },
    {
      number: 4,
      title: "View Results",
      description:
        "Track election results in real-time as votes are counted and verified.",
      icon: "📈",
    },
  ];

  return (
    <section id="how-it-works" className="bg-white py-16 md:py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-blue-800 mb-12 md:mb-16">
          How It Works
        </h2>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
          {steps.map((step) => (
            <div
              className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-md w-full sm:w-5/12 lg:w-1/4 max-w-sm flex flex-col items-center text-center transform hover:shadow-lg transition-all duration-300"
              key={step.number}
            >
              <div className="bg-blue-600 text-white w-14 h-14 sm:w-16 sm:h-16 rounded-full flex justify-center items-center text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 shadow-md">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold text-blue-700 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
