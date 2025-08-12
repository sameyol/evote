// src/components/FeaturesSection.js
import React from "react";
import {
  BiUserCheck,
  BiLockAlt,
  BiBarChartAlt2,
  BiMobile,
} from "react-icons/bi";

function FeaturesSection() {
  const features = [
    {
      icon: <BiUserCheck className="text-5xl text-blue-600 mb-4" />,
      title: "Easy Registration",
      description:
        "Streamlined online process to register your voter details in minutes.",
    },
    {
      icon: <BiLockAlt className="text-5xl text-blue-600 mb-4" />,
      title: "Secure Voting",
      description:
        "Leveraging robust encryption and distributed ledger for tamper-proof and auditable votes.",
    },
    {
      icon: <BiBarChartAlt2 className="text-5xl text-blue-600 mb-4" />,
      title: "Real-time Results",
      description:
        "Access live updates and transparent election results as they come in.",
    },
    {
      icon: <BiMobile className="text-5xl text-blue-600 mb-4" />,
      title: "Anywhere, Anytime",
      description:
        "Vote from the comfort of your home or on the go, using any device.",
    },
  ];

  return (
    <section id="features" className="bg-gray-100 py-16 md:py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-blue-800 mb-12 md:mb-16">
          Why e-VoteNigeria?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              className="bg-white p-6 sm:p-8 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
              key={index}
            >
              {feature.icon}
              <h3 className="text-xl font-semibold text-blue-700 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
