import React from 'react';
import './Hero.css';
import profile_img from '../../assets/profile_img.jpeg';
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Hero = () => {
    return (
        <div id='home' className='hero'>
            <img src={profile_img }alt="" />
            <h1><span>I'm Anu Perkash,</span> frontend developer based in Pakistan.</h1>
            <p>I specialize in building responsive, user-friendly web applications <br />
                using modern technologies like React, Tailwind CSS, and JavaScript. <br />
                </p>
            <div className="hero-action">
                <div className="hero-connect"><AnchorLink 
                      className='anchor-link' 
                      offset={50} 
                      href='#contact' 
                      onClick={() => setMenu("contact")}
                    >
                    Connect with me</AnchorLink>
                </div>
                <div className="hero-resume">My resume</div>
            </div>
        </div>
    )
}

export default Hero
