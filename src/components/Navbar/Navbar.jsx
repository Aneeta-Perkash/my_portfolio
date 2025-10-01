// import React, { useState } from 'react';
// import "./Navbar.css";
// import logo from "../../assets/anu_logo_navbar.png";
// import underline from '../../assets/nav_underline.svg';


// const Navbar = () => {
//   const [menu,setMenu] = useState("home")
//   return (
//     <div className='navbar'>
//       <img className="nav-logo" src={logo} alt="logo" />

//       <ul className="nav-menu">
        //  <li><AnchorLink className='anchor-link' offset={50} href='#home'><p onClick={()=>setMenu("home")}>Home</p></AnchorLink>{menu==="home"?<img src={underline} alt='' />:<></>}</li>
//         <li><p onClick={()=>setMenu("about")}>About Me</p>{menu==="about"?<img src={underline} alt='' />:<></>}</li>
//         <li><p onClick={()=>setMenu("services")}>Services</p>{menu==="services"?<img src={underline} alt='' />:<></>}</li>
//         <li><p onClick={()=>setMenu("work")}>Portfolio</p>{menu==="work"?<img src={underline} alt='' />:<></>}</li>
//         <li><p onClick={()=>setMenu("contact")}>Contact</p>{menu==="contact"?<img src={underline} alt='' />:<></>}</li>
//       </ul>
//       <div className="nav-connect">Connect With Me</div>
//     </div>
//   )
// }

// export default Navbar






import React, { useRef, useState } from 'react';
import "./Navbar.css";
import logo from "../../assets/anu_logo_navbar.png";
import underline from '../../assets/nav_underline.svg';
import AnchorLink from "react-anchor-link-smooth-scroll";
import menu_open from "../../assets/menu_open.svg";
import menu_close from "../../assets/menu_close.svg";


const Navbar = () => {



  const [menu, setMenu] = useState("home");
  const menuRef = useRef();

  const openMenu = () => {
    menuRef.current.style.left='0';
  }

   const closeMenu = () => {
    menuRef.current.style.left='-350px';
  }
 

  return (
    <div className='navbar'>
      <img className="nav-logo" src={logo} alt="logo" />
      <img src={menu_open} onClick={openMenu} alt="" className='nav-mob-open' />

      
     <ul ref={menuRef} className="nav-menu">
  <img src={menu_close} onClick={closeMenu} alt="" className="nav-mob-close" />
  <li>
    <AnchorLink 
      className='anchor-link' 
      offset={50} 
      href='#home' 
      onClick={() => setMenu("home")}
    >
      Home
    </AnchorLink>
    {menu === "home" ? <img src={underline} alt='' /> : null}
  </li>

  <li>
    <AnchorLink 
      className='anchor-link' 
      offset={50} 
      href='#about' 
      onClick={() => setMenu("about")}
    >
      About Me
    </AnchorLink>
    {menu === "about" ? <img src={underline} alt='' /> : null}
  </li>

  <li>
    <AnchorLink 
      className='anchor-link' 
      offset={50} 
      href='#services' 
      onClick={() => setMenu("services")}
    >
      Services
    </AnchorLink>
    {menu === "services" ? <img src={underline} alt='' /> : null}
  </li>

  <li>
    <AnchorLink 
      className='anchor-link' 
      offset={50} 
      href='#work' 
      onClick={() => setMenu("work")}
    >
      Portfolio
    </AnchorLink>
    {menu === "work" ? <img src={underline} alt='' /> : null}
  </li>

  <li>
    <AnchorLink 
      className='anchor-link' 
      offset={50} 
      href='#contact' 
      onClick={() => setMenu("contact")}
    >
      Contact
    </AnchorLink>
    {menu === "contact" ? <img src={underline} alt='' /> : null}
  </li>
</ul>



      <div className="nav-connect"><AnchorLink 
      className='anchor-link' 
      offset={50} 
      href='#contact' 
      onClick={() => setMenu("contact")}
    >Connect With Me</AnchorLink></div>
    </div>
  )
}

export default Navbar;




 //  const [isOpen, setIsOpen] = useState(false); // toggle state

{/* Toggle button for small screens */}
      
      {/* <div className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div> */}

      {/* Menu */}

      {/* <ul className={`nav-menu ${isOpen ? "open" : ""}`}> */}