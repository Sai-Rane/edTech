import React from "react";
import ClassIq from "../../assets/images/classiq.png";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="brand-row">
            <img src={ClassIq} alt="ClassIQ" className="brand-logo" />
            <h3>ClassIQ</h3>
          </div>
          <h4 className="subscribe-title">Subscribe</h4>
          <p className="subscribe-desc">
            Subscribe for the latest courses, tips, and updates. Join our
            learning community today!
          </p>
          <form
            className="subscribe-form"
            onSubmit={(e) => {
              e.preventDefault();
              const email = new FormData(e.currentTarget).get("email");
            }}
          >
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        <div className="footer-col">
          <h4>ClassIQ Business</h4>
          <ul>
            <li>
              <a href="#">Teach on ClassIQ</a>
            </li>
            <li>
              <a href="#">Teaching Tools</a>
            </li>
            <li>
              <a href="#">ClassIQ app</a>
            </li>
            <li>
              <a href="#">Contact us</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Careers</h4>
          <ul>
            <li>
              <a href="#">Blog</a>
            </li>
            <li>
              <a href="#">Affiliate</a>
            </li>
            <li>
              <a href="#">Support</a>
            </li>
          </ul>
        </div>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <div className="copyright">© 2024 ClassIQ. All rights reserved.</div>
        <div className="socials">
          <a href="#" aria-label="Instagram" className="social-btn">
            {/* camera icon */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.5" y2="6.5"></line>
            </svg>
          </a>
          <a href="#" aria-label="X" className="social-btn">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 4l16 16M20 4L4 20" />
            </svg>
          </a>
          <a href="#" aria-label="LinkedIn" className="social-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.09V23h-4v-7.49c0-1.79-.03-4.09-2.49-4.09-2.49 0-2.87 1.94-2.87 3.96V23h-4V8z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
