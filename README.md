# Risk Pathway Consult website

Static website (no build step needed).

## Structure
- index.html        page markup
- css/styles.css    all styles
- js/script.js      risk matrix, sector tabs, risk calculator, menu, contact form
- assets/images/    logo, photos and avatars

## Run
Open index.html in a browser, or serve the folder:
    python3 -m http.server 8000

## Notes
- Fonts (Inter, Lato) load from Google Fonts, so an internet connection is needed for them.
- The contact form opens the visitor's email app (mailto:). Set MAIL at the top of js/script.js.
