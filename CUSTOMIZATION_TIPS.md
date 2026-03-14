# Customization Tips - Victory Life Centre Website

## 🎨 Quick Customization Guide

This guide will help you personalize your website to match your church's brand and content.

---

## 1. Changing Church Name

### Update in 3 files:

**File: `src/components/Header.jsx`** (Line 26)
```jsx
<div className="logo">
  <h2>Victory Life Centre</h2>  {/* Change this */}
</div>
```

**File: `src/components/Footer.jsx`** (Line 11)
```jsx
<h3>Victory Life Centre</h3>  {/* Change this */}
```

**File: `index.html`** (Line 6)
```html
<title>Victory Life Centre</title>  {/* Change this */}
```

---

## 2. Updating Color Scheme

**File: `src/index.css`** (Lines 7-16)

```css
:root {
  --primary-color: #8B4513;      /* Main brand color - Change this */
  --primary-dark: #654321;       /* Darker shade - Change this */
  --secondary-color: #D4AF37;    /* Accent/highlights - Change this */
  --accent-color: #FFA500;       /* Additional accent - Change this */
  /* ... other colors */
}
```

**Quick Color Schemes:**

### Scheme 1: Blue & Gold (Traditional)
```css
--primary-color: #1E3A8A;
--primary-dark: #1E40AF;
--secondary-color: #F59E0B;
--accent-color: #FBBF24;
```

### Scheme 2: Purple & White (Modern)
```css
--primary-color: #7C3AED;
--primary-dark: #5B21B6;
--secondary-color: #A78BFA;
--accent-color: #C4B5FD;
```

### Scheme 3: Green & Earth Tones (Natural)
```css
--primary-color: #065F46;
--primary-dark: #064E3B;
--secondary-color: #10B981;
--accent-color: #34D399;
```

---

## 3. Adding Your Church Logo

### Step 1: Add logo file
Place your logo in the `public` folder:
- `public/logo.png` (recommended size: 200x60px)

### Step 2: Update Header
**File: `src/components/Header.jsx`** (Line 26)

Replace:
```jsx
<div className="logo">
  <h2>Victory Life Centre</h2>
</div>
```

With:
```jsx
<div className="logo">
  <img src="/logo.png" alt="Victory Life Centre" style={{height: '50px'}} />
</div>
```

### Step 3: Update CSS (optional)
**File: `src/components/Header.css`**

Add:
```css
.logo img {
  height: 50px;
  width: auto;
  transition: transform 0.3s ease;
}

.logo img:hover {
  transform: scale(1.05);
}
```

---

## 4. Changing Hero Background

### Option A: Use Your Own Image

1. **Add image to public folder:**
   - Save as `public/hero-bg.jpg`
   - Recommended size: 1920x1080px
   - Compress it first (use TinyPNG.com)

2. **Update Hero.css:**
   **File: `src/components/Hero.css`** (Line 8)

Replace the background-image line:
```css
.hero {
  background-image: 
    linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
    url('/hero-bg.jpg');  /* Your image */
  background-size: cover;
  background-position: center;
}
```

### Option B: Use Unsplash (Free Images)

```css
.hero {
  background-image: 
    linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
    url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1920');
}
```

**Good Unsplash Search Terms:**
- Church interior
- Worship
- Hands raised
- Community gathering
- Sunset cross

---

## 5. Updating Hero Text

**File: `src/components/Hero.jsx`**

```jsx
<h1 className="hero-title">Welcome to Victory Life Centre</h1>
<p className="hero-subtitle">
  A Place of Hope, Faith, and Transformation
</p>
<p className="hero-description">
  Join us as we grow together in faith, serve our community, and experience 
  the transforming power of God's love.
</p>
```

Change these to match your church's message!

---

## 6. Modifying Service Times

**File: `src/components/Services.jsx`** (Line 6)

```jsx
const services = [
  {
    title: "Sunday Morning Service",      // Change title
    time: "10:00 AM - 12:00 PM",         // Change time
    day: "Every Sunday",                  // Change day
    description: "Join us for powerful worship..." // Change description
  },
  // Add or remove services as needed
]
```

**To add a new service:**
```jsx
{
  title: "Saturday Evening Service",
  time: "6:00 PM - 8:00 PM",
  day: "Every Saturday",
  description: "Casual worship service with contemporary music"
}
```

---

## 7. Updating Events

**File: `src/components/Events.jsx`** (Line 6)

```jsx
const events = [
  {
    title: "Easter Celebration",           // Event name
    date: "April 20, 2026",               // Event date
    time: "10:00 AM",                     // Event time
    location: "Main Sanctuary",           // Event location
    description: "Join us for...",        // Event description
    featured: true                        // Makes it highlighted
  },
  // Add more events
]
```

**Keep events current:**
- Update monthly
- Remove past events
- Set `featured: true` for main events

---

## 8. Customizing Ministries

**File: `src/components/Ministries.jsx`** (Line 6)

```jsx
const ministries = [
  {
    icon: <FaChild />,                    // Icon (from react-icons/fa)
    title: "Children's Ministry",         // Ministry name
    description: "Nurturing the next...", // Description
    age: "Ages 3-12"                      // Age group
  },
  // Modify or add ministries
]
```

