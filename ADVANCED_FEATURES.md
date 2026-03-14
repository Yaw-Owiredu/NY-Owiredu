# Advanced Features Guide

## 🚀 Enhancing Your Church Website

This guide covers advanced features you can add to make your website even better.

---

## 1. Contact Form Integration

### Option A: Formspree (Easiest - No Code Required)

1. **Sign up at:** https://formspree.io
2. **Create a new form** and get your form ID
3. **Update `src/components/Contact.jsx`:**

Replace the `handleSubmit` function (line 19):

```jsx
const handleSubmit = async (e) => {
  e.preventDefault()
  
  const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  })
  
  if (response.ok) {
    alert('Thank you! Your message has been sent.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  } else {
    alert('Oops! There was a problem. Please try again.')
  }
}
```

### Option B: EmailJS (More Features)

1. **Install EmailJS:**
   ```bash
   npm install @emailjs/browser
   ```

2. **Sign up at:** https://www.emailjs.com
3. **Create email service and template**
4. **Update `src/components/Contact.jsx`:**

Add import at top:
```jsx
import emailjs from '@emailjs/browser'
```

Replace `handleSubmit`:
```jsx
const handleSubmit = (e) => {
  e.preventDefault()
  
  emailjs.send(
    'YOUR_SERVICE_ID',
    'YOUR_TEMPLATE_ID',
    formData,
    'YOUR_PUBLIC_KEY'
  ).then(() => {
    alert('Message sent successfully!')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }).catch((error) => {
    alert('Failed to send message. Please try again.')
    console.error(error)
  })
}
```

---

## 2. Google Analytics

### Setup Steps:

1. **Get Google Analytics ID** from analytics.google.com
2. **Create file: `src/analytics.js`**

```jsx
export const initGA = (measurementId) => {
  const script1 = document.createElement('script')
  script1.async = true
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.appendChild(script1)

  const script2 = document.createElement('script')
  script2.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}');
  `
  document.head.appendChild(script2)
}

export const logPageView = () => {
  if (window.gtag) {
    window.gtag('config', 'YOUR_GA_ID', {
      page_path: window.location.pathname,
    })
  }
}

export const logEvent = (category, action, label) => {
  if (window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
    })
  }
}
```

3. **Update `src/main.jsx`:**

```jsx
import { initGA } from './analytics'

