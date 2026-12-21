# Scratchwork

Timed math practice that looks and feels like a page from your notebook.
Pick a subject, set your rules, and see how many problems you can solve before the clock runs out.

## Modes

**Arithmetic.** A mental-math speed drill with addition, subtraction, multiplication and division.
You can turn each operation on or off, choose the number ranges and pick the round length (default: 2 minutes).
Type the right answer and the next problem appears right away, with no Enter key needed.

**Algebra I.** Four kinds of questions:

- Solve for x (`3x + 5 = 17`)
- Systems of two equations
- Slope from a graph
- Slope from two points

Optional easy fractions. Default round: 3 minutes.

Both modes have a **Skip** button that shows the answer, and every finished round is saved to your
**history** with your best score per mode and round length. History is stored in your browser
(`localStorage`), so it stays on your device and there's no account needed.

More subjects (Geometry, Calculus, Discrete Math) are coming soon.

## Built with

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [React Router](https://reactrouter.com)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Lucide](https://lucide.dev) icons

## Run it locally

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

Other scripts:

- `npm run build`: production build into `dist/`
- `npm run preview`: serve that build locally
- `npm run lint`: check the code with ESLint

## Deploying

The app is deployed on Vercel. `vercel.json` sends every URL to `index.html`, so React Router can
handle pages like `/play/arithmetic` even when someone refreshes or opens a direct link.
