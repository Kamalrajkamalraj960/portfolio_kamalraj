import React from 'react'
import './Hero.css'
import about_profile from '../../assets/profile_img.jpg'

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={about_profile} alt="" className='profilepic' />
      <h2>
        <span className="colorname">I'm Kamalraj</span>, frontend developer <br />
        based in India
      </h2>
      <p>I’m a passionate Frontend Developer eager to create modern and responsive web applications.
        I specialize in HTML, CSS, JavaScript, and React.
        I love turning creative designs into real, interactive user experiences.
        As a fresher, I’m focused on learning, growing, and building impactful projects.</p>
      <div className="hero-action">
        <a className='anchor-link' offset={50} href='#contact'><button className="hero-connect">Connect with me</button></a>
        <div className="hero-resume">My resume</div>
      </div>
    </div>
  )
}

export default Hero