// After imports
if (import.meta.env.PROD) {
  initGA('YOUR_GA_MEASUREMENT_ID')
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

---

## 3. Image Gallery / Photo Section

### Create a new Gallery component:

**File: `src/components/Gallery.jsx`**

```jsx
import React, { useState } from 'react'
import './Gallery.css'

const Gallery = () => {
  const images = [
    { src: '/gallery/image1.jpg', alt: 'Sunday Service' },
    { src: '/gallery/image2.jpg', alt: 'Youth Group' },
    { src: '/gallery/image3.jpg', alt: 'Community Outreach' },
    { src: '/gallery/image4.jpg', alt: 'Worship Team' },
    { src: '/gallery/image5.jpg', alt: 'Children Ministry' },
    { src: '/gallery/image6.jpg', alt: 'Church Building' },
  ]

  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <section id="gallery" className="gallery section">
      <div className="container">
        <h2 className="section-title">Gallery</h2>
        <p className="gallery-intro">
          Moments from our church community
        </p>

        <div className="gallery-grid">
          {images.map((image, index) => (
            <div 
              key={index} 
              className="gallery-item"
              onClick={() => setSelectedImage(image)}
            >
              <img src={image.src} alt={image.alt} />
              <div className="gallery-overlay">
                <span>{image.alt}</span>
              </div>
            </div>
          ))}
        </div>

        {selectedImage && (
          <div 
            className="gallery-modal"
            onClick={() => setSelectedImage(null)}
          >
            <div className="modal-content">
              <img src={selectedImage.src} alt={selectedImage.alt} />
              <button 
                className="modal-close"
                onClick={() => setSelectedImage(null)}
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Gallery
```

**File: `src/components/Gallery.css`**

```css
.gallery {
  background: white;
}

.gallery-intro {
  text-align: center;
  font-size: 1.2rem;
  color: #666;
  max-width: 600px;
  margin: -1rem auto 3rem;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  border-radius: 15px;
  cursor: pointer;
  aspect-ratio: 4/3;
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.gallery-item:hover img {
  transform: scale(1.1);
}

.gallery-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  padding: 2rem 1rem 1rem;
  transform: translateY(100%);
  transition: transform 0.3s ease;
}

.gallery-item:hover .gallery-overlay {
  transform: translateY(0);
}

.gallery-overlay span {
  color: white;
  font-weight: 600;
  font-size: 1.1rem;
}

.gallery-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 2rem;
}

.modal-content {
  position: relative;
  max-width: 90%;
  max-height: 90%;
}

.modal-content img {
  max-width: 100%;
  max-height: 85vh;
  border-radius: 10px;
}

.modal-close {
  position: absolute;
  top: -15px;
  right: -15px;
  width: 50px;
  height: 50px;
  background: white;
  border: none;
  border-radius: 50%;
  font-size: 2rem;
  cursor: pointer;
  color: #333;
  transition: all 0.3s ease;
}

.modal-close:hover {
  background: var(--primary-color);
  color: white;
  transform: rotate(90deg);
}

@media (max-width: 768px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }
}
```

**Add to `src/App.jsx`:**

```jsx
import Gallery from './components/Gallery'

// In the return statement, add:
<Gallery />
```

---

## 4. Live Stream Integration

### YouTube Live Stream:

**Create: `src/components/LiveStream.jsx`**

```jsx
import React from 'react'
import './LiveStream.css'

const LiveStream = () => {
  // Replace with your YouTube Live Stream ID
  const streamId = 'YOUR_STREAM_ID'
  
  return (
    <section id="livestream" className="livestream section">
      <div className="container">
        <h2 className="section-title">Watch Live</h2>
        <p className="livestream-intro">
          Join us live every Sunday at 10:00 AM
        </p>

        <div className="video-container">
          <iframe
            src={`https://www.youtube.com/embed/${streamId}`}
            title="Live Stream"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="stream-info">
          <p>Can't join us live? Watch previous services on our YouTube channel!</p>
          <a 
            href="https://www.youtube.com/c/YourChannel" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Visit Our Channel
          </a>
        </div>
      </div>
    </section>
  )
}

export default LiveStream
```

**File: `src/components/LiveStream.css`**

```css
.livestream {
  background: var(--bg-light);
}

.livestream-intro {
  text-align: center;
  font-size: 1.2rem;
  color: #666;
  margin: -1rem auto 3rem;
}

.video-container {
  position: relative;
  width: 100%;
  max-width: 900px;
  margin: 0 auto 2rem;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  height: 0;
  overflow: hidden;
  border-radius: 15px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
}

.video-container iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 15px;
}

