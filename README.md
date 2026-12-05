# Portfolio

Gammarkin's portfolio: a small universe where every project is a planet and every company is a space station.
Made with React, Sass and Three.js (react-three-fiber) on Vite.

You can see the live project [here](https://gammarkin.github.io/portfolio/).

---

## What's inside

- **Map:** a low-poly solar system. Click a planet to fly to it and open the project.
- **Captain's log:** the same universe as a timeline, from the first deploy to today.
- **Constellations:** pick a technology to light up every project and mission that uses it.
- **Space stations:** professional experience, told as missions (problem, my part, result).
- The years of experience are calculated from the career start date, so the page never goes stale.

---

## Running locally

- With Git installed, clone the project repo:

<code>
git clone https://github.com/gammarkin/portfolio
</code>

- With Node 20.19 or newer installed, install all the project dependencies:

<code>
npm install
</code>

- Finally, start the project:

<code>
npm run dev
</code>

---

## Deploying

<code>
npm run deploy
</code>

Builds the site and publishes the `dist` folder to the `gh-pages` branch.

---

## Editing content

- Projects (planets): `src/data/projects.js`
- Experience (stations): `src/data/experience.js`
- Name, links and career start date: `src/data/career.js`
