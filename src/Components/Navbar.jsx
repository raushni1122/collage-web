import React, { useState } from 'react'
import './Navbar.css'
import logo from "../assets/logo.png";
import { Link } from "react-scroll";

const Navbar = () => {
  const [mobileMenu, setMobilemenu] = useState(false);

  const hide = () => {
    setMobilemenu(!mobileMenu);
  };

  return (
    <nav className='container'>
      <img src={logo} alt='' className='logo'/>
      
      <ul className={mobileMenu ? '' : 'hide-mobile'}>
        <li>
          <Link to="hero" smooth={true} offset={0} duration={500}>
            Home
          </Link>
        </li>
        <li>
          <Link to="program" smooth={true} offset={-245} duration={500}>
            Program
          </Link>
        </li>
        <li>
          <Link to="about" smooth={true} offset={-150} duration={500}>
            About us
          </Link>
        </li>
        <li>
          <Link to="campus" smooth={true} offset={-300} duration={500}>
            Campus
          </Link>
        </li>
        <li>
          <Link to="word" smooth={true} offset={-300} duration={500}>
            Success Stories
          </Link>
        </li>
        <li>
          <Link to="contact" smooth={true} offset={-280} duration={500}>
            <button className='btn'>Contact us</button>
          </Link>
        </li>
      </ul>

      <img 
        src="/menu.png" 
        alt="icon" 
        className='menu' 
        onClick={hide}
      />
    </nav>
  )
}

export default Navbar;
