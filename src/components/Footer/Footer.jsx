import React from 'react';
import "./Footer.css";
import footer_logo from "../../assets/anu_logo_navbar.png";
import user_icon from "../../assets/user_icon.svg";


const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-top">
        <div className="footer-top-left">
            <img className="footer-logo" src={footer_logo} alt="logo" />
            <p>I'am a frontend developer, I specialize in 
technologies like React, Tailwind CSS, and JavaScript, and I enjoy turning ideas 
into interactive digital products. 
{/* During this time, I’ve worked on projects 
ranging from simple static websites to dynamic full-stack applications, which 
helped me sharpen my problem-solving skills and adaptability. */}
</p>
        </div>
        <div className="footer-top-right">
            <div className="footer-email-input">
                <img className="footer-user-icon" src={user_icon} alt="user icon" />
                <input type="email" placeholder='Enter your email' />
            </div>
            <div className="footer-subscribe">Subscribe</div>
        </div>
      </div>
      <hr />
      <div className="footer-bottom">
        <p className="footer-bottom-left">0 2025 Anu Perkash. All rights reserved.</p>
        <div className="footer-bottom-right">
            <p>Term of Services</p>
            <p>Privacy Policy</p>
            <p>Connect with me</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
