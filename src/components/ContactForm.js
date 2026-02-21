import { useState } from "react";
import "./ContactForm.css";

function ContactForm() {
  const [formData,setFormData] = useState({name:"",email:"",message:""});
  const [success,setSuccess] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    setSuccess(true);
    setFormData({name:"",email:"",message:""});
  }

  const handleChange = e => {
    setFormData({...formData,[e.target.name]:e.target.value});
  }

  return (
    <section id="contact">
      <h2>Contact Us</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input type="text" name="name" className="leo" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" className="leo" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
        <textarea name="message" className="leo" placeholder="Your Message" value={formData.message} onChange={handleChange} required />
        <button type="submit">Send Message</button>
        {success && <p className="success">Message sent successfully!</p>}
      </form>
    </section>
  );
}

export default ContactForm;