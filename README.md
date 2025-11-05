# 🎮 Game Hub

A collection of HTML5 games built with vanilla JavaScript, featuring:

## Games Included

### 🎯 Tic Tac Toe
- Classic two-player strategy game
- Score tracking and game statistics
- Clean, responsive design

### 🎯 Bubble Shooter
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

## Features

- **Responsive Design**: Works on desktop and mobile devices
- **No Dependencies**: Pure HTML5, CSS3, and JavaScript
- **Sound Effects**: Web Audio API generated sounds
- **Multiplayer Support**: Local multiplayer for space shooter
- **Progressive Web App Ready**: Can be installed on devices

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open your browser to `http://localhost:3000`

## Deployment

### Heroku Deployment

1. Create a new Heroku app:
   ```bash
   heroku create your-game-hub-name
   ```

2. Deploy to Heroku:
   ```bash
   git add .
   git commit -m "Initial deployment"
   git push heroku main
   ```

3. Open your deployed app:
   ```bash
   heroku open
   ```

### Other Platforms

This app can be deployed to any platform that supports Node.js:
- Vercel
- Netlify
- Railway
- Render
- DigitalOcean App Platform

## File Structure

```
game-hub/
├── index.html              # Main game hub page
├── tic-tac-toe.html       # Tic Tac Toe game
├── bubble-shooter.html    # Bubble Shooter game
├── space-shooter.html     # Galactic Space Shooter game
├── server.js              # Express server
├── package.json           # Node.js dependencies
├── Procfile              # Heroku process file
└── README.md             # This file
```

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Audio**: Web Audio API
- **Graphics**: HTML5 Canvas API
- **Deployment**: Heroku

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## License

MIT License - feel free to use this code for your own projects!

## Contributing

Feel free to submit issues and enhancement requests!

---

Made with ❤️ for game enthusiasts