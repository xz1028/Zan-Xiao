# 🚀 Quick Start Guide

Get your PhD application website online in 10 minutes!

## Step 1: Install Hugo (2 minutes)

**macOS:**
```bash
brew install hugo
```

**Windows:**
```powershell
choco install hugo-extended
```

**Verify:**
```bash
hugo version
```

---

## Step 2: Initialize Project (1 minute)

```bash
cd ~/phd-website
git init
git submodule add https://github.com/theNewDynamic/gohugo-theme-ananke.git themes/ananke
```

---

## Step 3: Customize Your Info (5 minutes)

### A. Edit `hugo.toml`

Replace these lines:
```toml
baseURL = 'https://yourusername.netlify.app/'
title = 'Your Name - PhD Applicant'
```

### B. Edit `content/_index.md`

Replace ALL placeholders like:
- `[Your Name]` → Your actual name
- `[Your Field]` → e.g., Computer Science
- `[Your Research Area]` → e.g., Machine Learning
- `[Your University]` → Your school name

### C. Add Your Photo

1. Take a professional headshot
2. Save as `static/images/profile.jpg`
3. Recommended: 400x400px, square

### D. Add Your CV

1. Save CV as PDF
2. Place at `static/cv.pdf`

---

## Step 4: Preview (1 minute)

```bash
hugo server -D
```

Open: http://localhost:1313

Look good? Press `Ctrl + C` to stop.

---

## Step 5: Deploy to Netlify (1 minute)

### A. Push to GitHub

```bash
git add .
git commit -m "Initial website"
git remote add origin https://github.com/yourusername/phd-website.git
git push -u origin main
```

### B. Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com)
2. **Add new site** → **Import from GitHub**
3. Select your repo
4. Settings:
   - Build command: `hugo`
   - Publish directory: `public`
5. **Deploy**

✅ Done! Your site is live at `https://random-name.netlify.app`

### C. Change URL (Optional)

1. **Site settings** → **General** → **Change site name**
2. Enter: `yourname-phd`
3. Site is now: `https://yourname-phd.netlify.app`

---

## Step 6: Update Your Website

Whenever you make changes:

```bash
git add .
git commit -m "Update publications"
git push
```

Netlify auto-deploys in ~1 minute!

---

## Common Tasks

### Add a publication

Edit `content/_index.md`, find Publications section:

```markdown
1. **Your Name**, Co-author. "Paper Title." *Conference*, 2024.
   [[Paper](link)] [[Code](link)]
```

### Add a project

Create `content/projects/new-project.md`:

```markdown
---
title: "Project Title"
date: 2024-01-01
---

Description of your project...
```

### Update CV

Replace `static/cv.pdf` with new version.

### Change colors

Edit `static/css/custom.css`:

```css
:root {
  --primary-color: #2563eb;  /* Change this */
}
```

---

## Checklist Before Applying

- [ ] Professional photo added
- [ ] All placeholder text replaced
- [ ] CV uploaded
- [ ] Publications listed
- [ ] Research interests clear
- [ ] Contact info correct
- [ ] Links working (GitHub, LinkedIn, etc.)
- [ ] Mobile-friendly (test on phone)
- [ ] Fast loading (images < 500KB each)

---

## Need Help?

See `SETUP_GUIDE.md` for detailed instructions.

---

**You're ready! Share your website with PhD programs! 🎓**
