# Pixel Tower

Pixel Tower is a small, original pixel-art dungeon game built with HTML5 canvas, CSS, and vanilla JavaScript. Explore three 12x12 floors, manage keys and upgrades, battle tower creatures, and reach the summit.

## Play locally

No build step or dependencies are required.

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Move with the arrow keys or WASD.

## Items and tiles

- Yellow keys open yellow doors and are consumed when used.
- Red crystals permanently add 3 attack.
- Blue crystals permanently add 3 defence.
- Small potions restore 30 HP.
- Aqua stairs go up; violet stairs go down.
- Three enemy types have different HP, attack, defence, and gold rewards.

Automatic combat uses attack minus defence. You can revisit earlier floors, and defeated enemies, collected items, and opened doors remain gone until the run restarts.

## Deploy to GitHub Pages

1. Push the project to a GitHub repository.
2. Open the repository's **Settings**, then select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the game (usually `main`), choose `/ (root)`, and save.
5. GitHub will display the public game URL when deployment finishes.

All paths are relative, so the game works from a GitHub Pages project site without configuration.

## Project files

- `index.html` contains the page structure, HUD, canvas, and overlays.
- `style.css` provides the existing responsive pixel-inspired presentation.
- `js/map.js` contains the three editable floor maps and mutable map helpers.
- `js/player.js` creates player state and defines the three enemy types.
- `js/combat.js` resolves automatic battles.
- `js/game.js` coordinates input, floor travel, items, retained state, HUD, and drawing.
