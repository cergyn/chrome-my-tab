# Icon Placeholders

Since we can't generate PNG files directly, here are the SVG templates for the extension icons.

## Icon 16x16 (icon16.png)
```svg
<svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="16" height="16" rx="3" fill="url(#grad1)"/>
  <text x="8" y="12" font-family="Arial" font-size="8" font-weight="bold" text-anchor="middle" fill="white">T</text>
</svg>
```

## Icon 48x48 (icon48.png)
```svg
<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="48" height="48" rx="8" fill="url(#grad2)"/>
  <text x="24" y="32" font-family="Arial" font-size="24" font-weight="bold" text-anchor="middle" fill="white">T</text>
</svg>
```

## Icon 128x128 (icon128.png)
```svg
<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="20" fill="url(#grad3)"/>
  <text x="64" y="84" font-family="Arial" font-size="64" font-weight="bold" text-anchor="middle" fill="white">T</text>
</svg>
```

To convert these to PNG files, you can:
1. Copy each SVG code above
2. Save as .svg files
3. Use an online converter or tool like Inkscape to convert to PNG
4. Or use the following command if you have ImageMagick installed:
   ```bash
   convert icon16.svg icon16.png
   convert icon48.svg icon48.png  
   convert icon128.svg icon128.png
   ```
