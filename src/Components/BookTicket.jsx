

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import HomeNavigation from "./HomeNavigation";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { clearAuthAndRedirect } from "../utils/authUtils";

function BookTicket() {
  const [alertVisible, setAlertVisible] = useState(false);
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
    email: Yup.string().email("Invalid email address").required("Email is required"),
    phone: Yup.string().required("Phone is required"),
    visitOption: Yup.string().required("Please select a visit option"),
    childTicket: Yup.boolean(),
    childQuantity: Yup.number().when("childTicket", {
      is: true,
      then: (schema) => schema.required("Quantity is required").min(1),
      otherwise: (schema) => schema.notRequired()
    }),
  });
  const handleSubmit = async (values, { resetForm }) => {
    try {
      const token = localStorage.getItem("token"); // Get the JWT token from localStorage
    
      const response = await axios.post(
        "http://localhost:5000/api/booking/book", // Ensure this matches your backend route
        values,
        {
          headers: {
            Authorization: `Bearer ${token}`, // Send the JWT token if logged in
          },
        }
      );
    
      // Handle success
      alert(response.data.message); // Show success message from the backend
      resetForm(); // Reset the form
      setAlertVisible(true); // Show the alert
    } catch (error) {
      // Handle invalid/expired session (401 or 403)
      if (error.response?.status === 401 || error.response?.status === 403) {
        clearAuthAndRedirect(navigate);
        return;
      }
      // Handle other errors
      if (error.response) {
        alert(error.response.data?.message || "An error occurred.");
      } else {
        alert("An unexpected error occurred.");
      }
    }
  };
  

  return (
    <>
      <HomeNavigation />

      {alertVisible && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-md shadow-lg z-50">
          <span>Successful booking process!</span>
          <button
            onClick={() => setAlertVisible(false)}
            className="ml-4 bg-white text-green-700 px-3 py-1 rounded-md"
          >
            OK
          </button>
        </div>
      )}

      <header className="w-full">
        <div className="relative w-full">
          <img
            src="public/images/luxor-bg.avif"
            alt="Header"
            className="w-full h-80 object-cover"
          />
        </div>
      </header>

      <div className="App bg-[#f5efe0] py-10">
        <Formik
          initialValues={{
            firstName: "",
            middleName: "",
            lastName: "",
            email: "",
            phone: "",
            visitOption: "",
            childTicket: false,
            childQuantity: 1,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values }) => (
            <Form className="max-w-6xl mx-auto p-8 rounded-lg shadow-md bg-[#f5efe0]">
              <h1 className="text-4xl font-bold text-center text-yellow-600 mb-8">
                Ticket Booking
              </h1>

              <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-lg font-medium text-yellow-600">First Name</label>
                  <Field
                    type="text"
                    name="firstName"
                    className="w-full p-3 border-2 border-yellow-400 rounded-md"
                  />
                  <ErrorMessage name="firstName" component="div" className="text-red-600 text-sm" />
                </div>

                <div>
                  <label className="block text-lg font-medium text-yellow-600">Middle Name</label>
                  <Field
                    type="text"
                    name="middleName"
                    className="w-full p-3 border-2 border-yellow-400 rounded-md"
                  />
                </div>

                <div>
                  <label className="block text-lg font-medium text-yellow-600">Last Name</label>
                  <Field
                    type="text"
                    name="lastName"
                    className="w-full p-3 border-2 border-yellow-400 rounded-md"
                  />
                  <ErrorMessage name="lastName" component="div" className="text-red-600 text-sm" />
                </div>
              </div>

              <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-medium text-yellow-600">Email</label>
                  <Field
                    type="email"
                    name="email"
                    className="w-full p-3 border-2 border-yellow-400 rounded-md"
                  />
                  <ErrorMessage name="email" component="div" className="text-red-600 text-sm" />
                </div>
                <div>
                  <label className="block text-lg font-medium text-yellow-600">Phone</label>
                  <Field
                    type="tel"
                    name="phone"
                    className="w-full p-3 border-2 border-yellow-400 rounded-md"
                  />
                  <ErrorMessage name="phone" component="div" className="text-red-600 text-sm" />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-lg font-medium text-yellow-700 mb-3">
                  What do you want to visit?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {[
                    { label: "Everything", price: "$50.00" },
                    { label: "Only building 1", price: "$20.00" },
                    { label: "Only building 2", price: "$35.00" },
                  ].map(({ label, price }) => (
                    <label
                      key={label}
                      className="border border-yellow-400 text-yellow-800 rounded-md p-4 w-full cursor-pointer hover:bg-yellow-50"
                    >
                      <Field type="radio" name="visitOption" value={label} className="mr-2" />
                      {label}
                      <div className="font-semibold text-yellow-600">{price}</div>
                    </label>
                  ))}
                </div>
                <ErrorMessage name="visitOption" component="div" className="text-red-600 text-sm mt-1" />
              </div>

              <div className="mb-6 p-6 bg-yellow-50 rounded-md">
                <h2 className="text-xl font-bold text-yellow-600 mb-4">Child Ticket Option</h2>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-lg font-semibold text-gray-800">
                    <Field type="checkbox" name="childTicket" className="mr-2" />
                    Child
                  </label>
                  <div className="text-lg font-semibold text-gray-800">$5.00</div>
                </div>

                {values.childTicket && (
                  <div className="mt-2">
                    <label className="text-lg font-medium text-gray-700 block mb-2">Quantity</label>
                    <Field as="select" name="childQuantity" className="w-1/3 p-2 border border-gray-300 rounded-md">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </Field>
                    <ErrorMessage name="childQuantity" component="div" className="text-red-600 text-sm mt-1" />
                  </div>
                )}
              </div>

              <div className="flex justify-end mt-6">
                <button
                  type="submit"
                  className="px-4 py-2 bg-yellow-600 text-white font-bold rounded-md hover:bg-yellow-700"
                >
                  Submit
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
}

export default BookTicket;
