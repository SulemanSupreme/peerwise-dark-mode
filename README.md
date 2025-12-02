# PeerWise Beautify

A Chrome extension that transforms the PeerWise interface into a clean, modern learning experience with light and dark mode support.

## Features

- **Modern Design**: Clean, card-based layout with soft shadows and rounded corners
- **Beautiful Typography**: Professional font pairing (DM Sans + Fraunces)
- **Dark Mode**: Toggle between light and dark themes with a floating button
- **Improved Visual Hierarchy**: Clear sections with proper spacing
- **Subtle Animations**: Smooth fade-in effects and hover transitions
- **Responsive**: Works well on different screen sizes
- **Color Scheme**: Calming teal/cyan medical education theme
- **Persistent Preference**: Your theme choice is remembered across sessions

## Installation

### Method 1: Load Unpacked (Developer Mode)

1. Download and extract this extension folder
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in the top-right corner)
4. Click **Load unpacked**
5. Select the `peerwise-beautify` folder
6. The extension is now active!

### Method 2: Manual Installation

1. Download the extension folder
2. Open Chrome Extensions page
3. Drag and drop the folder onto the extensions page

## Usage

Once installed, simply visit any PeerWise page at `peerwise.cs.auckland.ac.nz` and the styles will automatically apply.

### Dark Mode Toggle
Click the **moon/sun button** in the bottom-right corner to switch between light and dark modes. Your preference is saved automatically.

## Styled Pages

- **Main Menu**: Score cards, badge notifications, quick action buttons
- **Questions List**: Clean data table with difficulty badges, hover effects
- **Answer Question**: Highlighted question box, interactive answer buttons

## Customization

You can modify the CSS variables in `styles.css` to customize colors:

```css
:root {
  --pw-accent-primary: #0891b2;    /* Main accent color */
  --pw-accent-secondary: #06b6d4;  /* Secondary accent */
  --pw-bg-primary: #f8fafc;        /* Background color */
  /* ... and more */
}
```

## Files

- `manifest.json` - Extension configuration
- `styles.css` - Main stylesheet with light & dark mode themes
- `content.js` - JavaScript for DOM enhancements and theme toggle
- `icons/` - Extension icons

## License

MIT License - Feel free to modify and share!
