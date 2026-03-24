

import { useNavigate } from "react-router-dom";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios"; 
import HomeNavigation from "./HomeNavigation";

function SignupForm() {
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    username: Yup.string().required("Username is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });


  const handleSubmit = (values) => {
    console.log("Submitting data:", values); // Log the data before sending it
  
    axios.post("http://localhost:5000/api/auth/register", values)
      .then((response) => {
        console.log('Registration successful:', response.data);
        alert("Account created successfully!");
        navigate("/login");
      })
      .catch((error) => {
        console.error("Error during signup:", error.response?.data || error.message);
        alert("Signup failed. Please check the form and try again.");
      });
  };
  


  return (
    <>
      <HomeNavigation />

      <div className="flex items-center justify-center min-h-screen bg-[#f5efe0]">
        <div className="bg-white p-10 rounded-lg shadow-lg w-[400px] h-[600px] flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
            Create Your Account
          </h2>

          <Formik
            initialValues={{
              username: "",
              email: "",
              password: "",
              confirmPassword: "",
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            <Form className="space-y-4">
              <div>
                <label className="block text-lg text-gray-700">Username</label>
                <Field
                  type="text"
                  name="username"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <ErrorMessage
                  name="username"
                  component="div"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block text-lg text-gray-700">Email</label>
                <Field
                  type="email"
                  name="email"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block text-lg text-gray-700">Password</label>
                <Field
                  type="password"
                  name="password"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block text-lg text-gray-700">Confirm Password</label>
                <Field
                  type="password"
                  name="confirmPassword"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <ErrorMessage
                  name="confirmPassword"
                  component="div"
                  className="text-red-600 text-sm mt-1"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-yellow-500 text-white text-lg font-semibold rounded-lg hover:bg-yellow-600 transition"
              >
                Sign Up
              </button>
            </Form>
          </Formik>

          <p className="text-center text-gray-600 text-lg mt-4">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-yellow-500 font-semibold hover:underline"
            >
              Login
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

export default SignupForm;
