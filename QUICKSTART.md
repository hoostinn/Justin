# ⚡ Quick Start - Get Your Portfolio Live in Minutes

## 🎯 Your Portfolio is Ready

I've built your interactive portfolio website. Here's everything you need to do:

---

## Step 1: Prepare Your Assets (5 minutes)

Create a `public` folder in your project and add:

### Images (in `public/images/`)
1. **league-rank.png** - Screenshot of your Master rank (see Master rank image provided)
2. **otter-screenshot.png** - OTTER project screenshot
3. **youtube-insights.png** - YouTube Insights tool screenshot
4. **betting-app.png** - Betting app screenshot

### Resume (in `public/`)
- **resume.pdf** - Your resume as a PDF

**💡 Tip**: You can use the images you already have and crop/resize them to fit. Don't worry about perfection—functionality first!

---

## Step 2: Edit Your Content (10 minutes)

Open **`contentConfig.js`** and update:

### Must-Update Sections:

1. **Hero - League Stats**
   ```javascript
   hero: {
     leagueUsername: 'hooti #owl',
     leagueRank: 'Masters 240 LP',
     rankImage: '/images/league-rank.png',
   }
   ```

2. **About - Your Narrative** (Already filled in! Just review)
   ```javascript
   about: {
     narrative: [/* Your story */],
     journey: [/* Your phases */],
     // ...
   }
   ```

3. **Projects - OTTER & Others**
   - Fill in links, screenshots, descriptions
   - I've provided a template—just add your details

4. **Contact - Your Links**
   ```javascript
   contact: {
     links: [
       { label: 'Email', url: 'mailto:duycao124@gmail.com', external: true },
       { label: 'LinkedIn', url: 'https://your-linkedin', external: true },
       // ...
     ]
   }
   ```

**❌ Don't edit `Portfolio.jsx`** — all content goes in `contentConfig.js`

---

## Step 3: Test Locally (5 minutes)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open **http://localhost:3000** in your browser.

**Tip**: Try clicking the tabs, hovering over cards, and expanding project details. Test on mobile too!

---

## Step 4: Deploy to Vercel (5 minutes)

### Option A: Deploy from GitHub (Recommended)

1. **Initialize Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Justin Park portfolio"
   ```

2. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/justin-portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy on Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repo
   - Click "Deploy" (that's it!)

### Option B: Deploy Directly

1. Go to https://vercel.com/import
2. Select "Other Git Repository"
3. Paste your GitHub repo URL
4. Click "Deploy"

**Your site is now LIVE!** Vercel gives you a URL like: `your-portfolio.vercel.app`

---

## Step 5: Custom Domain (Optional)

1. In Vercel Dashboard → Domains
2. Add your domain (e.g., `justinpark.dev`)
3. Follow DNS setup

---

## 🔄 Updating Your Portfolio

After deployment:

1. **Edit content** in `contentConfig.js`
2. **Save and commit** to GitHub:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push
   ```
3. **Vercel auto-deploys** within seconds

---

## 📝 What I've Built For You

✅ **Complete React component** with all sections
✅ **Framer Motion animations** for smooth interactions
✅ **Dark navy/black + gold/cyan theme** matching Riot Games design
✅ **Tab-based navigation** for clean single-page experience
✅ **Expandable project cards** with OTTER premium treatment
✅ **Animated stat displays** and hero dashboard
✅ **Product thinking section** for insights and articles
✅ **Contact form links** and resume download
✅ **Fully responsive** (desktop, tablet, mobile)
✅ **Next.js + Vercel ready** for instant deployment

---

## 🎨 File Structure

```
justin-portfolio/
├── Portfolio.jsx               ← Main component (don't edit)
├── contentConfig.js            ← EDIT THIS (all your content)
├── page.jsx, layout.jsx        ← Next.js structure
├── package.json                ← Dependencies
├── tailwind.config.js          ← Styling
├── public/
│   ├── images/                 ← Your images go here
│   └── resume.pdf              ← Your resume
├── SETUP.md                    ← Full setup guide
└── QUICKSTART.md               ← This file
```

---

## ❓ Common Questions

**Q: Do I need to know React?**
A: No! Just edit `contentConfig.js`. The component is done.

**Q: Can I edit the design?**
A: Yes, but the component code is in `Portfolio.jsx`. For now, stick to content in `contentConfig.js`.

**Q: Where do I host images?**
A: In the `public/images/` folder in your project.

**Q: How do I update after launch?**
A: Edit `contentConfig.js`, commit to GitHub, Vercel auto-deploys.

**Q: Can I use a custom domain?**
A: Yes! Vercel makes it easy (see Step 5).

**Q: What if something breaks?**
A: Check `contentConfig.js` for syntax errors. Otherwise, refer to SETUP.md.

---

## 🚀 You're Ready to Launch!

1. ✅ Download this project
2. ✅ Add images to `public/images/`
3. ✅ Edit `contentConfig.js`
4. ✅ Test locally with `npm run dev`
5. ✅ Deploy to Vercel
6. ✅ Share your portfolio!

---

## 💡 Pro Tips

- **Update regularly**: Add new projects, update ranks, change narratives
- **Test responsiveness**: View on phone, tablet, desktop
- **Get feedback**: Share with mentors, friends, colleagues
- **Monitor interest**: See which projects recruiters care about
- **Keep stats current**: Update League rank, achievements, dates

---

## 📚 Next Steps

1. Review SETUP.md for detailed instructions
2. Customize contentConfig.js with your details
3. Add your images
4. Deploy to Vercel
5. Share with recruiters and your network!

---

**Questions?** Refer to SETUP.md for comprehensive guide, or review the code comments in Portfolio.jsx.

**Ready?** Let's go! 🎮⚡

