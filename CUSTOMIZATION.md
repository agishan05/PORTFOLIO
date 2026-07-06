# 🎨 Quick Customization Guide

## Find and Replace These Items

### 1. **Personal Information**
Find these in `index.html` and update with your details:

```
Kabhilan L                           → Your Full Name
kabhikabhilan@gmail.com             → Your Email
+91 6369633916                      → Your Phone
linkedin.com/in/kabhilan-l-550634283 → Your LinkedIn
github.com                          → Your GitHub
```

### 2. **Hero Section Text**
Located in `<!-- Hero Section -->`

```html
<h1>Hi, I'm <span class="typing-text"></span></h1>
<p class="hero-subtitle">Web Developer & UI/UX Designer</p>
<p class="hero-description">
    I'm a motivated and detail-oriented computer science graduate...
</p>
```

### 3. **About Section**
Update the career objective and highlights in `<!-- About Section -->`

### 4. **Skills Section**
Add/remove/update skills in `<!-- Skills Section -->`
- Modify skill names
- Change progress bar widths (currently 70-85%)
- Add new categories or skills

### 5. **Education Section**
Update your education details in `<!-- Education Section -->`
- Degree name and institute
- Years
- Percentage/CGPA
- Add more education entries if needed

### 6. **Projects Section**
Update all 3 projects in `<!-- Projects Section -->`
- Project title
- Description
- Technologies (tech-tag)
- Features
- Year
- GitHub and Live Demo links

### 7. **Experience Section**
Update in `<!-- Experience Section -->`
- Company name: "Zidio Development"
- Position: "UI/UX Designer Intern"
- Duration: "Aug 2025 - Nov 2025"
- Responsibilities: bullet points

### 8. **Achievements Section**
Update achievements and certifications in `<!-- Achievements Section -->`

### 9. **Contact Information**
Update email, phone, and social links in `<!-- Contact Section -->`

---

## 🎨 Design Customization

### Change Color Scheme
Edit these variables in `css/style.css`:

```css
:root {
    --primary-color: #6366f1;        /* Main brand color */
    --secondary-color: #ec4899;      /* Accent color 1 */
    --accent-color: #f59e0b;         /* Accent color 2 */
    --dark-bg: #0f172a;              /* Dark mode background */
    --light-bg: #f8fafc;             /* Light mode background */
}
```

### Popular Color Combinations

**Purple & Pink (Current)**
- Primary: #6366f1
- Secondary: #ec4899
- Accent: #f59e0b

**Blue & Green**
- Primary: #0ea5e9
- Secondary: #10b981
- Accent: #f59e0b

**Red & Orange**
- Primary: #ef4444
- Secondary: #f97316
- Accent: #fbbf24

**Teal & Purple**
- Primary: #14b8a6
- Secondary: #a855f7
- Accent: #f59e0b

### Change Font Family
In `css/style.css`, modify:
```css
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

Try: 'Poppins', 'Inter', 'Roboto', 'Sora', 'Plus Jakarta Sans'

---

## 📷 Image Updates

### 1. Profile Photo
- Replace: `assets/profile.jpg`
- Size: 400x400px or larger
- Format: JPG or PNG
- Location: Hero section

### 2. Project Images
- `assets/project1.png` - Code Repository
- `assets/project2.png` - Patient Sphere
- `assets/project3.png` - Antenna
- Recommended: 400x300px each

### 3. Favicon (Optional)
Add to `assets/` folder and link in `<head>`:
```html
<link rel="icon" href="assets/favicon.ico">
```

---

## 📄 Content Updates

### Update Typing Animation
In `js/script.js`, modify:
```javascript
const texts = ['Kabhilan L', 'Web Developer', 'UI/UX Designer', 'Tech Enthusiast'];
```

### Update Services
In `<!-- Services Section -->`, modify or add new services

### Update "Why Hire Me" Section
In `<!-- Why Hire Me Section -->`, update the 6 cards

---

## 🔗 Add Download Resume

1. Add your `resume.pdf` to `assets/` folder
2. Update function in `js/script.js`:

```javascript
function downloadResume() {
    const link = document.createElement('a');
    link.href = 'assets/resume.pdf';
    link.download = 'Kabhilan_Resume.pdf';
    link.click();
}
```

---

## 📱 Test Checklist

After making changes:

- [ ] All links working (email, phone, socials)
- [ ] Profile photo displaying
- [ ] Project images visible
- [ ] Mobile menu working
- [ ] Dark mode toggle functioning
- [ ] Contact form validating
- [ ] Smooth scrolling working
- [ ] Animations smooth on mobile
- [ ] No console errors (F12)
- [ ] Text readable on all devices

---

## 🚀 Performance Tips

1. **Optimize Images**: Compress JPG/PNG files
2. **Minify Code**: Remove unnecessary whitespace (optional)
3. **Cache Busting**: Add `?v=1` to CSS/JS if caching issues
4. **Lazy Loading**: Add `loading="lazy"` to images

---

## 📈 SEO Improvements

Update in `<head>` of `index.html`:

```html
<meta name="description" content="Your description here">
<meta name="keywords" content="web developer, UI/UX designer, freelancer">
<title>Your Name | Web Developer & UI/UX Designer</title>
```

---

## 🔐 Security Checklist

- ✅ No personal secrets in files
- ✅ External links safe
- ✅ No localStorage sensitive data
- ✅ Form data sent to trusted service
- ✅ No eval() or innerHTML with user input

---

## 📞 Quick Links to Update

| Item | Find In | Location |
|------|---------|----------|
| Name | index.html | Line ~25 (logo), ~85 (hero) |
| Email | index.html | Line ~550 (contact) |
| Phone | index.html | Line ~560 (contact) |
| LinkedIn | Multiple | index.html |
| GitHub | Multiple | index.html |
| Education | index.html | Line ~420 (education) |
| Projects | index.html | Line ~470 (projects) |
| Skills | index.html | Line ~350 (skills) |

---

## 🎯 Before Publishing

1. Update all personal information
2. Add real profile photo
3. Add project screenshots/images
4. Test on mobile device
5. Check all links
6. Verify contact form
7. Test dark mode
8. Check browser compatibility
9. Optimize images
10. Update resume link
11. Add to GitHub
12. Deploy to hosting
13. Share with network!

---

**You're all set! Your portfolio is ready to customize and deploy. Good luck! 🚀**
