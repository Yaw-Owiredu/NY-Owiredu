import React from 'react'
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from 'react-icons/fa'
import './Events.css'

const Events = () => {
  const events = [
    {
      title: "Easter Celebration",
      date: "April 20, 2026",
      time: "10:00 AM",
      location: "Main Sanctuary",
      description: "Join us for a special Easter service celebrating the resurrection of Jesus Christ with worship, drama, and a powerful message.",
      featured: true
    },
    {
      title: "Youth Conference",
      date: "May 15-17, 2026",
      time: "6:00 PM",
      location: "Youth Hall",
      description: "Three days of inspiring worship, teaching, and fellowship designed specifically for young people.",
      featured: false
    },
    {
      title: "Community Outreach",
      date: "June 5, 2026",
      time: "9:00 AM",
      location: "City Center",
      description: "Serving our community with food distribution, health screenings, and prayer support.",
      featured: false
    }
  ]

  return (
    <section id="events" className="events section">
      <div className="container">
        <h2 className="section-title">Upcoming Events</h2>
        <p className="events-intro">
          Don't miss out on these exciting opportunities to connect and grow
        </p>

        <div className="events-grid">
          {events.map((event, index) => (
            <div key={index} className={`event-card card ${event.featured ? 'featured' : ''}`}>
              {event.featured && <div className="featured-badge">Featured</div>}
              <h3>{event.title}</h3>
              <div className="event-details">
                <div className="event-info">
                  <FaCalendarAlt className="event-icon" />
                  <span>{event.date}</span>
                </div>
                <div className="event-info">
                  <FaClock className="event-icon" />
                  <span>{event.time}</span>
                </div>
                <div className="event-info">
                  <FaMapMarkerAlt className="event-icon" />
                  <span>{event.location}</span>
                </div>
              </div>
              <p className="event-description">{event.description}</p>
              <button className="btn btn-primary event-btn">Register Now</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events
