import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    formData.append("access_key", "9bef9907-476e-4213-8555-81f05988db02");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully ✅");
      event.target.reset();
    } else {
      console.error("Error", data);
      setResult("Submission Failed ❌: " + data.message);
    }
  };

  return (
    <div className="contact">
      <div className="contact-col">
        <h3>
          <img src="/email.png" alt="email" className="img1" />
          Let’s Connect
        </h3>
        <p>
          We’d love to hear from you! Whether you have questions, feedback, or
          ideas, feel free to reach out using the details below.
        </p>
        <ul>
          <li>
            <img src="/email.png" alt="email" className="img1" />
            jharaushani@gmail.com
          </li>
          <li>
            <img src="/phone.png" alt="phone" className="img1" />
            +1 914-254-3210
          </li>
          <li>
            <img src="/location.png" alt="location" className="img1" />
            123 Knowledge Street, Boston, MA 02215, Mumbai
          </li>
        </ul>
      </div>

      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Full Name</label>
          <input type="text" name="name" placeholder="Enter your full name" required />

          <label>Mobile Number</label>
          <input type="tel" name="phone" placeholder="Enter your mobile number" required />

          <label>Email Address</label>
          <input type="email" name="email" placeholder="Enter your email address" required />

          <label>Write your message</label>
          <textarea name="message" rows="6" placeholder="Enter your Message" required></textarea>

          <button type="submit" className="btn">Submit</button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contact;
