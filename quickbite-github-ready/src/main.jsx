import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(<App />)

window.INITIAL_PRODUCTS = [{"id": "cereals-beans", "name": "Beans (Cereals)", "price": 3.5, "category": "Cereals", "description": "High-quality dry beans."}, {"id": "meat-beef", "name": "Beef Meat", "price": 6.5, "category": "Meat", "description": "Fresh local beef per kg."}];
