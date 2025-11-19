import React from 'react';
import '../App.css';

const Footer = () => {
  const APP_NAME = "BookVista";
  const TAGLINE = "Smarter Book Discovery Starts Here";
  const CURRENT_YEAR = new Date().getFullYear();
  const SOCIAL_LINKS = {
    facebook: "https://facebook.com/bookvista",
    instagram: "https://instagram.com/bookvista",
    linkedin: "https://linkedin.com/in/bookvista",
    twitter: "https://twitter.com/bookvista",
  };

  return (
    <footer className="footerclass">
      <div className="footercontent">

        <div className="mybrand">
          <h2 className="mytitle">{APP_NAME}</h2>
          <p>{TAGLINE}</p>
        </div>

        <div className="quicklink">
          <h3 className="quickLinkblock">Quick Links</h3>
          <ul className="linkslist">
            <a href="/"><li>Home</li></a>
            <a href="/about"><li>About</li></a>
            <a href="/chatbot"><li>Chatbot</li></a>
            <a href="/wishlist"><li>Wishlist</li></a>
            <a href="/contact"><li>Contact</li></a>
          </ul>
        </div>

        <div className="Featuresblock">
          <h3 className="AIfeatures">AI Features</h3>
          <ul className="featureslist">
            <li>AI Book Summaries</li>
            <li>Text-to-Speech Support</li>
            <li>Chatbot Recommendations</li>
            <li>Verified PDF Sources</li>
          </ul>
        </div>

        <div className="SocialLinks">
          <h3 className='sociallinkblock'> Connect With Us</h3>
          <ul className="sociallink">
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer"><li>Facebook</li></a>
            <a href={SOCIAL_LINKS.instagram}target="_blank" rel="noopener noreferrer"><li>Instagram</li></a>
            <a href={SOCIAL_LINKS.linkedin}target="_blank" rel="noopener noreferrer"><li>LinkedIn</li></a>
            <a href={SOCIAL_LINKS.twitter}target="_blank" rel="noopener noreferrer"><li>Twitter</li></a>
          </ul>
        </div>



      </div>

      <div className="copyright">
        <p> <a href='/privacy-policy'>Privacy Policy</a> | <a href='terms-conditions'> Terms & Conditions</a> | © {CURRENT_YEAR} {APP_NAME}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;




