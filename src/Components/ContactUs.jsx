import { useNavigate } from "react-router-dom";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import HomeNavigation from "./HomeNavigation";

function ContactUs() {

  // Validation schema with Yup
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    message: Yup.string().required("Message is required"),
  });

  
  const handleSubmit = async (values, { resetForm }) => {
    try {
      const response = await fetch("http://localhost:5000/api/contact/send", {
        method: "POST",
    headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(values),
      });
  
      const data = await response.json();
  
      if (response.ok) {
        alert(data.message);  // "Thanks for contacting us!"
        resetForm();
      } else {
        if (response.status === 401 || response.status === 403) {
          clearAuthAndRedirect(navigate);
          return;
        }
        alert(data.message || "Something went wrong.");  // "User not found. Please sign up first."
      }
    } catch (error) {
      alert("An error occurred. Please try again later.");
      console.error(error);
    }
  };
  

  return (
    <>
      <HomeNavigation />

      <div className="min-h-screen bg-[#f8f3e7] py-12 px-6">
        <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-lg border-2 border-yellow-500">
          {/* Contact Info Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Address */}
            <div className="flex flex-col items-center text-center">
              <i className="text-4xl text-yellow-500 mb-4">📍</i>
              <h3 className="text-xl font-semibold text-yellow-600 mb-2">Address</h3>
              <p className="text-gray-600 text-sm">
                Luxor Museum, Corniche El Nil Street, Luxor, Egypt
              </p>
            </div>

            {/* Phone */}
            <div className="flex flex-col items-center text-center">
              <i className="text-4xl text-yellow-500 mb-4">📞</i>
              <h3 className="text-xl font-semibold text-yellow-600 mb-2">Phone</h3>
              <p className="text-gray-600 text-sm">+20 95 237 0561</p>
              <p className="text-gray-600 text-sm">+20 95 237 0562</p>
            </div>

            {/* Email */}
            <div className="flex flex-col items-center text-center">
              <i className="text-4xl text-yellow-500 mb-4">✉</i>
              <h3 className="text-xl font-semibold text-yellow-600 mb-2">Email</h3>
              <p className="text-gray-600 text-sm">info@luxormuseum.com</p>
              <p className="text-gray-600 text-sm">support@luxormuseum.com</p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold text-center text-yellow-600 mb-6">Message Us</h2>
            {/* Formik Integration */}
            <Formik
              initialValues={{
                name: "",
                email: "",
                message: "",
              }} // initial values
              validationSchema={validationSchema} // validation schema from Yup
              onSubmit={handleSubmit} // form submission handler
            >
              <Form className="space-y-4">
                {/* Name & Email side-by-side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-yellow-600">Name</label>
                    <Field
                      type="text"
                      name="name"
                      className="w-full p-2 border-2 border-yellow-400 rounded-md"
                    />
                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-yellow-600">Email Address</label>
                    <Field
                      type="email"
                      name="email"
                      className="w-full p-2 border-2 border-yellow-400 rounded-md"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-600 text-sm mt-1"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-yellow-600">Message</label>
                  <Field
                    as="textarea"
                    name="message"
                    className="w-full p-2 border-2 border-yellow-400 rounded-md"
                    rows={4}
                    placeholder="Your message here"
                  />
                  <ErrorMessage
                    name="message"
                    component="div"
                    className="text-red-600 text-sm mt-1"
                  />
                </div>

                {/* Submit Button */}
                <div className="flex justify-center mt-6">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-white text-yellow-600 border-4 border-yellow-500 rounded-full w-full hover:bg-yellow-500 hover:text-white transition-colors duration-200"
                  >
                    Submit
                  </button>
                </div>
              </Form>
            </Formik>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactUs;
