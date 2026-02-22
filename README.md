# Caesar Cipher Tool

A simple web app for encoding and decoding text with a [Caesar cipher](https://en.wikipedia.org/wiki/Caesar_cipher). Built with vanilla HTML, CSS, and JavaScript.

## Features

- **Encrypt or decrypt** — Switch between modes with one click
- **Adjustable shift (1–25)** — Use the slider to set the cipher key
- **Live alphabet strip** — See how letters map to each other as you change the shift; the cipher row slides so you can watch letters line up
- **Live output** — Result updates as you type or change the shift

Only letters A–Z and a–z are shifted; numbers, spaces, and punctuation stay unchanged.

## How to run

1. Clone the repo (or download the files).
2. Open `index.html` in your browser, **or** run a local server from the project folder:
   ```bash
   npx serve
   ```
   Then open the URL shown (e.g. `http://localhost:3000`).

No build step or dependencies required.

## Project structure

```
caesar-cipher/
├── index.html   # Page structure and content
├── styles.css   # Layout and theme
├── script.js    # Cipher logic and UI behavior
└── README.md
```

## License

MIT (or your choice) — feel free to use and modify.
