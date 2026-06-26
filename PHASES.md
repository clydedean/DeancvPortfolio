
# Phase 1: Terminal Commands

1. **Stop the running server**:
   Press `Ctrl+C` in your terminal.

2. **Install dependencies**:
   ```bash
   npm install tailwindcss postcss autoprefixer framer-motion lucide-react
   ```

3. **Initialize Tailwind**:
   ```bash
   npx tailwindcss init -p
   ```

# Phase 2: Manual Config Check
Ensure `tailwind.config.js` looks like this (though we use CDN for this demo environment):
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

# Phase 3 & 4: Code Implementation
The code provided in the XML files handles the Data Layer (constants.ts) and Components Layer.

# Final Step: Restart Server
```bash
npm run dev
```
