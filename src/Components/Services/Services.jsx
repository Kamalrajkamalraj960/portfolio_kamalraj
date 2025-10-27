import React from 'react'
import './Services.css'
import theme_pattern from '../../assets/theme_pattern.jpg'
import services_Data from '../../assets/services_data'
import arrow_icon from '../../assets/arrow_icon.svg'

const Services = () => {
    return (
        <div id='services' className='services'>
            <div className="services-title">
                <h1>My Services</h1>
                <img src={theme_pattern} alt="theme pattern" />
            </div>
            <div className="services-container">
                {services_Data.map((service, index) => {
                    return (
                        <div className="service-format" key={index}>
                            <h2>{service.s_no}</h2>
                            <h1>{service.s_name}</h1>
                            <p>{service.s_desc}</p>
                            <div className="services-readmore">
                                <p>Read More</p>
                                <img src={arrow_icon} alt="arrow icon" />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    )
}

export default Services
