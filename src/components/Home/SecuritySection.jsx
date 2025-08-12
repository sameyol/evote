// src/components/SecuritySection.js
import React from "react";
import { RiShieldCheckLine } from "react-icons/ri";

function SecuritySection() {
  return (
    <section id="security" className="bg-gray-100 py-16 md:py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-blue-800 mb-12 md:mb-16">
          Unwavering Security and Transparency
        </h2>
        <div className="max-w-3xl mx-auto text-left">
          <p className="text-base sm:text-lg text-gray-700 mb-6 leading-relaxed">
            At <strong className="text-blue-800">e-VoteNigeria</strong>, we
            prioritize the integrity of your vote above all else. Our system is
            built with state-of-the-art security measures to ensure every vote
            is counted accurately and anonymously.
          </p>
          <ul className="bg-white p-6 sm:p-8 rounded-lg shadow-lg border border-gray-200 mb-8 space-y-4">
            <li className="flex items-start text-gray-700 text-sm sm:text-base">
              <RiShieldCheckLine className="text-green-500 text-xl sm:text-2xl mr-3 mt-1 flex-shrink-0" />
              <div>
                <strong className="text-blue-700">
                  Blockchain Technology:
                </strong>{" "}
                Each vote is recorded as an immutable transaction on a secure
                blockchain, making it impossible to alter or delete.
              </div>
            </li>
            <li className="flex items-start text-gray-700 text-sm sm:text-base">
              <RiShieldCheckLine className="text-green-500 text-xl sm:text-2xl mr-3 mt-1 flex-shrink-0" />
              <div>
                <strong className="text-blue-700">
                  End-to-End Encryption:
                </strong>{" "}
                Your personal data and vote are encrypted from your device to
                our servers, ensuring privacy.
              </div>
            </li>
            <li className="flex items-start text-gray-700 text-sm sm:text-base">
              <RiShieldCheckLine className="text-green-500 text-xl sm:text-2xl mr-3 mt-1 flex-shrink-0" />
              <div>
                <strong className="text-blue-700">
                  Multi-Factor Authentication:
                </strong>{" "}
                Robust authentication processes protect your account from
                unauthorized access.
              </div>
            </li>
            <li className="flex items-start text-gray-700 text-sm sm:text-base">
              <RiShieldCheckLine className="text-green-500 text-xl sm:text-2xl mr-3 mt-1 flex-shrink-0" />
              <div>
                <strong className="text-blue-700">Independent Audits:</strong>{" "}
                Our system undergoes regular security audits by independent
                cybersecurity firms.
              </div>
            </li>
            <li className="flex items-start text-gray-700 text-sm sm:text-base">
              <RiShieldCheckLine className="text-green-500 text-xl sm:text-2xl mr-3 mt-1 flex-shrink-0" />
              <div>
                <strong className="text-blue-700">
                  Transparent Audit Trails:
                </strong>{" "}
                While votes remain anonymous, the system provides transparent,
                verifiable audit trails for election observers.
              </div>
            </li>
          </ul>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
            Your trust is our foundation. We are committed to a fair and secure
            democratic process for all Nigerians.
          </p>
        </div>
      </div>
    </section>
  );
}

export default SecuritySection;
