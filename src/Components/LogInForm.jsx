import { useNavigate } from "react-router-dom";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios"; // Import axios

function LogInForm() {
  const navigate = useNavigate();

  // Validation schema using Yup
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });


  const handleLogin = (values) => {
    axios
      .post("http://localhost:5000/api/auth/login", {
        email: values.email,
        password: values.password,
      })
      .then((response) => {
        // Save the token in localStorage
        localStorage.setItem("token", response.data.token);
  
        // Save the user email in localStorage (from response if available, else use input)
        const userEmail = response.data.user?.email || values.email;
        localStorage.setItem("userEmail", userEmail);

        // Save user role for UI restrictions
        const userRole = response.data.user?.role || "user";
        localStorage.setItem("userRole", userRole);
  
        // Redirect to user-dashboard
        navigate("/user-dashboard");
      })
      .catch((error) => {
        alert("Login failed. Please check your credentials.");
        console.log(error);
      });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f5efe0]">
      <div className="bg-white p-10 rounded-lg shadow-lg w-[400px] h-[500px] flex flex-col justify-center">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
          Login to Your Account
        </h2>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={validationSchema}
          onSubmit={handleLogin}
        >
          <Form className="space-y-4">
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
                className="text-red-500 text-sm"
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
                className="text-red-500 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-yellow-500 text-white text-lg font-semibold rounded-lg hover:bg-yellow-600 transition"
            >
              Login
            </button>
          </Form>
        </Formik>

        <p className="text-center text-gray-600 text-lg mt-4">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-yellow-500 font-semibold hover:underline"
          >
            Create one
          </a>
        </p>
      </div>
    </div>
  );
}

export default LogInForm;
