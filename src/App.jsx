import React, { useState } from "react";
import emailjs from "emailjs-com";

const App = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_c9gcwvr",          // ✅ Your Service ID
        "template_67ig9kr",     // ✅ Your Template ID
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "GnDENXnhedyUVGntm"     // ✅ Your PUBLIC KEY ONLY
      )
      .then(
        () => {
          alert("Email sent successfully ✅");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error(error);
          alert("Email failed ❌");
        }
      );
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2>Contact Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">Send Email</button>
      </form>
    </div>
  );
};

export default App;
