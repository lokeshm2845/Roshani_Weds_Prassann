# रोशनी ❤ प्रसन्न — शुभविवाह निमंत्रण

A Marathi wedding invitation website. It is a static site (plain HTML, CSS and JavaScript) with no build step and no backend.

**Wedding:** शुक्रवार, दि. १/१/२०२७, स्टँ. टा. सकाळी ११.०४ वाजता, पिंपळी, ता. अमळनेर, जि. जळगांव

## Files
```
index.html              page
style.css               design and animations
script.js               opening, music, countdown, gallery, petals
vercel.json             Vercel settings (caching and security headers)
assets/images/          couple photos, Ganesh, kalash, og-preview.jpg (share image)
assets/music/           jashn-e-bahara.mp3 (Jashn-e-Bahara, Jodhaa Akbar, starts at 0:20)
```

## Run locally
```powershell
python -m http.server 5517
```
Then open http://localhost:5517.

## Push to GitHub
1. Create an empty repository on GitHub (no README), for example `roshani-weds-prasanna`.
2. In this folder:
   ```powershell
   git remote add origin https://github.com/<your-username>/roshani-weds-prasanna.git
   git push -u origin main
   ```

## Deploy on Vercel
1. Go to https://vercel.com/new and import the GitHub repository.
2. Set **Project Name** to `roshani-weds-prasanna`, **Framework Preset** to `Other`, and leave the build and output settings empty.
3. Click **Deploy**. The site goes live at `https://roshani-weds-prasanna.vercel.app`.
4. Every later `git push` redeploys the site automatically.

If you use a different project name, replace `https://roshani-weds-prasanna.vercel.app` in the `og:` and `twitter:` tags at the top of `index.html`, then push again. WhatsApp uses those tags to show the photo preview.
