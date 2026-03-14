import React from 'react'
import { FaChild, FaGuitar, FaHandsHelping, FaBookOpen } from 'react-icons/fa'
import './Ministries.css'

const Ministries = () => {
  const ministries = [
    {
      icon: <FaChild />,
      title: "Children's Ministry",
      description: "Nurturing the next generation with age-appropriate teachings and fun activities that help children discover God's love.",
      age: "Ages 3-12"
    },
    {
      icon: <FaGuitar />,
      title: "Worship Ministry",
      description: "Leading our congregation into powerful worship experiences through music, dance, and creative arts.",
      age: "All Ages"
    },
    {
      icon: <FaHandsHelping />,
      title: "Outreach & Missions",
      description: "Serving our local community and supporting global missions to spread the Gospel and meet practical needs.",
      age: "All Ages"
    },
    {
      icon: <FaBookOpen />,
      title: "Bible Study Groups",
      description: "Small group gatherings for deeper study of God's Word, fellowship, and mutual encouragement.",
      age: "Adults"
    }
  ]

  return (
    <section id="ministries" className="ministries section">
      <div className="container">
        <h2 className="section-title">Our Ministries</h2>
        <p className="ministries-intro">
          Get connected and find your place to serve and grow
        </p>

        <div className="ministries-grid">
          {ministries.map((ministry, index) => (
            <div key={index} className="ministry-card card">
              <div className="ministry-icon">{ministry.icon}</div>
              <h3>{ministry.title}</h3>
              <span className="ministry-age">{ministry.age}</span>
              <p>{ministry.description}</p>
              <button className="btn-link">Learn More →</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Ministries
