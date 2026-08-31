import SocialLinks from './SocialLinks.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a className="logo" href="#home">LOGO</a>
        <div className="footer__right">
          <SocialLinks />
          <p>© Copyrights 2016-- All Rights Reserved here By Islam Mohamed Abdelaziz</p>
        </div>
      </div>
    </footer>
  );
}
