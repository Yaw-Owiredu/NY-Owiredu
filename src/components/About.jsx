import React from 'react'
import { FaHeart, FaBible, FaPrayingHands, FaUsers } from 'react-icons/fa'
import './About.css'

const About = () => {
  const values = [
    {
      icon: <FaHeart />,
      title: "Love",
      description: "We are committed to showing God's love to everyone we encounter"
    },
    {
      icon: <FaBible />,
      title: "Truth",
      description: "We stand firmly on the Word of God as our foundation"
    },
    {
      icon: <FaPrayingHands />,
      title: "Prayer",
      description: "We believe in the power of prayer and seek God in everything"
    },
    {
      icon: <FaUsers />,
      title: "Community",
      description: "We grow together as a family, supporting and encouraging one another"
    }
  ]

  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Us</h2>
        
        <div className="about-content">
          <div className="about-text">
            <h3>Welcome to Our Church Family</h3>
            <p>
              Victory Life Centre is a vibrant, Spirit-filled church dedicated to 
              spreading the love of Christ and making disciples. We are a diverse 
              community united by our faith in Jesus Christ and our commitment to 
              growing in our relationship with Him.
            </p>
            <p>
              Our mission is to create an environment where people can encounter God, 
              experience authentic Christian community, and discover their purpose. 
              We believe that everyone matters to God, and we are passionate about 
              helping people take their next step in their spiritual journey.
            </p>
            <p>
              Whether you're exploring faith for the first time or looking for a 
              church home, we'd love to welcome you to our family.
            </p>
          </div>

          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card card">
                <div className="value-icon">{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
