import { useEffect, useState } from 'react';
import heroImage from '../assets/hero-astronaut.jpg';

const roles = ['BackEnd Developer', 'FullStack Web Developer', 'FrontEnd Developer'];

function useTypewriter(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [letters, setLetters] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const doneTyping = letters === word.length;
    const doneDeleting = letters === 0;
    const delay = doneTyping && !deleting ? 1100 : deleting ? 45 : 75;

    const timer = setTimeout(() => {
      if (!deleting) {
        if (doneTyping) {
          setDeleting(true);
        } else {
          setLetters((count) => count + 1);
        }
      } else if (doneDeleting) {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
      } else {
        setLetters((count) => count - 1);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [deleting, letters, wordIndex, words]);

  return words[wordIndex].slice(0, letters);
}

export default function Hero() {
  const role = useTypewriter(roles);

  return (
    <section className="hero" id="home">
      <div className="hero__stars" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow">Welcome All In My Portfolio</span>
          <h1>
            Hi! I'm Islam<br />
            Mohamed<br />
            Abdelaziz, <span className="typed-text">{role}</span><span className="cursor">|</span>
          </h1>
          <p>Hello Everyone , I have 8 years of Experience in Web Development</p>
          <a className="hero__cta" href="#connect">Let's Connect <span>→</span></a>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <img src={heroImage} alt="" />
        </div>
      </div>
    </section>
  );
}
