# 🚀 Quick Start - Get Your Radio Metadata Working in 10 Minutes

Follow these steps to get live track info showing in your radio player!

## Step 1: Create Vercel Account (2 minutes)
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Use "Continue with GitHub"
4. ✅ Done!

## Step 2: Deploy the API (3 minutes)

### Option A: Deploy from GitHub (Recommended)
1. Create a new GitHub repo called `radio-metadata-api`
2. Upload the entire `radio-metadata-api` folder contents to this repo
3. In Vercel dashboard, click "Add New..." → "Project"
4. Select your `radio-metadata-api` repository
5. Click "Deploy"
6. Wait ~30 seconds
7. **Copy your URL** (looks like: `https://radio-metadata-api-xyz.vercel.app`)

### Option B: Deploy from CLI (For advanced users)
```bash
cd radio-metadata-api
npm install -g vercel
vercel login
vercel --prod
```

## Step 3: Test the API (1 minute)

Open these URLs in your browser to verify it's working:

```
https://YOUR-URL-HERE.vercel.app/api/metadata?station=wfmu
https://YOUR-URL-HERE.vercel.app/api/metadata?station=wgbh
https://YOUR-URL-HERE.vercel.app/api/metadata?station=wxna
```

You should see JSON like:
```json
{
  "station": "WFMU",
  "track": "Some Artist - Some Song",
  ...
}
```

## Step 4: Update Your HTML (2 minutes)

1. Open `radio-player-with-api.html`
2. Find line ~551:
   ```javascript
   const METADATA_API_URL = 'https://your-project-name.vercel.app/api/metadata';
   ```
3. Replace with YOUR Vercel URL:
   ```javascript
   const METADATA_API_URL = 'https://radio-metadata-api-xyz.vercel.app/api/metadata';
   ```
4. Save the file

## Step 5: Deploy Your HTML (2 minutes)

### For GitHub Pages:
1. Replace the existing `radio-player.html` in your GitHub Pages repo
2. Commit and push
3. Your Mac Mini auto-update script will fetch it

### For Local Testing:
1. Just open `radio-player-with-api.html` in your browser
2. Play WFMU, WGBH, or WXNA
3. Watch the track info appear! 🎵

---

## ✅ Success Checklist

After completing the above, you should see:
- [ ] Station name displays when playing
- [ ] **Track info appears below station name** (this is new!)
- [ ] Track info updates every 30 seconds
- [ ] Lock screen shows track info (on mobile/desktop)
- [ ] Works on both local network and GitHub Pages

---

## 🐛 Troubleshooting

**"No metadata showing"**
- Check browser console (F12) for errors
- Verify API URL in HTML is correct
- Test API directly in browser

**"API returns error"**
- Some stations may not have metadata available at all times
- Wait a few seconds and it should update

**"Only shows station name, no track"**
- Station might not be broadcasting metadata
- Try a different station (WFMU is most reliable)

---

## 💡 Pro Tips

1. **Check Vercel Dashboard** to see your API usage
2. **Metadata updates every 30 seconds** - be patient!
3. **WFMU has the best metadata** - very reliable
4. **WXNA only works on HTTP** (local network, not GitHub Pages)

---

## 📝 Summary

You now have:
- ✅ Live track metadata in your radio player
- ✅ Works on both local and public deployments
- ✅ Free hosting on Vercel
- ✅ Updates automatically every 30 seconds
- ✅ Lock screen integration

Enjoy your upgraded radio player! 🎵📻
