# 🌾 Safial Muntasir Sadi - Portfolio Website

A modern, professional portfolio website for agricultural researcher and environmental advocate Safial Muntasir Sadi.

## 🚀 Features

- **Responsive Design** - Works beautifully on all devices
- **Modern UI/UX** - Clean, professional interface with smooth animations
- **Dynamic Content** - Easy to update via JSON data file
- **Photo Gallery** - Interactive slideshow with thumbnails
- **Contact Section** - Built-in contact form
- **Fast Loading** - Optimized performance

## 📁 File Structure

```
portfolio/
├── index.html              # Main portfolio page
├── script.js               # JavaScript functionality
├── styles.css              # All styling
├── portfolio-data.json     # Portfolio content data
├── init-data.js            # Initial data setup
├── assets/
│   └── images/
│       └── personal/       # All personal photos (26 images)
├── docs/
│   └── *.pdf              # CV and documents
└── uploads/
    ├── gallery/           # Gallery uploads
    └── profile/           # Profile uploads
```

## 🎯 Quick Start

### Option 1: Open Directly (Simplest)
Just double-click `index.html` to open in your browser.

### Option 2: Use a Local Server (Recommended)
For proper JSON loading and all features to work:

```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📝 Updating Content

All content is managed through `portfolio-data.json`. Edit this file to update:

- **Profile Information** - Name, title, contact details
- **Publications** - Research papers and articles
- **Achievements** - Awards and honors
- **Leadership** - Roles and volunteering
- **Expertise** - Skills and areas of expertise
- **Gallery** - Photo collection

### Example: Adding a New Publication

```json
{
  "id": "pub6",
  "title": "New Research Title",
  "journal": "Journal Name",
  "year": "2024",
  "description": "Brief description of the research",
  "link": "https://link-to-paper.com",
  "badge": "Featured"
}
```

## 🖼️ Adding Images

1. Add your images to `assets/images/personal/`
2. Update the path in `portfolio-data.json`:
   ```json
   "url": "assets/images/personal/your-image.jpg"
   ```

## 🎨 Customization

### Colors
Edit CSS variables in `styles.css` (lines 3-23):
```css
:root {
    --primary: #2d5016;
    --primary-dark: #1e3610;
    /* ... more colors ... */
}
```

### Fonts
Current fonts: Inter (body) and Playfair Display (headings)
- Change in `index.html` (lines 8-10)

## 🌐 Deployment

### GitHub Pages
1. Create a GitHub repository
2. Push your code
3. Go to Settings → Pages
4. Select main branch
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Netlify
1. Drag and drop the folder to [netlify.com](https://netlify.com)
2. Your site is live instantly!

### Other Hosting
Upload all files to any web hosting service (static hosting is sufficient).

## 📱 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## 📄 License

Personal portfolio - All rights reserved by Safial Muntasir Sadi

## 👤 Contact

- **Email**: safial.sadi@example.com
- **Location**: Bangladesh

---

**Made with ❤️ for agricultural research and environmental advocacy**
