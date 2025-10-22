# AI Overview & GEO Presence Tracker

A lightweight, front-end-only web app for detecting AI Overview (AEO) presence in Google search results and tracking competitor mentions. Built specifically for SEO teams at **Contracting Empire**.

![Built with React](https://img.shields.io/badge/React-18.2-61dafb?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0-646cff?style=flat-square&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss)

## Features

- **AEO Detection**: Automatically check if search queries trigger AI Overview results
- **Geo-Specific Tracking**: Test queries with location modifiers (city, state, ZIP)
- **Competitor Analysis**: Use Claude or OpenAI to summarize which competitors are mentioned in AEO results
- **Screenshot Capture**: Capture and save SERP screenshots for documentation
- **Local Storage**: All data stored client-side in your browser (no backend, no database)
- **Export Functionality**: Download results as CSV or JSON
- **Dark Theme**: Professional CE-branded UI with navy, gold, and neon green color scheme

## Tech Stack

- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Screenshot**: html2canvas
- **LLM Integration**: Claude API & OpenAI API (optional)
- **Hosting**: GitHub Pages (static deployment)

## Installation & Setup

### Prerequisites

- Node.js 18+ and npm

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/seo-svg/aioverviewtrackert1.git
   cd aioverviewtrackert1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The production files will be in the `dist/` directory.

## GitHub Pages Deployment

This app is configured for automatic GitHub Pages deployment:

1. **Push your changes to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```

3. **Access your live site**
   Visit: `https://<your-username>.github.io/aioverviewtrackert1/`

### Enable GitHub Pages

1. Go to your repository settings
2. Navigate to **Pages** section
3. Under "Source", select `gh-pages` branch
4. Click Save

Your app will be live in a few minutes!

## Usage Guide

### Basic Workflow

1. **Enter Keywords**: Add one or more keywords (comma or line-separated)
2. **Add Location** (optional): Specify city, state, or ZIP code
3. **Select Engine**: Choose Google or Bing
4. **Add API Key** (optional): Enter Claude or OpenAI API key for competitor analysis
5. **Click "Check AEO Visibility"**: Run the analysis
6. **View Results**: See which queries trigger AEO and what competitors are mentioned
7. **Export Data**: Download results as CSV or JSON

### API Keys (Optional)

To enable automatic competitor summarization, provide an API key:

- **Claude API**: Get key from [console.anthropic.com](https://console.anthropic.com)
  - Format: `sk-ant-...`
- **OpenAI API**: Get key from [platform.openai.com](https://platform.openai.com)
  - Format: `sk-...`

API keys are stored in your browser session only and never sent to any server except the respective AI provider.

### Screenshot Feature

Click "Screenshot SERP" to capture the current results table. The screenshot will be logged to your browser console.

## Important Technical Notes

### CORS Limitations

Due to browser security restrictions (CORS), this app **cannot directly fetch Google search results** from the client-side. The current implementation uses a **simulation mode** for demonstration.

For production use with real SERP data, consider:

1. **Browser Extension**: Build as Chrome/Firefox extension (no CORS)
2. **Proxy Server**: Set up a simple proxy to fetch search results
3. **SERP API**: Use services like SerpAPI, DataForSEO, or Bright Data
4. **Google Search API**: Official API (requires backend + billing)

### Privacy & Data Storage

- **100% Client-Side**: No backend server, no database
- **Local Storage**: All results stored in your browser using localStorage
- **No Tracking**: No analytics, no cookies, no external requests (except to AI APIs if you provide a key)
- **API Keys**: Stored in session only, never persisted

## File Structure

```
/aioverviewtrackert1
├── index.html                 # HTML entry point
├── package.json               # Dependencies & scripts
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── .gitignore                # Git ignore file
├── README.md                 # This file
└── /src
    ├── main.jsx              # React entry point
    ├── App.jsx               # Main app component
    ├── /components
    │   ├── Header.jsx        # App header
    │   ├── InputForm.jsx     # Main input form
    │   ├── ResultsTable.jsx  # Results display
    │   └── Footer.jsx        # App footer
    ├── /utils
    │   ├── fetchAEO.js       # AEO detection logic
    │   ├── captureScreenshot.js  # Screenshot utility
    │   └── summarizeAEO.js   # LLM integration
    └── /styles
        └── theme.css         # Custom styles & Tailwind
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to GitHub Pages

### Customization

#### Change Color Theme

Edit `tailwind.config.js`:

```javascript
colors: {
  'ce-navy': '#0f172a',        // Dark background
  'ce-navy-light': '#1e293b',  // Card background
  'ce-gold': '#fbbf24',        // Labels & accents
  'ce-green': '#39ff14',       // Primary buttons & title
}
```

#### Modify Detection Logic

Edit `src/utils/fetchAEO.js` to integrate with a SERP API or proxy.

#### Change LLM Prompts

Edit `src/utils/summarizeAEO.js` to customize competitor analysis prompts.

## Troubleshooting

### App won't start
- Ensure Node.js 18+ is installed: `node --version`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

### GitHub Pages shows 404
- Verify `base` in `vite.config.js` matches your repo name
- Ensure GitHub Pages is set to `gh-pages` branch in settings

### API key not working
- Check key format (Claude: `sk-ant-...`, OpenAI: `sk-...`)
- Verify API key has credits and correct permissions
- Check browser console for error messages

## Contributing

This is a private tool for Contracting Empire. For issues or feature requests, contact the development team.

## Credits

**Built by Contracting Empire**
**Powered by CE AI**
**Designed by Stefan & Cousin Ozy**

## License

Proprietary - All rights reserved by Contracting Empire

---

**Need Help?** Contact the CE development team or check the browser console for error messages.
