# of Love and Hope

A React + Vite + Tailwind website for **of Love and Hope**, a heart-based community in Berry Hill, Nashville.

## Sections

- **Hero** — mission statement, "Music is healing"
- **Our Founder** — Constance's biography
- **Workshops** — meditation, energy work, reiki, chakra balancing, compassion practice
- **Berry Hill Community** — holistic practitioner network
- **Volunteer** — interest form (front-end only for now, see note below)
- **Footer** — contact info

## Running locally

```bash
npm install
npm run dev
```

Then open the local address it prints (usually `http://localhost:5173`).

## Building for production

```bash
npm run build
```

This outputs a `dist/` folder you can deploy anywhere that serves static files (Netlify, Vercel, GitHub Pages, etc.). Run `npm run preview` to check the production build locally.

## Customizing

- **Colors & fonts**: `tailwind.config.js`
- **Founder photo**: replace the circular placeholder in `src/components/Founder.jsx` with an `<img>` tag pointing at a photo in `src/assets/`
- **Volunteer form**: `src/components/Volunteer.jsx` currently just shows a thank-you message on submit. Wire the `handleSubmit` function to an email service (e.g. Formspree) or your own backend to actually collect signups.
- **Contact email / address**: `src/components/Footer.jsx`
