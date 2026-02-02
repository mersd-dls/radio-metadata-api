# Radio Metadata API - Vercel Deployment Guide

This guide will walk you through deploying your metadata API to Vercel so both your local Mac Mini and GitHub Pages can fetch live track information.

## 📁 Project Structure

```
radio-metadata-api/
├── api/
│   └── metadata.js          # The serverless function
├── package.json             # Node.js dependencies
├── vercel.json             # Vercel configuration
└── README.md               # This file
```

## 🚀 Step-by-Step Setup

### Step 1: Create a Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" in the top right
3. Sign up with GitHub (recommended - makes deployment easier)
4. Complete the account setup

### Step 2: Install Vercel CLI (Optional but helpful)

Open Terminal on your Mac and run:

```bash
npm install -g vercel
```

This allows you to deploy from the command line and test locally.

### Step 3: Create Your Project Folder

1. Create a new folder on your Mac:
   ```bash
   mkdir radio-metadata-api
   cd radio-metadata-api
   ```

2. Copy the three files from this package:
   - `api/metadata.js`
   - `package.json`
   - `vercel.json`

   Your folder structure should look like:
   ```
   radio-metadata-api/
   ├── api/
   │   └── metadata.js
   ├── package.json
   └── vercel.json
   ```

### Step 4: Deploy to Vercel

#### Option A: Deploy via Web Interface (Easiest)

1. Go to [vercel.com](https://vercel.com) and log in
2. Click "Add New..." → "Project"
3. Click "Continue with GitHub"
4. Create a new GitHub repository:
   - Repository name: `radio-metadata-api`
   - Make it Public or Private (doesn't matter)
   - Push your three files to this repo
5. Back in Vercel, select your new repository
6. Click "Deploy"
7. Wait 30-60 seconds for deployment to complete
8. **Copy your deployment URL** - it will look like:
   `https://radio-metadata-api-abc123.vercel.app`

#### Option B: Deploy via CLI (Faster for updates)

1. Open Terminal in your project folder
2. Run:
   ```bash
   vercel login
   ```
3. Follow the prompts to authenticate
4. Deploy:
   ```bash
   vercel --prod
   ```
5. Copy the deployment URL from the terminal output

### Step 5: Test Your API

Once deployed, test it by visiting these URLs in your browser:

1. **Check if API is running:**
   ```
   https://your-project-name.vercel.app/api/metadata?station=wfmu
   ```
   You should see JSON output with track info!

2. **Test other stations:**
   ```
   https://your-project-name.vercel.app/api/metadata?station=wgbh
   https://your-project-name.vercel.app/api/metadata?station=wxna
   ```

Expected response format:
```json
{
  "station": "WFMU",
  "track": "Artist Name - Song Title",
  "timestamp": "2025-02-02T...",
  "error": null
}
```

### Step 6: Update Your Radio Player HTML

1. Open `radio-player-with-api.html`
2. Find this line (around line 551):
   ```javascript
   const METADATA_API_URL = 'https://your-project-name.vercel.app/api/metadata';
   ```
3. Replace `your-project-name.vercel.app` with your actual Vercel URL
4. Save the file
5. Upload to GitHub Pages or use locally

### Step 7: Deploy Updated HTML

#### For GitHub Pages:
1. Commit and push the updated HTML to your GitHub repo
2. The auto-update script on your Mac Mini will fetch it

#### For Local Use:
1. Just open the updated HTML file in your browser
2. It will now call the Vercel API for metadata

---

## ✅ Verification Checklist

- [ ] Vercel account created
- [ ] Project deployed to Vercel
- [ ] API URL tested in browser (returns JSON)
- [ ] HTML file updated with correct API URL
- [ ] Metadata appears when playing WFMU, WGBH, or WXNA

---

## 🔧 Troubleshooting

### "API returns 404"
- Make sure the URL includes `/api/metadata`
- Check that you're using the correct Vercel URL

### "No metadata showing in player"
- Open browser Developer Tools (F12)
- Check the Console tab for errors
- Verify the API URL in the HTML is correct

### "Metadata works for some stations but not others"
- This is normal - some stations' servers block metadata requests
- WFMU, WGBH, and WXNA should work

### "Too many requests error"
- The free tier limits function invocations
- Reduce polling frequency in the HTML (change 30000 to 60000 for 1-minute intervals)

---

## 💰 Vercel Free Tier Limits

Your usage with 3 stations polling every 30 seconds:
- **Requests per month:** ~260,000
- **Free tier limit:** 100GB bandwidth, 150K function invocations
- **Solution if you hit limits:** 
  - Increase polling interval to 60 seconds
  - Only poll when actively listening (the code already does this!)

In practice, you'll likely stay well within limits since:
- Metadata only fetches when a station is playing
- The API is very lightweight
- Most sessions are < 2 hours

---

## 🔄 Making Updates

When you need to update the API code:

1. **Via GitHub:**
   - Edit `api/metadata.js` in your GitHub repo
   - Commit the changes
   - Vercel automatically redeploys (takes ~30 seconds)

2. **Via CLI:**
   ```bash
   cd radio-metadata-api
   # make your changes
   vercel --prod
   ```

---

## 🎯 Adding More Stations

To add metadata for additional stations:

1. Edit `api/metadata.js`
2. Add to the `STATIONS` object:
   ```javascript
   'station-id': {
       name: 'Station Name',
       url: 'https://stream.url/here'
   }
   ```
3. Redeploy
4. Update HTML with `metadataEnabled: true` and `metadataKey: 'station-id'`

---

## 📊 Monitoring

To check your Vercel usage:
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click your project
3. Go to "Analytics" tab
4. View function invocations, bandwidth, etc.

---

## Need Help?

- Vercel Documentation: [vercel.com/docs](https://vercel.com/docs)
- Check the browser console for errors
- Verify API responses in browser before debugging the HTML

---

## Summary

**What you did:**
1. ✅ Created serverless API on Vercel (free!)
2. ✅ API fetches radio metadata server-side (no CORS issues)
3. ✅ HTML calls API every 30 seconds for live updates
4. ✅ Works on both GitHub Pages and local network

**Result:** Live track info in your radio player! 🎵
