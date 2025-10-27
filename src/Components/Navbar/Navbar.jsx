import React, { useRef, useState } from 'react'
import './Navbar.css'
import logo from "../../assets/logo.jpg";
import underline from '../../assets/theme_pattern.jpg'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'

const Navbar = () => {

  const [menu, setMenu] = useState("home");
  const menuRef = useRef();

  const openMenu = () => {
    menuRef.current.style.right = "0";
  }

  const closeMenu = () => {
    menuRef.current.style.right = "-350px";
  }

  return (
    <div className='navbar'>
      <img src={logo} alt="Logo" className='logo' />
      <img src={menu_open} onClick={openMenu} alt='menu_open' className='nav-mob-open' />
      <ul ref={menuRef} className='nav-menu'>
        <img src={menu_close} onClick={closeMenu} alt="menu_close" className="nav-mob-close" />
        <li><a className='anchor-link' offset={50} href='#home'><p onClick={() => setMenu("home")}>Home</p></a>{menu === "home" ? <img src={underline} alt='' /> : <></>}</li>
        <li><a className='anchor-link' offset={50} href='#about'><p onClick={() => setMenu("about")}>About Me</p></a>{menu === "about" ? <img src={underline} alt='' /> : <></>}</li>
        <li><a className='anchor-link' offset={50} href='#services'><p onClick={() => setMenu("service")}>Services</p></a>{menu === "service" ? <img src={underline} alt='' /> : <></>}</li>
        <li><a className='anchor-link' offset={50} href='#work'><p onClick={() => setMenu("work")}>Portfolio</p></a>{menu === "work" ? <img src={underline} alt='' /> : <></>}</li>
        <li><a className='anchor-link' offset={50} href='#contact'><p onClick={() => setMenu("contact")}>Contact</p></a>{menu === "contact" ? <img src={underline} alt='' /> : <></>}</li>
      </ul>
      <a className="nav-connect" href="#contact" offset={50}>Connect with me</a>
    </div>
  )
}

export default Navbar

