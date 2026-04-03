# 4055 Build Notes

Yes — you can put this into a website and make it playable. Three.js runs in the browser, and static hosting works well for projects like this when the files are served from a real web server or static host rather than opened directly from disk [web:132][web:135][web:145].

## How to run it

1. Put `index.html`, `style.css`, and `game.js` in the same folder.
2. Serve the folder with a local web server.
3. Open `index.html` through the server URL.

## Easy hosting options

- GitHub Pages for a simple static site deploy [web:137][web:140].
- Vercel or similar static hosting platforms [web:111][web:132].
- Any basic web host that serves HTML, CSS, and JS files [web:135][web:138].

## Important note

If you open the HTML file directly from your computer, browser security can block module imports and asset loading, so use a local server or hosted site instead [web:145][web:139].

## What the code already has

- Stable selection cards.
- Seven stables with rosters and creature lore.
- A large overworld with six portals.
- Progressive quests.
- Creatures, combat, bosses, and save/load.

## Best next upgrades

- Add audio and music.
- Replace placeholder shapes with real models.
- Add boss phases and special attacks.
- Add a minimap and inventory screen.
- Add a quest journal and stable intro cutscenes.


## Playable site setup

### Local test

Use a local static server in the folder that contains `index.html`, `style.css`, and `game.js`.

Examples:
- `python -m http.server 8000`
- `npx serve`
- VS Code Live Server

Then open `http://localhost:8000` in your browser.

### Upload to a website

For a simple public build:
1. Put the files in one folder.
2. Upload that folder to GitHub Pages, Vercel, or another static host.
3. Make `index.html` the entry page.
4. Check that the `src` and `href` paths still point to `./style.css` and `./game.js`.

### If it does not load

- Make sure the files are in the same folder.
- Make sure the browser console shows no missing file errors.
- If audio is added later, it must start after a user click.

## What to do before launch

- Test the stable cards.
- Test portal unlocking in order.
- Test saving and loading.
- Test ranged attacks and boss fights.
- Test on desktop first, then mobile if you want touch support.


## Screenshot mockups

Three concept screenshots were generated for the project:
- Menu mockup.
- World map mockup.
- Stable roster mockup.

Use them as visual references when you refine the UI.


## Final launch checklist

- Run a spelling pass on text in the menu, quests, and README.
- Open the browser console and check for errors.
- Click Start Game and test stable selection.
- Test each portal unlock in order.
- Test melee, ranged attacks, bosses, save, and load.
- If you add music, place the file in `./music/ambient.mp3` or adjust the path.
- Keep the game visually stylized, high-contrast, and readable for the 90s-inspired look.

## WoW-style direction

For a World of Warcraft-like feel, keep the world open and readable, use strong zone identity, chunky fantasy UI panels, large quest text, a visible minimap, and a sense that the player is always moving toward the next region or upgrade.


## Audio files

Place your own audio files here if you want music and sound effects:
- `music/ambient.mp3`
- `sfx/shoot.mp3`
- `sfx/hit.mp3`
- `sfx/loot.mp3`
- `sfx/portal.mp3`
- `sfx/boss.mp3`

If the files are missing, the game should still run; the audio buttons simply will not play anything.
