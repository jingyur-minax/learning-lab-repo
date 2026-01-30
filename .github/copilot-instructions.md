# Soc Ops Development Guide

## 8-bit Arcade Aesthetic Rules

This project follows a retro 8-bit pixel arcade aesthetic. All UI components must adhere to these strict design rules:

### Typography
- **Primary font**: Press Start 2P (imported from Google Fonts)
- All text should have a pixelated, retro game feel

### Visual Style
- **NO rounded corners** - all elements use sharp, 90-degree corners
- **Thick borders** - use 4px solid borders on all interactive elements
- **Hard shadows** - use solid, offset box-shadows (no blur) for depth
  - Example: `box-shadow: 6px 6px 0 0 black`
- **Pixel art aesthetic** - favor blocky, geometric shapes

### Colors
Use the existing color tokens from `src/index.css`:
- `--color-accent`: Primary action color
- `--color-accent-light`: Hover/active states
- `--color-marked`: Success states
- `--color-marked-border`: Success borders
- `--color-bingo`: Celebration/win states

Additional 8-bit palette:
- Black borders and shadows for contrast
- Bright, saturated colors for visual impact
- High contrast for readability

### Animations
- **blink**: For attention-grabbing elements (subtitles, CTAs)
- **shake**: For interactive feedback (optional)
- Keep animations simple and retro

### Layout Principles
- Clear visual hierarchy with large, bold elements
- Generous spacing between components
- Center-aligned, symmetric layouts
- Prominent CTAs with thick borders and hard shadows