**Available Icons:** (import from 'react-icons/fa')
- `FaChild` - Children
- `FaUsers` - Groups
- `FaGuitar` - Music/Worship
- `FaBible` - Bible Study
- `FaHandsHelping` - Outreach
- `FaPrayingHands` - Prayer
- `FaHeart` - Care/Counseling
- `FaGlobe` - Missions

---

## 9. Updating Contact Information

**File: `src/components/Contact.jsx`**

### Address (Line 46)
```jsx
<p>123 Faith Street<br />Victory City, VC 12345</p>
```

### Phone (Line 56)
```jsx
<p>+1 (555) 123-4567</p>
```

### Email (Line 66)
```jsx
<p>info@victorylifecentre.org</p>
```

### Social Media (Line 74-77)
```jsx
<a href="https://facebook.com/yourchurch" className="social-icon">
  <FaFacebook />
</a>
```

Update the `href` attributes with your actual social media links.

---

## 10. Modifying About Section

**File: `src/components/About.jsx`** (Lines 26-41)

Update the three paragraphs with your church's story:

```jsx
<p>
  Victory Life Centre is a vibrant, Spirit-filled church...
  {/* Replace with your church's history */}
</p>
<p>
  Our mission is to create an environment...
  {/* Replace with your mission statement */}
</p>
<p>
  Whether you're exploring faith...
  {/* Replace with your welcome message */}
</p>
```

### Update Core Values (Line 8)

```jsx
const values = [
  {
    icon: <FaHeart />,
    title: "Love",                    // Change title
    description: "We are committed..." // Change description
  },
  // Modify all 4 values
]
```

---

## 11. Adding Google Maps

**File: `src/components/Contact.jsx`**

Add after the contact-info div (around line 80):

```jsx
<div className="map-container">
  <iframe
    src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
    width="100%"
    height="400"
    style={{border: 0, borderRadius: '15px'}}
    allowFullScreen=""
    loading="lazy"
  ></iframe>
</div>
```

**To get embed code:**
1. Go to Google Maps
2. Search for your address
3. Click "Share" → "Embed a map"
4. Copy the iframe src URL

---

## 12. Font Changes

**File: `index.html`** (Line 7-9)

Current font: Inter

To use a different Google Font:
```html
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
```

**Then update `src/index.css`** (Line 17):
```css
font-family: 'Montserrat', sans-serif;
```

**Popular Church Fonts:**
- Montserrat - Modern, clean
- Raleway - Elegant, sophisticated
- Open Sans - Friendly, readable
- Lato - Professional, warm
- Playfair Display - Traditional, classic (headings only)

---

## 13. Button Styles

**File: `src/index.css`** (Lines 84-106)

Customize button appearance:

```css
.btn-primary {
  background: var(--gradient-primary);
  color: var(--text-light);
  padding: 1rem 2rem;              /* Size */
  border-radius: 50px;             /* Roundness (try 8px for square) */
  font-weight: 600;                /* Text weight */
}
```

---

## 14. Animation Speed

**File: `src/components/Hero.css`** (Line 37)

Adjust animation duration:

```css
@keyframes fadeInUp {
  /* Change 1s to 0.5s for faster, 2s for slower */
}

.hero-title {
  animation: fadeInUp 1s ease-out;  /* Change this */
}
```

To disable animations:
```css
.hero-title {
  animation: none;
}
```

---

## 15. Mobile Menu Color

**File: `src/components/Header.css`** (Line 86)

```css
.nav-links {
  background: rgba(255, 255, 255, 0.98);  /* Change background */
}
```

Try:
- `rgba(139, 69, 19, 0.98)` - Dark brown
- `rgba(26, 26, 46, 0.98)` - Dark blue/black
- Keep text color contrasting!

---

## Quick Testing Checklist

After making changes:

- [ ] Save all files
- [ ] Check browser - changes should auto-reload
- [ ] Test on mobile (browser dev tools, F12 → device toolbar)
- [ ] Verify all links work
- [ ] Check spelling/grammar
- [ ] Test contact form
- [ ] View on actual phone/tablet
- [ ] Check load time
- [ ] Test all navigation buttons

---

## Pro Tips

### 1. Use Browser DevTools
- Press F12 in browser
- Click element inspector (top-left icon)
- Click any element on page
- See which CSS file controls it
- Edit live to test changes

### 2. Keep Backups
Before major changes:
```bash
git add .
git commit -m "Before customization"
```

### 3. Test Incrementally
- Make one change at a time
- Test immediately
- If something breaks, you know what caused it

### 4. Compress Images
Before adding images:
- Use TinyPNG.com or ImageOptim
- Aim for < 200KB per image
- Use JPG for photos, PNG for logos

### 5. Mobile-First Mindset
- Most visitors use phones
- Test mobile view regularly
- Ensure buttons are tap-friendly
- Keep text readable on small screens

---

## Common Customization Mistakes

❌ **Forgetting to update Footer** - Update church name there too!
❌ **Huge images** - Always compress before adding
❌ **Breaking responsive design** - Test mobile after changes
❌ **Inconsistent colors** - Use CSS variables, not hardcoded colors
❌ **Not testing links** - Verify all social media and contact links
❌ **Outdated events** - Remove or update old events regularly

---

## Need More Help?

- Check component files - they have helpful comments
- Use browser DevTools to inspect elements
- Google: "React how to [what you want to do]"
- The code is well-organized and easy to modify!

---

**Happy Customizing!** 🎨

Remember: Start small, test often, and don't be afraid to experiment!
