# Deployment Guide - Victory Life Centre Website

## 🌐 How to Deploy Your Website

Your website is ready to deploy! Choose one of these popular options:

---

## Option 1: Netlify (Recommended - Easiest)

### Method A: Drag & Drop (No Account Needed)

1. **Build your site:**
   ```bash
   npm run build
   ```

2. **Visit Netlify Drop:**
   - Go to: https://app.netlify.com/drop
   - Drag and drop the `dist` folder onto the page
   - Your site will be live instantly!
   - You'll get a random URL like: `https://random-name-12345.netlify.app`

3. **Optional - Custom Domain:**
   - Create a free Netlify account
   - Claim your site
   - Add a custom domain in Site Settings

### Method B: Continuous Deployment (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect to Netlify:**
   - Go to: https://app.netlify.com
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub account
   - Select your repository
   - Build settings:
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`
   - Click "Deploy site"

3. **Automatic Updates:**
   - Every time you push to GitHub, Netlify automatically rebuilds and deploys!

---

## Option 2: Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow the prompts:**
   - Login/create account
   - Answer setup questions
   - Your site will be deployed instantly!

**OR use the Vercel Dashboard:**
- Go to: https://vercel.com
- Click "Add New Project"
- Import your GitHub repository
- Vercel auto-detects Vite settings
- Click "Deploy"

---

## Option 3: GitHub Pages

1. **Install gh-pages package:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json:**
   Add these lines:
   ```json
   {
     "homepage": "https://YOUR_USERNAME.github.io/YOUR_REPO_NAME",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js:**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/YOUR_REPO_NAME/'
   })
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to your repo settings
   - Navigate to "Pages"
   - Select source: `gh-pages` branch
   - Your site will be live at the homepage URL!

---

## Option 4: Traditional Web Hosting (cPanel, FTP)

1. **Build your site:**
   ```bash
   npm run build
   ```

2. **Upload files:**
   - Connect via FTP (FileZilla, etc.)
   - Upload **everything inside the `dist` folder**
   - Place files in `public_html` or `www` directory

3. **Configure:**
   - Ensure your hosting supports SPAs (Single Page Applications)
   - Add `.htaccess` file for proper routing (Apache):
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

---

## Option 5: Cloudflare Pages

1. **Push to GitHub** (see Netlify instructions above)

2. **Connect to Cloudflare:**
   - Go to: https://pages.cloudflare.com
   - Click "Create a project"
   - Connect your GitHub repository
   - Build settings:
     - **Build command:** `npm run build`
     - **Build output directory:** `dist`
   - Click "Save and Deploy"

3. **Benefits:**
   - Free SSL
   - Global CDN
   - Unlimited bandwidth
   - Lightning-fast performance

---

## Pre-Deployment Checklist

Before deploying, make sure to:

- [ ] **Update all content** (church name, contact info, etc.)
- [ ] **Test the build locally:**
  ```bash
  npm run build
  npm run preview
  ```
- [ ] **Test on multiple devices** (mobile, tablet, desktop)
- [ ] **Add your church logo** (replace placeholder)
- [ ] **Update colors** to match your branding
- [ ] **Connect contact form** to email service
- [ ] **Add real images** (compress them first!)
- [ ] **Update meta tags** in `index.html` for SEO:
  ```html
  <title>Victory Life Centre - Welcome</title>
  <meta name="description" content="Your church description">
  ```
- [ ] **Test all links** and buttons
- [ ] **Add Google Analytics** (optional)
- [ ] **Set up custom domain** (optional)

---

## Custom Domain Setup

### For Netlify:
1. Go to Site Settings → Domain Management
2. Click "Add custom domain"
3. Follow DNS configuration instructions
4. Wait for DNS propagation (can take up to 48 hours)

### For Vercel:
1. Go to your project → Settings → Domains
2. Add your domain
3. Configure DNS records as shown
4. SSL certificate auto-generated

### DNS Configuration (General):
Point your domain to your hosting:
- **A Record:** Points to IP address
- **CNAME Record:** Points to URL (like `yoursite.netlify.app`)

Most registrars (GoDaddy, Namecheap, etc.) have simple interfaces for this.

---

## Post-Deployment Tips

### 1. Set Up SSL (HTTPS)
- Most modern hosts provide free SSL (Let's Encrypt)
- Netlify/Vercel/Cloudflare auto-enable SSL
- For traditional hosting, enable in cPanel

### 2. Connect Contact Form
Use one of these services:
- **Formspree** - https://formspree.io (easiest)
- **EmailJS** - https://www.emailjs.com
- **Netlify Forms** - Built-in if using Netlify
- **Custom backend** - Your own server

Example with Formspree:
```jsx
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  {/* your form fields */}
</form>
```

### 3. Add Analytics
Add Google Analytics to `index.html`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### 4. Performance Optimization
- Compress images (use TinyPNG, ImageOptim)
- Enable caching on your host
- Use a CDN (most modern hosts include this)
- Monitor with Google PageSpeed Insights

### 5. SEO Optimization
- Add proper meta tags
- Create a sitemap.xml
- Submit to Google Search Console
- Add structured data (Schema.org)

---

## Troubleshooting

### Build Fails
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `rm -rf dist node_modules/.vite`
- Check for typos in component imports

### Site Shows Blank Page
- Check browser console for errors (F12)
- Verify base URL in vite.config.js matches deployment path
- Ensure all files from `dist` folder are uploaded

### Routes Don't Work
- Configure your host for SPA (see .htaccess above)
- For Netlify, add `_redirects` file in `public` folder:
  ```
  /*    /index.html   200
  ```

### Forms Don't Submit
- Connect to a form service (Formspree, EmailJS)
- Or set up a backend API endpoint
- Update the form action/onSubmit handler

---

## Maintenance

### Regular Updates
- Keep dependencies updated: `npm update`
- Test after updates: `npm run build`
- Update content regularly (events, etc.)

### Backups
- Use Git for version control
- Keep a local copy of your code
- Some hosts offer automatic backups

### Monitoring
- Set up uptime monitoring (UptimeRobot, Pingdom)
- Check analytics monthly
- Update content regularly to keep visitors engaged

---

## Cost Breakdown

### Free Options
- **Netlify**: Free tier includes 100GB bandwidth/month
- **Vercel**: Free for personal/non-commercial
- **GitHub Pages**: Completely free
- **Cloudflare Pages**: Free unlimited requests

### Paid Options
- **Custom Domain**: $10-15/year
- **Email Hosting**: $5-10/month (Google Workspace, etc.)
- **Premium Hosting**: $5-20/month (if needed)
- **Form Service**: Usually free tier available

**Recommendation:** Start with Netlify free tier + custom domain ($12/year total)

---

## Next Steps

1. ✅ Build your site: `npm run build`
2. ✅ Choose a deployment platform
3. ✅ Deploy your site
4. ✅ Set up custom domain (optional)
5. ✅ Connect contact form
6. ✅ Add analytics
7. ✅ Share with your congregation!

---

## Support Resources

- **Netlify Docs**: https://docs.netlify.com
- **Vercel Docs**: https://vercel.com/docs
- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev

---

**Congratulations!** You're ready to launch your church website! 🚀

If you encounter any issues, refer to the platform-specific documentation or check the troubleshooting section above.
