# BiteFinder | Zomato-Inspired Restaurant Discovery Platform

BiteFinder is a high-performance, responsive, full-stack restaurant discovery platform designed with React (Vite) and Node.js (Express.js). It replicates Zomato's primary user journey—searching, filtering, and checking restaurant details—enhanced with modern features like theme selection (light/dark mode), persistent favorites, and a deduplicated "Recently Viewed Restaurants" list.

---

## Technical Stack

- **Frontend**: React 18, Vite, React Router DOM, Tailwind CSS, Framer Motion, React Icons, Axios.
- **Backend**: Node.js, Express.js, CORS.
- **State Management**: React Context API (`ThemeContext`, `FavoritesContext`).
- **Data Persistence**: Local Storage (via `useLocalStorage` custom hook).

---

## Project Structure

```text
d:/Hookux/
├── client/
│   ├── src/
│   │   ├── components/       # Reusable components (Navbar, Footer, ErrorBoundary, Cards, etc.)
│   │   ├── context/          # React Contexts (ThemeContext, FavoritesContext)
│   │   ├── hooks/            # Custom hooks (useLocalStorage, useDebounce)
│   │   ├── pages/            # Page components (Home, Listing, Details, Favorites, NotFound)
│   │   ├── services/         # Axios API Client definition
│   │   ├── App.jsx           # Lazy router configurations
│   │   ├── index.css         # Tailwind configurations
│   │   └── main.jsx          # React entry point
│   ├── tailwind.config.js    # Tailwind colors and fonts
│   └── package.json          # Frontend dependencies
└── server/
    ├── data/
    │   └── restaurants.json  # Comprehensive mock restaurant data
    ├── index.js              # Express REST Server
    └── package.json          # Backend dependencies
```

---

## Features & System Optimization

### 1. Minimalistic & Performant Architecture
All restaurant searching, sorting, and filtering computations are offloaded to the client side. This simplifies backend logic, reduces server workload, and delivers instantaneous user interactions.

### 2. URL State Synchronization
All active search queries, cuisine categories, price tags, and quick-filter states are mirrored dynamically inside the browser URL search query parameters. Users can share links to specific filtered pages, and browser navigation (back/forward buttons) works seamlessly.

### 3. Reusable Hooks & Contexts
- `useLocalStorage`: Unified hook to fetch, update, and write state objects dynamically to `localStorage`. Used for favorite states, "Recently Viewed" history, and user theme preferences.
- `useDebounce`: Limits API and filter checks by delaying state updates by 300ms, enhancing input performance.

### 4. Improvements Over Zomato
- **Recently Viewed History**: Tracks up to 5 recently visited restaurants, automatically removing duplicates and shifting the newest visit to the top.
- **Light & Dark Mode**: Persistent and system-harmonious theme toggle.
- **Skeleton Loaders**: Provides elegant, matching CSS pulse skeletons to indicate background fetching instead of raw text loaders.
- **Error Boundaries**: Catches react-based runtime exceptions gracefully to ensure a robust user experience.
- **User Reviews**: Seperate user based reviews with pictures added for both restaurants and particular dishes in a restaurant.

### 5. Accessibility (A11y)
- **Semantic HTML**: Standard layouts (`nav`, `main`, `footer`, `section`, `article`, `header`).
- **Keyboard Friendly**: Clear `:focus-visible` ring indicators across all navigation links, buttons, and input elements.
- **Screen Reader Support**: Standard `aria-label` descriptors and descriptive image `alt` texts on cards.

### 6. Performance
- **Route-Based Code Splitting**: Utilizes `React.lazy()` and `Suspense` inside `App.jsx` to load page chunks dynamically, lowering main bundle weight.
- **Image Optimization**: Implements lazy loading (`loading="lazy"`) and optimized aspect ratio image wraps for faster paint times.

---

## Backend REST Endpoints

1. **GET `/api/restaurants`**: Fetches the complete list of restaurants (including detailed descriptions, reviews, locations, and category flags).
2. **GET `/api/restaurants/:id`**: Fetches details, contacts, and tabbed menus (Starters, Main Course, Desserts, Beverages) of a specific restaurant.
3. **GET `/api/categories`**: Fetches categories for quick-search selection on the homepage.

---

## Local Setup Instructions

### 1. Run the Express Backend
```bash
cd server
npm install
npm run dev # Starts server on http://localhost:5000
```

### 2. Run the Vite Frontend
```bash
cd client
npm install
npm run dev # Starts client on http://localhost:5173
```
