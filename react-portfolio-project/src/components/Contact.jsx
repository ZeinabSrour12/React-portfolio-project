import { useState } from 'react';
import contactImage from '../assets/contact-illustration.jpg';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('');

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    setStatus('Message ready! Connect this form to EmailJS, Formspree, or your own backend to send it.');
    setForm(initialForm);
  };

  return (
    <section className="contact-section" id="connect">
      <div className="container contact__grid">
        <div className="contact__visual" aria-hidden="true">
          <img src={contactImage} alt="" />
        </div>

        <div className="contact__content">
          <h2>Get In Touch</h2>
          <form onSubmit={submitForm}>
            <div className="form-grid">
              <input name="firstName" value={form.firstName} onChange={updateField} placeholder="First Name" required />
              <input name="lastName" value={form.lastName} onChange={updateField} placeholder="Last Name" required />
              <input name="email" type="email" value={form.email} onChange={updateField} placeholder="Email Address" required />
              <input name="phone" type="tel" value={form.phone} onChange={updateField} placeholder="Phone No." />
              <textarea name="message" value={form.message} onChange={updateField} placeholder="Message" rows="6" required />
            </div>
            <button className="send-button" type="submit">Send</button>
            {status && <p className="form-status">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
