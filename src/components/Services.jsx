import React from 'react'
import { FaClock, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'
import './Services.css'

const Services = () => {
  const services = [
    {
      title: "Sunday Morning Service",
      time: "10:00 AM - 12:00 PM",
      day: "Every Sunday",
      description: "Join us for powerful worship, inspiring messages, and fellowship"
    },
    {
      title: "Midweek Service",
      time: "6:30 PM - 8:00 PM",
      day: "Every Wednesday",
      description: "Bible study and prayer meeting to strengthen your faith"
    },
    {
      title: "Youth Service",
      time: "4:00 PM - 6:00 PM",
      day: "Every Friday",
      description: "Dynamic service designed for young people to encounter God"
    }
  ]

  return (
    <section id="services" className="services section">
      <div className="container">
        <h2 className="section-title">Service Times</h2>
        <p className="services-intro">
          Join us for worship and fellowship. All are welcome!
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card card">
              <div className="service-header">
                <h3>{service.title}</h3>
              </div>
              <div className="service-details">
                <div className="service-info">
                  <FaCalendarAlt className="service-icon" />
                  <span>{service.day}</span>
                </div>
                <div className="service-info">
                  <FaClock className="service-icon" />
                  <span>{service.time}</span>
                </div>
                <div className="service-info">
                  <FaMapMarkerAlt className="service-icon" />
                  <span>Victory Life Centre</span>
                </div>
              </div>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
