import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.jpg'
import profile_img from '../../assets/about_profile.jpg'


const About = () => {
    return (
        <div id='about' className='about'>
            <div className="about-title">
                <h1>About Me</h1>
                <img src={theme_pattern} alt="" />
            </div>

            <div className="about-section">

                <div className="about-left">
                    <img src={profile_img} alt="profile" />
                </div>

                <div className="about-right">
                    <div className="about-para">
                        <p>Lorem ipsum dolor sit amet abberrrr</p>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Blanditiis perferendis laboriosam odio animi maxime ab incidunt reiciendis archit</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill"><p>HTML & CSS</p><hr style={{ width: "70%" }} /></div>
                        <div className="about-skill"><p>React JS</p><hr style={{ width: "40%" }} /></div>
                        <div className="about-skill"><p>JavaScript</p><hr style={{ width: "50%" }} /></div>
                        <div className="about-skill"><p>Next JS</p><hr style={{ width: "30%" }} /></div>
                    </div>
                </div>
            </div>

            <div className="about-achievements">

                <div className="about-achievement">
                    <h1>10+</h1>
                    <p>Year of experience</p>
                </div>

                <hr />

                <div className="about-achievement">
                    <h1>90+</h1>
                    <p>Project completed</p>
                </div>

                <hr />

                <div className="about-achievement">
                    <h1>40+</h1>
                    <p>Happy Clients</p>
                </div>

            </div>

        </div>
    )
}

export default About