# Victory Life Centre Website

A modern, responsive React website for Victory Life Centre church, featuring a clean design with smooth animations and an intuitive user experience.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean and professional design with smooth animations
- **Interactive Navigation**: Smooth scrolling between sections
- **Service Times**: Display of all church service schedules
- **Ministries Section**: Overview of various church ministries
- **Events Calendar**: Upcoming events and activities
- **Contact Form**: Easy way for visitors to get in touch
- **Social Media Integration**: Links to church social media profiles

## Tech Stack

- React 18
- Vite (Build tool)
- React Icons
- CSS3 with custom properties
- Modern JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or extract the project files

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

To create a production build:
```bash
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

To preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
victory-life-centre-clone/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── Hero.jsx
│   │   ├── Hero.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Services.jsx
│   │   ├── Services.css
│   │   ├── Ministries.jsx
│   │   ├── Ministries.css
│   │   ├── Events.jsx
│   │   ├── Events.css
│   │   ├── Contact.jsx
│   │   ├── Contact.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Customization

### Colors

The color scheme can be customized by editing the CSS custom properties in `src/index.css`:

```css
:root {
  --primary-color: #8B4513;
  --primary-dark: #654321;
  --secondary-color: #D4AF37;
  --accent-color: #FFA500;
  /* ... other colors */
}
```

### Content

Update the content in each component file:
- **Services times**: `src/components/Services.jsx`
- **Events**: `src/components/Events.jsx`
- **Ministries**: `src/components/Ministries.jsx`
- **Contact info**: `src/components/Contact.jsx`
- **About section**: `src/components/About.jsx`

### Images

To add background images:
1. Place your images in the `public` folder
2. Update the CSS files with the correct image paths

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for modification and use.

## Contact

For questions or support, please contact Victory Life Centre at info@victorylifecentre.org
