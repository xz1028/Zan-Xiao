# PhD Application Personal Website

A professional personal website for PhD applications, built with Hugo.

## Features

- ✅ Clean, academic design
- ✅ Mobile responsive
- ✅ Easy to customize
- ✅ Fast loading
- ✅ SEO optimized
- ✅ Free hosting on Netlify/Vercel

## Quick Start

### 1. Install Hugo

**macOS:**
```bash
brew install hugo
```

**Windows:**
```bash
choco install hugo-extended
```

**Linux:**
```bash
sudo apt install hugo
```

### 2. Install Theme

```bash
cd phd-website
git init
git submodule add https://github.com/theNewDynamic/gohugo-theme-ananke.git themes/ananke
```

### 3. Customize Content

Edit the following files with your information:

- `content/_index.md` - Main page content
- `content/projects/_index.md` - Your projects
- `content/contact/_index.md` - Contact information
- `hugo.toml` - Site configuration

### 4. Add Your Photo

Replace `static/images/profile.jpg` with your photo (recommended: 400x400px)

### 5. Preview Locally

```bash
hugo server -D
```

Visit `http://localhost:1313` to preview

### 6. Deploy to Netlify

1. Push to GitHub:
```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

2. Go to [app.netlify.com](https://app.netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Configure:
   - **Build command:** `hugo`
   - **Publish directory:** `public`
6. Click "Deploy site"

### 7. Custom Domain (Optional)

1. In Netlify: Domain settings → Add custom domain
2. Configure DNS:
   ```
   Type: CNAME
   Name: www
   Value: your-site.netlify.app
   ```

## Content Structure

```
phd-website/
├── content/
│   ├── _index.md          # Main page (About, Education, Research, etc.)
│   ├── projects/
│   │   └── _index.md      # Project details
│   └── contact/
│       └── _index.md      # Contact information
├── static/
│   ├── css/
│   │   └── custom.css     # Custom styles
│   └── images/
│       ├── profile.jpg    # Your photo
│       └── hero.jpg       # Background image
├── hugo.toml              # Site configuration
└── README.md
```

## Customization

### Change Colors

Edit `static/css/custom.css`:

```css
:root {
  --primary-color: #2563eb;    /* Change main color */
  --secondary-color: #1e40af;  /* Change secondary color */
}
```

### Add New Sections

1. Create new file in `content/` (e.g., `content/awards.md`)
2. Add to navigation in `hugo.toml`

### Update CV

Replace `static/cv.pdf` with your latest CV

## Updating Your Website

After making changes:

```bash
git add .
git commit -m "Update content"
git push
```

Netlify will automatically rebuild and deploy (usually takes 1-2 minutes)

## Tips for PhD Applications

1. **Keep it professional** - Use academic tone
2. **Highlight research** - Focus on your research experience and interests
3. **Show publications** - List all papers, even under review
4. **Include links** - GitHub, Google Scholar, LinkedIn
5. **Mobile-friendly** - Many professors will view on mobile
6. **Fast loading** - Optimize images (< 500KB each)
7. **Update regularly** - Add new papers, projects, awards

## Troubleshooting

**Hugo not found:**
```bash
# Make sure Hugo is in your PATH
echo $PATH
hugo version
```

**Theme not loading:**
```bash
# Initialize git and add theme
git init
git submodule add https://github.com/theNewDynamic/gohugo-theme-ananke.git themes/ananke
```

**Build errors:**
```bash
# Clean and rebuild
hugo --cleanBuild
hugo server -D
```

## Resources

- [Hugo Documentation](https://gohugo.io/documentation/)
- [Netlify Docs](https://docs.netlify.com/)
- [Academic Website Examples](https://github.com/academicpages/academicpages.github.io)

## License

MIT License - Feel free to use and modify

---

**Good luck with your PhD applications! 🎓**
