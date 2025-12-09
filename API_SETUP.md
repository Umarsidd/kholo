# 🔑 API Setup Guide

## To make Instagram downloads work, you need a FREE RapidAPI key:

### Step 1: Get Your API Key
1. Visit https://rapidapi.com/
2. Sign up for a FREE account (just email + password)
3. Once logged in, search for "Instagram Downloader" or "Instagram Media Downloader"
4. Choose any free Instagram downloader API
5. Click "Subscribe to Test" 
6. Select the FREE plan (usually 100-500 requests per month)
7. Copy your API key (it's shown on the API page)

### Step 2: Add API Key to Your Project
1. In your project folder `C:\Users\Mohd Umar Siddiqui\Desktop\kholo`
2. Create a new file called `.env.local` (exactly this name)
3. Add this line:
```
RAPIDAPI_KEY=paste_your_key_here
```
4. Save the file
5. Restart the development server (stop with Ctrl+C, then run `npm run dev` again)

### Step 3: Test It
1. Go to http://localhost:3001
2. Paste this Instagram URL: https://www.instagram.com/p/DRQ017TkpD9/
3. Click to download!

## Alternative: Use Without API
The app will work but show demo/fallback data if you don't set up the API key. To actually download Instagram content, you MUST set up the API key.

## Recommended Free APIs on RapidAPI:
- Instagram Downloader
- Instagram Media Downloader  
- Instagram Scraper API

All have FREE tiers!
