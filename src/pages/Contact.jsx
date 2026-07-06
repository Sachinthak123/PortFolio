import React, { useState } from "react";

const Contact = () => {
  // State for Two Way Binding
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // console.log(formData);

    alert("Form Submitted!");

    // Clear Form
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-3xl overflow-hidden grid md:grid-cols-2">

        {/* Left Side */}
        <div className="bg-slate-900 text-white p-10 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-6">
            Contact Me
          </h1>

          <p className="text-slate-300 leading-7">
            Feel free to contact me for projects,
            collaborations, or any frontend development work.
          </p>

          <div className="mt-8 space-y-4">
            <p>📧 sachitnthak51@gmail.com</p>
            <p>📱 8806977066</p>
            <p>📍 Pune, India</p>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-8 md:p-10">

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Name */}
            <div>
              <label className="block mb-2 font-semibold">
                Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-xl
                  px-4
                  py-3
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 font-semibold">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-xl
                  px-4
                  py-3
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
                required
              />
            </div>

            {/* Message */}
            <div>
              <label className="block mb-2 font-semibold">
                Message
              </label>

              <textarea
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-xl
                  px-4
                  py-3
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                  resize-none
                "
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                text-white
                py-3
                rounded-xl
                font-semibold
                transition
                duration-300
              "
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;