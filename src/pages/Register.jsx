import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// Adjust path as needed for your AuthContext
import { useAuth } from "../context/AuthContext";

/**
 * Register Component
 *
 * This component provides a user registration form with client-side validation
 * using Formik and Yup. It handles user registration by sending data to a backend API,
 * checks for existing voter card numbers, and automatically logs in the user upon
 * successful registration. It also provides visual feedback using react-toastify.
 */
const Register = () => {
  const navigate = useNavigate();
  // Destructure login from the useAuth hook provided by your AuthContext
  const { login } = useAuth();
  const API_URL = import.meta.env.VITE_API_URL; // Get API base URL from environment variables

  // Initial values for the registration form fields
  const initialValues = {
    fullName: '',
    email: '',
    voterCardNumber: '',
    password: '',
    confirmPassword: ''
  };

  // Validation schema for the registration form using Yup
  const validationSchema = Yup.object({
    fullName: Yup.string()
      .min(2, "Full Name must be at least 2 characters")
      .max(50, "Full Name must not exceed 50 characters")
      .required("Full Name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    voterCardNumber: Yup.string()
      .length(20, "Voter Card Number must be exactly 20 characters")
      .matches(/^[a-zA-Z0-9]+$/, "Only letters and numbers allowed")
      .required("Voter Card Number is required"),
    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .matches(/[0-9]/, "Password must contain a number")
      .matches(/[a-z]/, "Password must contain a lowercase letter")
      .matches(/[A-Z]/, "Password must contain an uppercase letter")
      .matches(/[^\w]/, "Password must contain a symbol") // Matches any non-word character (symbol)
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match") // Ensures confirmPassword matches password
      .required("Confirm Password is required"),
  });

  /**
   * Handles the form submission.
   *
   * @param {object} values - The form values (fullName, email, voterCardNumber, password, confirmPassword).
   * @param {object} formikBag - Formik's helper bag, including setSubmitting.
   */
  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      // Step 1: Check if the voter card number is already registered
      const checkRes = await axios.post(`${API_URL}/auth/check-voter-card`, {
        voterCardNumber: values.voterCardNumber
      });

      // If voter card number exists, show an error and stop submission
      if (checkRes?.data?.exists) {
        toast.error("Voter Card Number already registered.");
        return; // Stop execution
      }

      // Step 2: Register the new user
      await axios.post(`${API_URL}/auth/register`, values);
      toast.success("Registration successful! Logging you in...");

      // Introduce a small delay to allow the user to see the success message
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Step 3: Automatically log in the newly registered user
      const loginRes = await axios.post(`${API_URL}/auth/login`, {
        email: values.email,
        password: values.password
      });

      // The loginRes.data should contain the 'user' and 'token' properties,
      // which is the 'data' object your AuthProvider's login function expects.
      const authData = loginRes.data;
      login(authData); // Pass the entire data object to the context's login function

      // Safely access user.fullName from the authData.user object for the toast message
      toast.success(`Welcome, ${authData.user?.fullName || 'User'}!`); // Greet the user
      setTimeout(() => navigate("/dashboard"), 2000); // Redirect to dashboard after a short delay
    } catch (err) {
      // Log the error for debugging purposes
      console.error("Registration error:", err);
      // Display a user-friendly error message
      toast.error(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      // Ensure submitting state is reset regardless of success or failure
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-100 font-inter">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Register</h2>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-5">
              {/* Full Name Field */}
              <div>
                <label htmlFor="fullName" className="block mb-1 text-sm font-medium text-gray-700">Full Name</label>
                <Field
                  type="text"
                  id="fullName"
                  name="fullName"
                  autoComplete="name"
                  className="w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
                  placeholder="John Doe"
                />
                <ErrorMessage name="fullName" component="div" className="text-red-600 text-sm mt-1" />
              </div>

              {/* Email Address Field */}
              <div>
                <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">Email Address</label>
                <Field
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  className="w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
                  placeholder="you@example.com"
                />
                <ErrorMessage name="email" component="div" className="text-red-600 text-sm mt-1" />
              </div>

              {/* Voter Card Number Field */}
              <div>
                <label htmlFor="voterCardNumber" className="block mb-1 text-sm font-medium text-gray-700">Voter Card Number</label>
                <Field
                  type="text"
                  id="voterCardNumber"
                  name="voterCardNumber"
                  autoComplete="off" // Turn off browser autocomplete for this sensitive field
                  className="w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
                  placeholder="20-character alphanumeric"
                />
                <ErrorMessage name="voterCardNumber" component="div" className="text-red-600 text-sm mt-1" />
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-700">Password</label>
                <Field
                  type="password"
                  id="password"
                  name="password"
                  autoComplete="new-password" // Suggests browser to offer a new password
                  className="w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
                  placeholder="********"
                />
                <ErrorMessage name="password" component="div" className="text-red-600 text-sm mt-1" />
              </div>

              {/* Confirm Password Field */}
              <div>
                <label htmlFor="confirmPassword" className="block mb-1 text-sm font-medium text-gray-700">Confirm Password</label>
                <Field
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  autoComplete="new-password" // Suggests browser to offer a new password
                  className="w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
                  placeholder="********"
                />
                <ErrorMessage name="confirmPassword" component="div" className="text-red-600 text-sm mt-1" />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting} // Disable button while submitting
                className="w-full py-2 px-4 text-white bg-blue-600 hover:bg-blue-700 rounded-md font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150 ease-in-out"
              >
                {isSubmitting ? "Registering..." : "Register"}
              </button>

              {/* Footer with Login Link */}
              <div className="text-center mt-4 text-sm text-gray-600">
                Already have an account?{" "}
                <Link to="/login" className="text-blue-600 hover:text-blue-500 font-medium hover:underline">
                  Login
                </Link>
              </div>
            </Form>
          )}
        </Formik>

        {/* ToastContainer for displaying notifications */}
        <ToastContainer position="top-right" autoClose={4000} hideProgressBar newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
      </div>
    </div>
  );
};

export default Register;
