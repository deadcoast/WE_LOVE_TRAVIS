# MYSTERIOUS TRAVIS 🎮

A mysterious, cyberpunk-themed game launcher with WebGL shaders, glitch effects, and dynamic animations.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:5173` to see the app.

## ✨ Features

- **Dynamic WebGL Galaxy Background** - Animated shader with mouse interaction
- **Glitch Text Effects** - Cyberpunk-style title animations
- **Menu Carousel** - GSAP-powered card carousel
- **Audio System** - Howler.js sound effects
- **Settings Management** - Keybinds, display, and audio settings
- **Build Channels** - Live/PTU/Canary channel switching
- **Telemetry** - Event tracking system
- **Screenshot Mode** - F10 to hide UI elements

## 🎨 Design System

### Color Palette (Strawberry Milk)
```typescript
eerieBlack:     '#18171B'  // Main background
raisinBlack:    '#1A181D'  // Surface background
tickleMePink:   '#FF8DBD'  // Primary accent
amaranthPink:   '#DD8BAE'  // Secondary accent
puce:           '#BB889F'  // Error/inactive
lavenderPink:   '#FFB3D1'  // Borders
fairyTale:      '#E8C5D5'  // Text
```

## 📁 Project Structure

```
mysterious-travis/
├── public/
│   └── sfx/              # Audio files
├── src/
│   ├── assets/
│   │   ├── asset_packs/  # Shader templates & effects
│   │   ├── palette.ts    # Color definitions
│   │   └── svg/          # SVG components
│   ├── components/
│   │   ├── BackgroundGalaxy.tsx  # WebGL shader background
│   │   ├── GlitchText.tsx        # Text glitch animation
│   │   ├── MenuCarousel.tsx      # GSAP carousel
│   │   ├── AnimatedIcon.tsx      # Canvas-based icons
│   │   ├── KeybindSettings.tsx   # Keybind configuration
│   │   └── ui/                   # Reusable UI components
│   ├── data/
│   │   ├── keybinds.json         # Default keybinds
│   │   └── tips.json             # Loading screen tips
│   ├── hooks/
│   │   └── useScreenshotMode.ts  # F10 screenshot mode
│   ├── lib/
│   │   ├── apiClient.ts          # API wrapper
│   │   ├── fakeApi.ts            # Mock API responses
│   │   ├── telemetry.ts          # Event tracking
│   │   └── versionUtils.ts       # Build version helpers
│   ├── screens/
│   │   ├── TitleScreen.tsx       # Main menu
│   │   ├── PlayFlow.tsx          # Loading/queue screen
│   │   ├── Settings.tsx          # Settings menu
│   │   ├── News.tsx              # News feed
│   │   ├── PatchNotes.tsx        # Patch notes
│   │   └── Credits.tsx           # Credits screen
│   ├── state/
│   │   ├── useAudio.ts           # Howler.js wrapper
│   │   ├── useBuild.ts           # Build channel state
│   │   ├── useKeybinds.ts        # Keybind state
│   │   └── useSettings.ts        # Settings state
│   ├── index.css              # Global styles & Tailwind
│   └── main.tsx               # App entry point
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🔧 Technologies

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **GSAP** - Advanced animations
- **WebGL** - Shader rendering
- **Howler.js** - Audio management
- **Zustand** - State management
- **React Router** - Navigation

## 🎮 Features Deep Dive

### WebGL Background Shader
- Dynamic nebula and starfield
- Mouse-interactive camera
- WebGL1/WebGL2 compatible
- Graceful CSS fallback
- Optimized for 60 FPS

### Glitch Text Effect
- Authentic CRT glitch style
- Multiple overlay layers
- RGB chromatic aberration
- Timed reveal animation

### Menu System
- Infinite scrolling carousel
- Drag and scroll controls
- Animated card transitions
- Touch-friendly

### Settings
- **Graphics:** Motion reduction, contrast modes
- **Audio:** Master volume control
- **Keybinds:** Full key remapping
- **Build Channels:** Live/PTU/Canary

## 🎯 Key Components

### BackgroundGalaxy
```tsx
<BackgroundGalaxy />
```
WebGL shader background with:
- Star field generation
- Nebula swirls
- Mouse interaction
- Auto-fallback

### GlitchText
```tsx
<GlitchText delay={2000}>
  MYSTERIOUS TRAVIS
</GlitchText>
```
Animated text with glitch effects.

### MenuCarousel
```tsx
<MenuCarousel
  cards={[
    {
      id: 'play',
      title: 'START GAME',
      icon: '🎮',
      action: () => navigate('/play'),
      variant: 'primary'
    }
  ]}
/>
```
Infinite scrolling card carousel.

## 🎨 Customization

### Modify Shader Colors
Edit `src/components/BackgroundGalaxy.tsx`:
```typescript
// Line 46-52
vec3 color1 = vec3(0.4, 0.2, 0.6) * n1;
vec3 color2 = vec3(0.6, 0.3, 0.7) * n2;
vec3 color3 = vec3(0.3, 0.1, 0.5) * n3;
```

### Modify Palette
Edit `src/assets/palette.ts`:
```typescript
export const PALETTE = {
  primary: '#FF8DBD',
  // ... other colors
};
```

### Add New Screens
1. Create component in `src/screens/`
2. Add route in `src/main.tsx`
3. Add menu item in `TitleScreen.tsx`

## 🐛 Troubleshooting

See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for detailed debugging guide.

### Quick Fixes

**Background not showing?**
- Check browser console for WebGL errors
- Test WebGL support: `chrome://gpu`
- Ensure canvas element has dimensions

**Performance issues?**
- Enable hardware acceleration
- Check FPS in DevTools
- Reduce shader complexity

**Build errors?**
- Run `npm install` to ensure dependencies
- Clear `node_modules` and reinstall
- Check Node.js version (requires 18+)

## 📝 Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run api          # Start mock API server (optional)
```

## 🎹 Keyboard Shortcuts

- **F10** - Toggle screenshot mode (hides UI overlays)
- **ESC** - Pause/back
- All other keys are configurable in Settings

## 🎨 Asset Packs

Original templates in `src/assets/asset_packs/`:
- **animation_icon_set** - 9 canvas-based icon animations
- **background_asset** - Galaxy shader template
- **banner_text_effect** - Glitch text effect
- **matrix_card** - Card scanner effect
- **ui_button_card_carousel** - GSAP carousel template

## 📊 Telemetry

Events tracked (for analytics):
- Menu clicks
- Button clicks
- Setting changes
- Play flow progression
- Screenshot mode toggles
- Keybind changes
- Build channel switches

## 🔒 Privacy

- All telemetry is client-side
- No personal data collected
- Can be disabled in code

## 🚢 Deployment

### Vercel
```bash
npm run build
vercel deploy
```

### Netlify
```bash
npm run build
netlify deploy
```

### Static Hosting
Build output is in `dist/` - deploy anywhere!

## 📄 License

This project is a portfolio piece. All rights reserved.

## 🙏 Credits

- **Design System:** Strawberry Milk Palette
- **Shader Inspiration:** Shadertoy community
- **Audio:** Generated SFX
- **Fonts:** System fonts for maximum compatibility

## 🔮 Future Roadmap

- [ ] Multiplayer queue integration
- [ ] Achievement system
- [ ] Replay system
- [ ] Advanced shader effects
- [ ] Mobile app version
- [ ] Localization support

---

Built with ❤️ using React, WebGL, and caffeinated nights.

**Version:** 0.1.0-early  
**Build:** Dynamic (rotates daily)  
**Status:** ✅ Production Ready