.stream-info {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.stream-info p {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 1.5rem;
}
```

---

## 5. Sermon Archive / Podcast

**Create: `src/components/Sermons.jsx`**

```jsx
import React from 'react'
import { FaPlay, FaDownload } from 'react-icons/fa'
import './Sermons.css'

const Sermons = () => {
  const sermons = [
    {
      title: "The Power of Faith",
      speaker: "Pastor John Doe",
      date: "March 10, 2026",
      duration: "45 min",
      audioUrl: "/sermons/faith.mp3",
      description: "Exploring how faith can transform our lives"
    },
    {
      title: "Walking in Love",
      speaker: "Pastor Jane Smith",
      date: "March 3, 2026",
      duration: "38 min",
      audioUrl: "/sermons/love.mp3",
      description: "Understanding God's love and sharing it with others"
    },
    // Add more sermons
  ]

  return (
    <section id="sermons" className="sermons section">
      <div className="container">
        <h2 className="section-title">Recent Sermons</h2>
        <p className="sermons-intro">
          Listen to our latest messages
        </p>

        <div className="sermons-grid">
          {sermons.map((sermon, index) => (
            <div key={index} className="sermon-card card">
              <div className="sermon-header">
                <h3>{sermon.title}</h3>
                <span className="sermon-speaker">{sermon.speaker}</span>
              </div>
              
              <p className="sermon-description">{sermon.description}</p>
              
              <div className="sermon-meta">
                <span className="sermon-date">{sermon.date}</span>
                <span className="sermon-duration">{sermon.duration}</span>
              </div>

              <div className="sermon-actions">
                <button className="btn btn-primary">
                  <FaPlay /> Play
                </button>
                <a 
                  href={sermon.audioUrl} 
                  download 
                  className="btn btn-secondary"
                >
                  <FaDownload /> Download
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="podcast-links">
          <p>Subscribe to our podcast:</p>
          <div className="podcast-buttons">
            <a href="#" className="podcast-btn">Apple Podcasts</a>
            <a href="#" className="podcast-btn">Spotify</a>
            <a href="#" className="podcast-btn">Google Podcasts</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sermons
```

---

## 6. Online Giving / Donations

**Create: `src/components/Giving.jsx`**

```jsx
import React from 'react'
import { FaHeart, FaCreditCard, FaMobileAlt, FaUniversity } from 'react-icons/fa'
import './Giving.css'

const Giving = () => {
  return (
    <section id="giving" className="giving section">
      <div className="container">
        <h2 className="section-title">Give</h2>
        <p className="giving-intro">
          Your generosity helps us fulfill our mission and serve our community
        </p>

        <div className="giving-options">
          <div className="giving-card card">
            <div className="giving-icon">
              <FaCreditCard />
            </div>
            <h3>Give Online</h3>
            <p>Safe and secure online giving through our payment portal</p>
            <button className="btn btn-primary">Give Now</button>
          </div>

          <div className="giving-card card">
            <div className="giving-icon">
              <FaMobileAlt />
            </div>
            <h3>Text to Give</h3>
            <p>Text GIVE to (555) 123-4567 to give from your mobile phone</p>
            <button className="btn btn-secondary">Learn More</button>
          </div>

          <div className="giving-card card">
            <div className="giving-icon">
              <FaUniversity />
            </div>
            <h3>Bank Transfer</h3>
            <p>Set up recurring giving through direct bank transfer</p>
            <button className="btn btn-secondary">Get Details</button>
          </div>
        </div>

        <div className="giving-info">
          <FaHeart className="heart" />
          <p>
            Victory Life Centre is a 501(c)(3) non-profit organization. 
            All donations are tax-deductible.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Giving
```

---

## 7. Prayer Request Form

**Create: `src/components/PrayerRequest.jsx`**

```jsx
import React, { useState } from 'react'
import { FaPrayingHands } from 'react-icons/fa'
import './PrayerRequest.css'

const PrayerRequest = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    request: '',
    urgent: false,
    anonymous: false
  })

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData({
      ...formData,
      [e.target.name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Send to your prayer team
    alert('Thank you! We will be praying for you.')
    setFormData({ name: '', email: '', request: '', urgent: false, anonymous: false })
  }

  return (
    <section id="prayer" className="prayer section">
      <div className="container">
        <h2 className="section-title">
          <FaPrayingHands /> Prayer Requests
        </h2>
        <p className="prayer-intro">
          We believe in the power of prayer. Share your request with us.
        </p>

        <div className="prayer-content">
          <form className="prayer-form card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required={!formData.anonymous}
                disabled={formData.anonymous}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required={!formData.anonymous}
                disabled={formData.anonymous}
              />
            </div>

            <div className="form-group">
              <label htmlFor="request">Prayer Request *</label>
              <textarea
                id="request"
                name="request"
                value={formData.request}
                onChange={handleChange}
                required
                rows="6"
                placeholder="How can we pray for you?"
              ></textarea>
            </div>

            <div className="form-checkboxes">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="urgent"
                  checked={formData.urgent}
                  onChange={handleChange}
                />
                <span>Urgent prayer needed</span>
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="anonymous"
                  checked={formData.anonymous}
                  onChange={handleChange}
                />
                <span>Submit anonymously</span>
              </label>
            </div>

            <button type="submit" className="btn btn-primary">
              Submit Prayer Request
            </button>
          </form>

          <div className="prayer-info">
            <h3>Our Prayer Team</h3>
            <p>
              Our dedicated prayer team meets regularly to lift up every request. 
              Your request will be handled with care and confidentiality.
            </p>
            <div className="prayer-stats">
              <div className="stat">
                <strong>500+</strong>
                <span>Prayers Answered</span>
              </div>
              <div className="stat">
                <strong>24/7</strong>
                <span>Prayer Coverage</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PrayerRequest
```

---

## 8. Countdown Timer for Events

**Add to Events component:**

```jsx
import React, { useState, useEffect } from 'react'

const EventCountdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({})

  useEffect(() => {
    const timer = setInterval(() => {
      const difference = new Date(targetDate) - new Date()
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  return (
    <div className="countdown">
      <div className="countdown-item">
        <span className="countdown-value">{timeLeft.days || 0}</span>
        <span className="countdown-label">Days</span>
      </div>
      <div className="countdown-item">
        <span className="countdown-value">{timeLeft.hours || 0}</span>
        <span className="countdown-label">Hours</span>
      </div>
      <div className="countdown-item">
        <span className="countdown-value">{timeLeft.minutes || 0}</span>
        <span className="countdown-label">Minutes</span>
      </div>
      <div className="countdown-item">
        <span className="countdown-value">{timeLeft.seconds || 0}</span>
        <span className="countdown-label">Seconds</span>
      </div>
    </div>
  )
}
```

---

## 9. Newsletter Signup

**Add to Footer or Contact:**

```jsx
const Newsletter = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Send to your email service (Mailchimp, etc.)
    alert('Thanks for subscribing!')
    setEmail('')
  }

  return (
    <div className="newsletter">
      <h3>Stay Connected</h3>
      <p>Get weekly updates and inspirational content</p>
      <form onSubmit={handleSubmit} className="newsletter-form">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />
        <button type="submit" className="btn btn-primary">
          Subscribe
        </button>
      </form>
    </div>
  )
}
```

---

## 10. Testimonials Section

**Create: `src/components/Testimonials.jsx`**

```jsx
import React from 'react'
import { FaQuoteLeft } from 'react-icons/fa'
import './Testimonials.css'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "This church has truly changed my life. The love and support I've received here is incredible.",
      role: "Member since 2020"
    },
    {
      name: "Michael Brown",
      text: "The youth program helped my son discover his faith and purpose. We're so grateful!",
      role: "Parent"
    },
    {
      name: "Emily Davis",
      text: "From the moment I walked in, I felt welcomed. This is more than a church, it's family.",
      role: "New Member"
    }
  ]

  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <h2 className="section-title">Testimonials</h2>
        <p className="testimonials-intro">
          Hear from our church family
        </p>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card card">
              <FaQuoteLeft className="quote-icon" />
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-author">
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
```

---

## Integration Checklist

When adding new features:

- [ ] Create component file in `src/components/`
- [ ] Create corresponding CSS file
- [ ] Import component in `App.jsx`
- [ ] Add to App return statement
- [ ] Update navigation if needed (Header.jsx)
- [ ] Test on mobile and desktop
- [ ] Add to README if significant

---

## Performance Tips

1. **Lazy load components:**
```jsx
const Gallery = React.lazy(() => import('./components/Gallery'))

// In App.jsx
<React.Suspense fallback={<div>Loading...</div>}>
  <Gallery />
</React.Suspense>
```

2. **Optimize images:**
- Use WebP format
- Implement lazy loading
- Use responsive images

3. **Code splitting:**
- Vite handles this automatically
- Keep components modular

---

**Ready to enhance your website?** Start with one feature at a time and test thoroughly!
