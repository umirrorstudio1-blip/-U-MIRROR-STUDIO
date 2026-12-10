# U MIRROR STUDIO – Website

Photography | Films · by Nishika Sahan

## ෆෝල්ඩරය

```
index.html     පිටුවේ ව්‍යුහය (සාමාන්‍යයෙන් වෙනස් කරන්න අවශ්‍ය නැහැ)
style.css      වර්ණ, අකුරු, animation
config.js      ⭐ ඔබට වෙනස් කරන්න තියෙන්නේ මේ ෆයිල් එක
script.js      වැඩ කරන කොටස (වෙනස් කරන්න එපා)
.nojekyll      GitHub Pages සඳහා (මකන්න එපා)
assets/
  images/      logo-*.png, about.jpg, graduation-1.jpg, baby-1.jpg, portrait-1.jpg ...
  videos/      hero.mp4, wedding-videography.mp4, cinematic.mp4
```

## GitHub Pages එකට දාන හැටි

1. github.com එකේ account එකක් හදන්න, ඉන්පසු **New repository** ඔබන්න.
2. නම දෙන්න (උදා: `umirrorstudio`), **Public** තෝරලා **Create repository** ඔබන්න.
3. **uploading an existing file** ක්ලික් කරලා, මේ ෆෝල්ඩරයේ ඇති සියල්ල (index.html, style.css, script.js, config.js, .nojekyll සහ `assets` ෆෝල්ඩරය) drag & drop කරන්න. **Commit changes** ඔබන්න.
4. **Settings → Pages** යන්න. **Source: Deploy from a branch**, **Branch: main**, **/ (root)** තෝරලා **Save** කරන්න.
5. විනාඩි 1–2කින් ඔබේ site එක මෙතන තියෙනවා:
   `https://ඔබේ-username.github.io/umirrorstudio/`

## පස්සේ වෙනස් කරන හැටි (code දැනුම ඕන නැහැ)

1. GitHub repo එකේ **config.js** ක්ලික් කරන්න.
2. උඩ දකුණේ **පැන්සල ✏️ icon** එක ඔබන්න.
3. මිල, services, reviews, WhatsApp/Facebook links, පින්තූර නම් – ඕනෑම දෙයක් වෙනස් කරන්න. `" "` සහ `,` ඒ විදිහටම තියෙන්න ඕන.
4. **Commit changes** ඔබන්න. විනාඩියකින් site එක update වෙනවා.

### අලුත් photo/video එකතු කරන්න
1. repo එකේ `assets/images` (නැත්නම් `assets/videos`) ඇතුළට යන්න → **Add file → Upload files**.
2. ෆයිල් එක දාලා Commit කරන්න.
3. **config.js** එකේ අදාළ list එකට ඒ නම එකතු කරන්න, උදා: `"assets/images/portrait-13.jpg"`.

## වැදගත්

- **GitHub හි ෆයිල් නම්වල capital/simple අකුරු වැදගත්.** `Portrait-1.JPG` සහ `portrait-1.jpg` වෙනස්. config.js එකේ ලියන නමම ෆයිල් එකට තියෙන්න ඕන.
- ෆයිල් නම්වල හිස්තැන් (space) නොදාන්න.
- Browser එකෙන් upload කරන ෆයිල් එකක් උපරිම **25 MB**. Video compress කරලා දාන්න (hero video එක 10–15 MB පමණ ඇති). repo එකක් සම්පූර්ණයෙන් **1 GB** ට අඩු තියාගන්න.
- ෆොටෝ වලට 300–500 KB වගේ compress කළොත් site එක ඉක්මනින් load වෙනවා.
- තමන්ගේම domain එකක් (උදා: umirrorstudio.lk) ඕන නම් **Settings → Pages → Custom domain** වලින් දාන්න පුළුවන්.
