const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept']
}));

// Explicitly handle preflight requests for all routes
app.options('*', cors());
app.use(express.json());

// Helper to load restaurant data
const getRestaurantsData = () => {
  const filePath = path.join(__dirname, 'data', 'restaurants.json');
  try {
    const rawData = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(rawData);
  } catch (error) {
    console.error('Error reading restaurants data:', error);
    return [];
  }
};

// 1. GET /api/restaurants
app.get('/api/restaurants', (req, res) => {
  const restaurants = getRestaurantsData();
  // Simply return all restaurants (filtering/searching is done on frontend)
  res.json(restaurants);
});

// 2. GET /api/restaurants/:id
app.get('/api/restaurants/:id', (req, res) => {
  const restaurants = getRestaurantsData();
  const id = parseInt(req.params.id, 10);
  const restaurant = restaurants.find(r => r.id === id);
  
  if (restaurant) {
    res.json(restaurant);
  } else {
    res.status(404).json({ error: 'Restaurant not found' });
  }
});

// 3. GET /api/categories
app.get('/api/categories', (req, res) => {
  // Extract categories dynamically or use static list matching frontend categories
  const categories = [
    { id: 'pizza', name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=150&q=80' },
    { id: 'burgers', name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=150&q=80' },
    { id: 'north-indian', name: 'North Indian', image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=150&q=80' },
    { id: 'south-indian', name: 'South Indian', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=150&q=80' },
    { id: 'chinese', name: 'Chinese', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=150&q=80' },
    { id: 'desserts', name: 'Desserts', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=150&q=80' },
    { id: 'biryani', name: 'Biryani', image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=150&q=80' },
    { id: 'asian', name: 'Asian', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=150&q=80' },
    { id: 'mughlai', name: 'Mughlai', image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=150&q=80' },
    { id: 'healthy', name: 'Healthy', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=80' },
    { id: 'street-food', name: 'Street Food', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=150&q=80' },
    { id: 'drinks', name: 'Drinks', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=150&q=80' }
  ];
  res.json(categories);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
