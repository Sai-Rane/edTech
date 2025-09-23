import React from "react";
import companyLogo from "../../assets/images/companynames.png";
import boyImage from "../../assets/images/boy.png";
import boyImage2 from "../../assets/images/boyhii.png";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <h1 className="hero-title">
              Empower Your
              <br />
              Learning Journey
              <br />
              with <span className="highlight">ClassIQ</span>
            </h1>
            <p className="hero-subtitle">
              Unlock a world of knowledge and skills with our innovative online
              courses, expert instructors, and interactive learning tools.
            </p>
            <Link to="/courses" className="cta-btn">
              Explore Courses
            </Link>
          </div>
          <div className="hero-right">
            <img src={boyImage} alt="Smiling student" className="hero-img" />
          </div>
        </div>
      </section>

      <div className="cmp-wrp">
        <div className="cmp-ttl">Trusted by 5,000+ Companies Worldwide</div>
        <img src={companyLogo} alt="companyLogo" width={"80%"} height={40} />
      </div>

      <div className="certified-ttl">
        Certified Cources for <span className="pro-txt">Professionals</span>
      </div>

      <section className="cat-wrp">
        <div className="cat-card">
          <div className="cat-icon">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
          </div>
          <h4 className="cat-title">Web Development</h4>
          <button className="cat-btn">View Course</button>
        </div>

        <div className="cat-card">
          <div className="cat-icon">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"></path>
              <path d="M12 6v6l4 2"></path>
            </svg>
          </div>
          <h4 className="cat-title">Data Science</h4>
          <button className="cat-btn">View Course</button>
        </div>

        <div className="cat-card">
          <div className="cat-icon">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="7" y="2" width="10" height="20" rx="2" ry="2"></rect>
              <line x1="12" y1="18" x2="12.01" y2="18"></line>
            </svg>
          </div>
          <h4 className="cat-title">App Development</h4>
          <button className="cat-btn">View Course</button>
        </div>
      </section>

      <section className="solution">
        <div className="solution-inner">
          <div className="solution-left">
            <div className="solution-imgbox">
              <img src={boyImage2} alt="boy waving" className="solution-img" />
            </div>
          </div>
          <div className="solution-right">
            <h3 className="solution-title">All-In-One Solution</h3>
            <ul className="sol-list">
              <li>
                <span className="sol-ico">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="3"
                      y="4"
                      width="18"
                      height="14"
                      rx="2"
                      ry="2"
                    ></rect>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                </span>
                <span className="sol-text">Flexible Learning</span>
              </li>
              <li>
                <span className="sol-ico">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 12c2.21 0 4-1.79 4-4S14.21 4 12 4 8 5.79 8 8s1.79 4 4 4z"></path>
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  </svg>
                </span>
                <span className="sol-text">Expert Instructors</span>
              </li>
              <li>
                <span className="sol-ico">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </span>
                <span className="sol-text">Interactive Community</span>
              </li>
            </ul>
            <Link to="/signup" className="sol-btn">
              <span className="arrow-ico">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5l7 7-7 7"></path>
                </svg>
              </span>
              Join Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
