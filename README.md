# Client Portal: HubShare welcome widget

A neutral, self-contained welcome section for a HubShare dashboard HTML widget. It has a hero banner, quick-action tiles, a "How it works" section, key dates, a contact band and a security note.

**Live preview:** https://jdedwards10-inspire.github.io/hubshare-welcome-widget/

## Use
1. In HubShare, edit the dashboard and add an **HTML widget**, set to full width.
2. Paste everything between `START WIDGET` and `END WIDGET` in `widget.html`.
3. Replace "Your Firm", the `href="#"` placeholders, and the colors in `.cpw{--navy…--gold…}` with your own.

## Notes
- All CSS is scoped under `.cpw`, and there's no JavaScript and no external images.
- Fonts (Inter, Domine) load from Google Fonts, falling back to Segoe UI and Georgia.
- The layout adapts: 4 tiles across on wide screens, 2 below 1100 px, and 1 on mobile.
- The dates shown are sample US tax deadlines. Edit them for your audience.
