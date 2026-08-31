import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="newsletter-section">
      <div className="container">
        <div className="newsletter-card">
          <h2>See My Projects At Once<br />& leave Here Your E-mail<br />Address , Yasta</h2>
          <form onSubmit={submit}>
            <input
              type="email"
              value={email}
              onChange={(event) => {
                setSubmitted(false);
                setEmail(event.target.value);
              }}
              placeholder="Email Address Yasta"
              required
            />
            <button type="submit">Submit</button>
          </form>
          {submitted && <p className="newsletter-message">Thank you!</p>}
        </div>
      </div>
    </section>
  );
}
