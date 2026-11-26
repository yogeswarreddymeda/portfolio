import { useState } from 'react';
import '../assets/css/Contact.css';

function Contact() {
  const [formState, setFormState] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setFormState('sending');

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error();
      form.reset();
      setFormState('success');
    } catch (error) {
      setFormState('error');
    }
  }

  return (
    <section id="contact" className="dark contact-section"><div className="wrap contact">
      <div data-reveal="left">
        <h2 aria-label="Let’s build something"><span>Let’s build</span> <span data-typing="something">something</span></h2>
        <a className="contact-link" href="mailto:yogeswarreddymeda1808@gmail.com">yogeswarreddymeda1808@gmail.com</a>
        <a className="contact-link" href="https://linkedin.com/in/yogeswarreddy-meda" target="_blank" rel="noreferrer">linkedin.com/in/yogeswarreddy-meda</a>
      </div>
      <form data-reveal="right" onSubmit={handleSubmit}>
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Email address<input name="email" type="email" required autoComplete="email" /></label>
        <label>Message<textarea name="message" required /></label>
        <button className="btn send" type="submit" disabled={formState === 'sending'}>Send message</button>
        <p className="form-status" aria-live="polite" />
      </form>
    </div></section>
  );
}

export default Contact;
