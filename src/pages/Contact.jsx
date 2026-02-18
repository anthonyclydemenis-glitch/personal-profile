import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Thanks! Your message has been noted locally. (No backend connected.)');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section>
      <h2>Contact</h2>
      <p>If you’d like to reach out, fill in the form below or email me directly.</p>
      <p>
        Email:{' '}
        <a href="mailto:youremail@example.com">anthonyclyde.menis@informatics.edu.ph</a>
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </label>

        <label>
          Message
          <textarea
            name="message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            placeholder="How can I help?"
            required
          />
        </label>

        <button type="submit">Send</button>
      </form>

      {status && <p className="status">{status}</p>}
    </section>
  );
}
``