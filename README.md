# Pixel Tower

Pixel Tower is a small, original pixel-art dungeon game built with HTML5 canvas, CSS, and vanilla JavaScript. Explore a 12×12 floor, choose whether to battle its guardian, and reach the staircase.

## Play locally

No build step or dependencies are required.

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Move with the arrow keys or WASD.

You can also serve the folder with any basic static file server, but this is optional.

## Deploy to GitHub Pages

1. Push the project to a GitHub repository.
2. Open the repository's **Settings**, then select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the game (usually `main`), choose `/ (root)`, and save.
5. GitHub will display the public game URL when deployment finishes.

All paths are relative, so the game works from a GitHub Pages project site without configuration.

## Project files

- `index.html` contains the page structure, HUD, canvas, and game overlays.
- `style.css` provides the responsive pixel-inspired presentation.
- `js/map.js` defines the 12×12 floor and its tile lookup.
- `js/player.js` creates the player and enemy state.
- `js/combat.js` resolves automatic battles.
- `js/game.js` coordinates input, game state, the HUD, and canvas drawing.

## Rules

- Walls block movement.
- Walking into the guardian starts automatic combat.
- Combat damage is based on attack minus defence; the guardian retaliates between player attacks.
- The guardian is optional. Reach the staircase to complete the floor.
- If HP reaches zero, restart from the Game Over screen.
