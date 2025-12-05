# Chrome My Tab Extension

A beautiful custom Chrome new tab page featuring your recently visited sites in a grid layout with a customizable search bar.

## Features

- **Recently Visited Sites Grid**: 10x5 grid displaying your most visited websites with their favicons
- **Customizable Search**: Search bar with dropdown to switch between search engines (DuckDuckGo, Google, Bing, Yahoo)
- **Beautiful Design**: Purple and yellow gradient theme with modern glassmorphism effects
- **Responsive**: Adapts to different screen sizes
- **Keyboard Shortcuts**: Type anywhere to search, ESC to clear

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right corner
3. Click "Load unpacked" and select this project folder
4. Your new tab page will now use this custom interface

## Development

This project uses Bun as the JavaScript runtime for development.

### Prerequisites
- [Bun](https://bun.sh/) installed on your system

### Setup
```bash
bun install
```

### Development
```bash
bun run dev       # Development mode
bun run icons     # Regenerate icons from SVG
```

## File Structure

```
chrome-my-tab/
├── manifest.json          # Chrome extension manifest
├── newtab.html            # New tab page HTML
├── styles.css             # Styling with purple/yellow theme
├── script.js              # Main functionality
├── package.json           # Bun configuration
├── icons/                 # Extension icons
└── README.md              # This file
```

## Customization

### Search Engines
Edit the `SEARCH_ENGINES` object in `script.js` to add or modify search engines.

### Colors
The purple and yellow theme can be customized by modifying the CSS gradient values in `styles.css`.

### Grid Size
Change the grid layout by modifying the `grid-template-columns` property in the `.sites-grid` class.

## Permissions

This extension requires the following permissions:
- `history`: To access your browsing history for recently visited sites
- `storage`: To save your search engine preference
- `favicon`: To display website icons

## License

MIT License - feel free to modify and redistribute!
