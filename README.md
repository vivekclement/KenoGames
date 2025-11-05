# 🎮 Game Hub

A collection of HTML5 games built with vanilla JavaScript, optimized for Netlify deployment.

## 🎯 Games Included

### Tic Tac Toe
- Classic two-player strategy game
- Score tracking and game statistics
- Clean, responsive design

### Bubble Shooter
- Match 3+ bubbles to clear them
- Progressive difficulty levels
- Physics-based bubble mechanics

### 🚀 Galactic Space Shooter
- Epic space combat with multiple weapons
- Sound effects and particle systems
- Single player and 2-player local multiplayer
- 4 different weapon types (Laser, Plasma, Missile, Spread)
- Enemy AI with different enemy types
- Powerups and progressive difficulty

## ✨ Features

- **Static Site**: Pure HTML5, CSS3, and JavaScript - no server required
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Sound Effects**: Web Audio API generated sounds
- **Multiplayer Support**: Local multiplayer for space shooter
- **Fast Loading**: Optimized for Netlify's CDN
- **Clean URLs**: `/tic-tac-toe`, `/bubble-shooter`, `/space-shooter`
- **SEO Optimized**: Proper meta tags and structure

## 🚀 Netlify Deployment

### Quick Deploy
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/your-username/game-hub)

### Manual Deployment

1. **Fork/Clone this repository**

2. **Connect to Netlify:**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub/GitLab repository
   - Build settings are automatically configured via `netlify.toml`

3. **Deploy:**
   - Netlify will automatically build and deploy
   - Your site will be live at `https://your-site-name.netlify.app`

### Drag & Drop Deployment
1. Zip all files in this directory
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag and drop your zip file
4. Your site is live instantly!

## 🛠 Local Development

```bash
# Option 1: Using Python (recommended)
python -m http.server 8888
# Then open http://localhost:8888

# Option 2: Using Node.js
npm run dev
# Then open http://localhost:8888

# Option 3: Using any static server
npx serve .
```

## 📁 File Structure

```
game-hub/
├── index.html              # Main game hub page
├── tic-tac-toe.html       # Tic Tac Toe game
├── bubble-shooter.html    # Bubble Shooter game
├── space-shooter.html     # Galactic Space Shooter game
├── netlify.toml           # Netlify configuration
├── _redirects             # URL redirects for clean URLs
├── _headers               # Security and cache headers
├── .gitignore             # Git ignore rules
├── package.json           # Project metadata
└── README.md              # This file
```

## 🔧 Netlify Configuration

The project includes optimized Netlify configuration:

- **Clean URLs**: Access games without `.html` extension
- **SPA Fallback**: 404s redirect to main page
- **Security Headers**: XSS protection, content type sniffing prevention
- **Cache Optimization**: Proper caching for static assets
- **Build Settings**: No build step required (pure static site)

## 🌐 URLs After Deployment

- **Main Hub**: `https://your-site.netlify.app/`
- **Tic Tac Toe**: `https://your-site.netlify.app/tic-tac-toe`
- **Bubble Shooter**: `https://your-site.netlify.app/bubble-shooter`
- **Space Shooter**: `https://your-site.netlify.app/space-shooter`

## 🎨 Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Audio**: Web Audio API
- **Graphics**: HTML5 Canvas API
- **Deployment**: Netlify
- **Performance**: Optimized for static hosting

## 📱 Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Performance Features

- **Zero Build Time**: Instant deployments
- **CDN Optimized**: Global content delivery
- **Gzip Compression**: Automatic compression
- **HTTP/2**: Modern protocol support
- **Instant Cache Invalidation**: Updates go live immediately

## 📄 License

MIT License - feel free to use this code for your own projects!

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

Made with ❤️ for game enthusiasts | Optimized for Netlify ⚡