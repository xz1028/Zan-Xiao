# Complete Setup Guide

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Install Hugo](#install-hugo)
3. [Initialize Project](#initialize-project)
4. [Customize Your Website](#customize-your-website)
5. [Preview Locally](#preview-locally)
6. [Deploy to Netlify](#deploy-to-netlify)
7. [Custom Domain](#custom-domain)
8. [Continuous Deployment](#continuous-deployment)
9. [Updating Your Website](#updating-your-website)
10. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you start, make sure you have:

- [ ] GitHub account (free)
- [ ] Netlify account (free)
- [ ] Git installed on your computer
- [ ] Text editor (VS Code recommended)

---

## Install Hugo

### macOS (using Homebrew)

```bash
# Install Homebrew if you haven't already
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Hugo
brew install hugo

# Verify installation
hugo version
```

### Windows (using Chocolatey)

```powershell
# Install Chocolatey if you haven't already
# Run PowerShell as Administrator
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# Install Hugo
choco install hugo-extended

# Verify installation
hugo version
```

### Linux (Ubuntu/Debian)

```bash
# Install Hugo
sudo apt update
sudo apt install hugo

# Verify installation
hugo version
```

### Manual Installation

If the above methods don't work:

1. Go to [Hugo Releases](https://github.com/gohugoio/hugo/releases)
2. Download the appropriate version for your OS
3. Extract and add to your PATH

---

## Initialize Project

### Step 1: Navigate to your project

```bash
cd ~/phd-website
```

### Step 2: Initialize Git

```bash
git init
```

### Step 3: Add the theme

```bash
git submodule add https://github.com/theNewDynamic/gohugo-theme-ananke.git themes/ananke
```

### Step 4: Verify structure

Your project should look like this:

```
phd-website/
├── content/
├── static/
├── themes/
│   └── ananke/
├── hugo.toml
└── ...
```

---

## Customize Your Website

### 1. Update Personal Information

Edit `hugo.toml`:

```toml
baseURL = 'https://yourusername.netlify.app/'
title = 'Your Name - PhD Applicant'

[params]
  author = 'Your Name'
  description = 'PhD Applicant in [Your Field]'
```

### 2. Edit Main Content

Edit `content/_index.md`:

Replace all placeholder text with your actual information:
- Your name
- Research interests
- Education background
- Research experience
- Publications
- Skills
- Awards
- Contact information

### 3. Add Your Photo

1. Take a professional headshot (recommended: 400x400px)
2. Save as `static/images/profile.jpg`
3. Update the image path in `content/_index.md`

### 4. Add Your CV

1. Save your CV as PDF
2. Place it at `static/cv.pdf`
3. The link in your content will automatically work

### 5. Customize Colors (Optional)

Edit `static/css/custom.css`:

```css
:root {
  --primary-color: #2563eb;    /* Main color */
  --secondary-color: #1e40af;  /* Secondary color */
  --text-color: #1f2937;       /* Text color */
}
```

### 6. Add Projects

Edit `content/projects/_index.md` with your research projects.

For detailed project pages, create new files in `content/projects/`:

```bash
# Example: Add a new project
touch content/projects/my-project.md
```

---

## Preview Locally

### Start Hugo server

```bash
hugo server -D
```

### Open in browser

Visit: http://localhost:1313

### Live reload

Hugo will automatically reload when you make changes. Edit your files and see updates in real-time!

### Stop server

Press `Ctrl + C` in terminal

---

## Deploy to Netlify

### Option A: Deploy via Netlify UI (Easiest)

#### Step 1: Push to GitHub

```bash
# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/phd-website.git
git branch -M main
git push -u origin main
```

#### Step 2: Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com)
2. Sign up/Login with GitHub
3. Click **"Add new site"** → **"Import an existing project"**
4. Select **GitHub**
5. Authorize Netlify to access your repositories
6. Select your `phd-website` repository

#### Step 3: Configure build settings

- **Branch to deploy:** `main`
- **Build command:** `hugo`
- **Publish directory:** `public`

#### Step 4: Deploy

Click **"Deploy site"**

Your site will be live at: `https://random-name.netlify.app`

#### Step 5: Change site name

1. Go to **Site settings** → **General**
2. Click **"Change site name"**
3. Enter your preferred name (e.g., `yourname-phd`)
4. Your site is now at: `https://yourname-phd.netlify.app`

---

### Option B: Deploy via CLI

#### Step 1: Install Netlify CLI

```bash
npm install netlify-cli -g
```

#### Step 2: Login

```bash
netlify login
```

#### Step 3: Initialize

```bash
netlify init
```

Follow the prompts:
- Create & configure a new site
- Select your team
- Enter site name (optional)

#### Step 4: Deploy

```bash
# Build
hugo

# Deploy
netlify deploy --prod
```

---

## Custom Domain

### Buy a domain

Recommended registrars:
- [Namecheap](https://www.namecheap.com)
- [Google Domains](https://domains.google)
- [Cloudflare](https://www.cloudflare.com)

### Connect domain to Netlify

#### Step 1: Add domain in Netlify

1. Go to **Domain settings**
2. Click **"Add custom domain"**
3. Enter your domain (e.g., `yourname.com`)

#### Step 2: Configure DNS

**Option A: Use Netlify DNS (Recommended)**

1. In Netlify, go to **"Set up Netlify DNS"**
2. Note the nameservers provided
3. Update nameservers at your registrar:
   ```
   dns1.p01.nsone.net
   dns2.p01.nsone.net
   dns3.p01.nsone.net
   dns4.p01.nsone.net
   ```

**Option B: Use external DNS**

Add these records at your registrar:

```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: your-site.netlify.app
```

#### Step 3: Enable HTTPS

1. In Netlify **Domain settings**
2. Go to **HTTPS**
3. Click **"Verify DNS configuration"**
4. Click **"Provision certificate"**

SSL will be automatically provisioned (usually takes a few minutes).

---

## Continuous Deployment

### Automatic deploys from GitHub

Once connected, Netlify automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update publications"
git push
```

Netlify will:
1. Detect the push
2. Build your site
3. Deploy automatically
4. Notify you when complete (usually 1-2 minutes)

### Deploy previews

For pull requests, Netlify creates preview deployments:
- Each PR gets a unique URL
- Perfect for testing changes before merging
- Share with collaborators for review

---

## Updating Your Website

### Regular updates

```bash
# 1. Edit files
# 2. Preview locally
hugo server -D

# 3. Commit and push
git add .
git commit -m "Description of changes"
git push
```

### Common updates

**Add new publication:**
1. Edit `content/_index.md`
2. Add to Publications section

**Add new project:**
1. Create `content/projects/new-project.md`
2. Link from main page

**Update CV:**
1. Replace `static/cv.pdf`
2. Commit and push

**Change photo:**
1. Replace `static/images/profile.jpg`
2. Commit and push

---

## Troubleshooting

### Hugo not found

```bash
# Check if Hugo is installed
hugo version

# If not found, reinstall
brew install hugo  # macOS
choco install hugo-extended  # Windows
sudo apt install hugo  # Linux
```

### Theme not loading

```bash
# Reinitialize submodules
git submodule update --init --recursive
```

### Build fails

```bash
# Clean build
hugo --cleanBuild

# Check for errors
hugo server -D
```

### Changes not showing

```bash
# Force rebuild
hugo --gc --minify

# Clear Netlify cache
# Go to Netlify: Deploys → Trigger deploy → Clear cache and deploy
```

### Images not loading

Make sure images are in `static/images/` and referenced correctly:

```markdown
![Alt text](/images/your-image.jpg)
```

---

## Resources

- [Hugo Documentation](https://gohugo.io/documentation/)
- [Netlify Documentation](https://docs.netlify.com/)
- [Hugo Themes](https://themes.gohugo.io/)
- [Markdown Guide](https://www.markdownguide.org/)

---

## Need Help?

- Check [Hugo Forums](https://discourse.gohugo.io/)
- Search [Stack Overflow](https://stackoverflow.com/questions/tagged/hugo)
- Open an issue on GitHub

---

**Good luck with your PhD applications! 🎓**
