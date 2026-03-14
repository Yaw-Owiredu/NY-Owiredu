# Quick Start Guide - Victory Life Centre Website

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
The terminal will show you a local URL (typically `http://localhost:5173`)
Open this URL in your browser to see the website!

## 📋 What You'll See

Your website includes:
- **Hero Section** - Beautiful welcome banner with call-to-action buttons
- **About Us** - Church mission and core values
- **Service Times** - Weekly service schedule
- **Ministries** - Overview of church ministries
- **Events** - Upcoming events and activities
- **Contact Form** - Get in touch section with contact information
- **Footer** - Quick links and additional info

## 🎨 Customizing Your Website

### Change Colors
Edit `src/index.css` and modify these variables:
```css
:root {
  --primary-color: #8B4513;      /* Main brand color */
  --secondary-color: #D4AF37;    /* Accent color */
  --accent-color: #FFA500;       /* Highlights */
}
```

### Update Content
- **Church Name**: Edit in `src/components/Header.jsx` and `src/components/Footer.jsx`
- **Service Times**: Edit `src/components/Services.jsx`
- **Events**: Edit `src/components/Events.jsx`
- **Ministries**: Edit `src/components/Ministries.jsx`
- **Contact Info**: Edit `src/components/Contact.jsx`
- **About Section**: Edit `src/components/About.jsx`

### Add Your Logo
1. Place your logo image in the `public` folder
2. Edit `src/components/Header.jsx` to add an `<img>` tag in the logo div

## 🌐 Deploy Your Website

### Build for Production
```bash
npm run build
```
This creates a `dist` folder with optimized files ready for deployment.

### Deploy Options
You can deploy to:
- **Netlify**: Drag and drop the `dist` folder at netlify.com
- **Vercel**: Connect your GitHub repo at vercel.com
- **GitHub Pages**: Use GitHub Actions to deploy
- **Any web hosting**: Upload the `dist` folder contents

## 📱 Features

✅ Fully Responsive - Works on all devices
✅ Smooth Scrolling Navigation
✅ Modern Animations
✅ Contact Form
✅ Social Media Links
✅ Mobile Menu
✅ Fast Loading
✅ SEO Friendly

## 🆘 Troubleshooting

**Dependencies not installing?**
- Make sure you have Node.js 14+ installed
- Try deleting `node_modules` folder and running `npm install` again

**Server not starting?**
- Check if port 5173 is already in use
- Try `npm run dev -- --port 3000` to use a different port

**Build errors?**
- Make sure all files are saved
- Check the console for specific error messages

## 💡 Tips

- Use `Ctrl + C` in the terminal to stop the development server
- Changes are hot-reloaded automatically while the dev server is running
- Check browser console (F12) for any JavaScript errors

## 📞 Need Help?

- Check the main README.md for detailed documentation
- Review component files for inline comments
- Each component has its own CSS file for easy styling

Enjoy your new church website! 🎉
