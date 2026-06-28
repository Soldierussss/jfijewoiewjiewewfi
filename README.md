# MahsaShop

A fun, fictional "store" that sells fighter jets, supercars, airplanes, robots, and tanks — all for $1. Built as a static website (pure HTML, CSS, and JavaScript, no build tools or frameworks required).

## Features

- 🔍 **Search bar** on the homepage — search across every product in the store.
- ☰ **Side menu** (top-left hamburger icon) with links to each category: Fighter, Cars, Tanks, Airplane, Robots.
- 🛒 5 category pages, each with its own product grid and its own search box.
- 💵 Every product is $1, shown as a rotated "stamp" badge on each card.
- 😂 Clicking **Buy** pops up a big laughing emoji — it's a joke store, nobody is actually shipping a tank.
- 🎨 Black / white / red theme throughout, styled like a stenciled military-surplus clearance catalog.

## File structure

```
MahsaShop/
├── index.html        Homepage (search + featured products)
├── fighters.html     Fighter jets category
├── cars.html          Cars category
├── airplanes.html     Airplanes category
├── robots.html        Robots category
├── tanks.html          Tanks category
├── css/
│   └── style.css      All styling
├── js/
│   ├── products.js   Product data (name, category)
│   └── main.js        Rendering, sidebar, search, buy gag
└── README.md
```

## Running locally

No build step is needed — it's plain static HTML/CSS/JS. Just open `index.html` in a browser, or serve the folder with any static file server, for example:

```bash
# Python 3
python3 -m http.server 8000

# then open http://localhost:8000
```

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `mahsashop`).
2. Push this folder's contents to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: MahsaShop"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to `Deploy from a branch`, pick the `main` branch and the `/ (root)` folder, then save.
5. After a minute, your site will be live at:
   `https://<your-username>.github.io/<your-repo>/`

## Adding more products

Open `js/products.js` and add a new object to the `PRODUCTS` array, for example:

```js
{ id: "c11", name: "Bugatti Chiron", category: "cars" }
```

The `category` value must match one of: `fighters`, `cars`, `airplanes`, `robots`, `tanks`. The new item will automatically show up on its category page and in homepage search results — no other code changes needed.
