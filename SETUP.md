# Justin Park Portfolio - Setup Guide

Welcome! This is your interactive portfolio website. Here's how to set it up, customize it, and deploy it.

---

## 📋 Project Structure

```
your-portfolio/
├── Portfolio.jsx              # Main portfolio component
├── contentConfig.js           # All your content (EDIT THIS)
├── page.jsx                   # Next.js page wrapper
├── package.json               # Dependencies
├── public/
│   ├── images/               # Your portfolio images go here
│   │   ├── league-rank.png
│   │   ├── otter-screenshot.png
│   │   ├── youtube-insights.png
│   │   └── betting-app.png
│   └── resume.pdf            # Your resume PDF
├── tailwind.config.js         # Tailwind CSS config
├── postcss.config.js          # PostCSS config
└── .gitignore                 # Git ignore rules
```

---

## 🚀 Quick Start (Local Development)

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Then open **http://localhost:3000** in your browser. You'll see your portfolio!

### 3. Make It Hot-Reload

Every time you save `contentConfig.js`, the site updates automatically. Try editing something and watch it change in real-time.

---

## ✏️ Editing Your Content

**All your content lives in `contentConfig.js`**. You don't need to touch any other files.

### What You Can Edit:

1. **Header** - Your name and title
2. **Hero Section** - League stats, rank image, username
3. **About Section** - Your narrative, journey, Riot connection, achievements
4. **Projects** - OTTER and other projects with full details
5. **Product Thinking** - Articles and insights
6. **Traits** - Your specializations
7. **Contact** - Email, LinkedIn, GitHub, socials

### Example: Update Your League Stats

In `contentConfig.js`, find:

```javascript
hero: {
  leagueUsername: 'hooti #owl',
  leagueRank: 'Masters 240 LP',
  rankImage: '/images/league-rank.png',
  stats: [
    { value: '13', label: 'Seasons Played' },
    { value: '240', label: 'Current LP' },
    { value: 'Masters', label: 'Peak Rank' },
  ],
  // ...
}
```

Change the values, save, and it updates instantly.

### Example: Update Project Details

Find the `projects` array and update project info:

```javascript
{
  name: 'OTTER',
  tagline: 'Transcript Workflow Platform',
  summary: '...',
  image: '/images/otter-screenshot.png',
  problem: '...',
  insight: '...',
  solution: '...',
  impact: [...],
  tech: [...],
  lessonsLearned: [...],
  links: [...]
}
```

---

## 🖼️ Adding Images

1. Place images in the `public/images/` folder
2. In `contentConfig.js`, reference them with the path:
   ```javascript
   image: '/images/my-image.png'
   ```

### Recommended Sizes:

- **Rank Images**: 400x400px or larger (square)
- **Project Screenshots**: 600x400px (landscape) or adjust to fit
- **Format**: PNG or JPG

### Images You'll Need:

- `league-rank.png` - Your Master rank screenshot
- `otter-screenshot.png` - OTTER project screenshot
- `youtube-insights.png` - YouTube Insights tool screenshot
- `betting-app.png` - Betting app screenshot
- `resume.pdf` - Your resume in the `public/` folder

---

## 🎨 Customizing Colors

The portfolio uses a dark navy/black theme with gold and cyan accents. To change colors, edit these in the component:

- **Dark Background**: `#0a0e27` (dark navy)
- **Black**: `#000000`
- **Gold Accent**: `#d4af37`
- **Cyan Accent**: `#00e5ff`
- **Text**: `#e0e0e0`

To modify them globally, update the Tailwind config or the className values in `Portfolio.jsx`.

---

## 🔗 Adding External Links

In `contentConfig.js`, update links:

```javascript
contact: {
  links: [
    {
      label: 'Email',
      url: 'mailto:your-email@gmail.com',
      external: true,
    },
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/your-profile',
      external: true,
    },
    // Add more...
  ],
}
```

---

## 📤 Deploying to Vercel

### Step 1: Create GitHub Repository

```bash
git init
git add .
git commit -m "Initial commit: Justin Park portfolio"
git remote add origin https://github.com/your-username/justin-portfolio.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to **https://vercel.com**
2. Click "New Project"
3. Connect your GitHub account
4. Select your `justin-portfolio` repo
5. Click "Deploy"

Vercel will automatically build and deploy your site. You'll get a live URL instantly.

### Step 3: Custom Domain (Optional)

In Vercel dashboard:
1. Go to Settings → Domains
2. Add your custom domain (e.g., `justinpark.dev`)
3. Follow Vercel's DNS setup instructions

---

## 🔄 Updating Your Portfolio

After deployment:

1. Make changes to `contentConfig.js` locally
2. Save and test locally (`npm run dev`)
3. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push
   ```
4. Vercel automatically redeploys within seconds

---

## 📝 Recommended Content Updates

### Before Launch:

- [ ] Update all project descriptions with real details
- [ ] Add project images/screenshots
- [ ] Update all external links (GitHub, LinkedIn, YouTube, etc.)
- [ ] Add your resume PDF to `public/resume.pdf`
- [ ] Update your League stats and add rank image
- [ ] Update contact email and social links
- [ ] Customize about section narrative

### After Launch:

- [ ] Monitor user feedback
- [ ] Update projects as you complete new work
- [ ] Add new articles to product thinking section
- [ ] Keep competitive ranks updated
- [ ] Add new achievements and milestones

---

## 🛠️ Troubleshooting

### Images not showing?
- Make sure files are in `public/images/`
- Use exact filename in config: `/images/filename.png`
- Check file format is PNG or JPG

### Content not updating?
- Save `contentConfig.js`
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for errors

### Deploy failed on Vercel?
- Check build logs in Vercel dashboard
- Make sure all npm dependencies are in `package.json`
- Verify no import errors in `.jsx` files

---

## 📚 File Guide

| File | Purpose |
| --- | --- |
| `Portfolio.jsx` | Main React component (don't edit) |
| `contentConfig.js` | All your content (EDIT THIS) |
| `page.jsx` | Next.js page wrapper |
| `package.json` | Dependencies |
| `public/images/` | Your portfolio images |
| `public/resume.pdf` | Your resume |

---

## 💡 Tips

1. **Keep it updated**: As you complete new projects or learn new things, update your portfolio
2. **Monitor stats**: Track which projects get the most interest
3. **Test responsiveness**: Check on mobile, tablet, and desktop
4. **Get feedback**: Share with friends and ask for feedback
5. **Iterate**: Use feedback to refine your narrative and design

---

## 🎯 Next Steps

1. Clone or download this project
2. Run `npm install`
3. Start editing `contentConfig.js` with your info
4. Add images to `public/images/`
5. Test locally with `npm run dev`
6. Deploy to Vercel
7. Share with recruiters and collaborators!

---

## 🚀 You're Ready!

Your portfolio is now set up and ready to showcase your work. Start customizing and deploying. Good luck!

Questions? Check the component code in `Portfolio.jsx` for how things work, or reference the Next.js docs: https://nextjs.org/docs

