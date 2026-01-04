# Mini E-Commerce Product & Cart App

A clean, fully functional React e-commerce application built with Vite. This project demonstrates React fundamentals, component design, state management, and best practices.

## Features Implemented

### ✅ Core Requirements

1. **Product Listing**
   - Display 15-20 products in a responsive grid layout
   - Shows product name, price, category, and stock status
   - Add to Cart buttons (disabled when out of stock)
   - Fetches products from DummyJSON API

2. **Search & Filter System**
   - Real-time search by product name
   - Filter products by category
   - Sort by price (Low → High, High → Low)
   - Clear All Filters button
   - All filters work together seamlessly

3. **Shopping Cart**
   - Add items to cart
   - Remove items from cart
   - Update item quantities
   - Real-time cart summary (total items & price)
   - Quantity cannot exceed available stock
   - Empty cart state message
   - **Bonus: Persists cart data to localStorage**

4. **UI & UX**
   - Product list doesn't re-render when cart changes (optimized with useCallback)
   - Clean empty states (no products found, empty cart)
   - Responsive design for mobile, tablet, and desktop
   - Smooth animations and transitions
   - Professional styling without UI libraries

## Project Structure

```
ecommerce-app/
├── src/
│   ├── components/
│   │   ├── ProductList.jsx / ProductList.css
│   │   ├── ProductCard.jsx / ProductCard.css
│   │   ├── SearchAndFilter.jsx / SearchAndFilter.css
│   │   ├── Cart.jsx / Cart.css
│   │   └── CartItem.jsx / CartItem.css
│   ├── App.jsx / App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5174` (or the next available port)

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Code Architecture

### State Management
- **App.jsx** (Parent Component): Manages all global state
  - `products`: Product data from API
  - `cart`: Cart items with quantities
  - `filters`: Search, category, and sort filters
  - All state updates are centralized for easy debugging

### Component Design
- **ProductList**: Renders grid of products (memoized to prevent unnecessary re-renders)
- **ProductCard**: Individual product display with add-to-cart button
- **SearchAndFilter**: Filter controls panel
- **Cart**: Cart summary and item list
- **CartItem**: Individual cart item with quantity controls

### Key Implementation Details

1. **localStorage Integration**
   - Cart automatically saves to localStorage
   - Persists across browser sessions
   - Initializes from localStorage on app load

2. **API Integration**
   - Uses DummyJSON API (`https://dummyjson.com/products`)
   - Fetches up to 50 products on mount
   - Error handling with user-friendly messages
   - Loading state indication

3. **Performance Optimization**
   - `useCallback` for filter function to prevent unnecessary recalculations
   - Components only re-render when their props change
   - Product list isolated from cart state changes

4. **Responsive Design**
   - Mobile-first approach
   - Grid layout adapts from 2 columns (mobile) to 4+ columns (desktop)
   - Touch-friendly button sizes
   - Sidebar becomes full-width on tablets

## Edge Cases Handled

✅ Out of stock products (Add to Cart button disabled)
✅ Quantity cannot exceed available stock
✅ Empty cart state
✅ No products matching filters
✅ Network errors (graceful error message)
✅ Image loading failures (placeholder image)
✅ Cart data persistence across sessions
✅ Preventing cart from reflecting on product list

## Styling Approach

- Pure CSS (no frameworks like Material UI, Bootstrap, etc.)
- CSS Modules / Standard CSS files per component
- Consistent color scheme and typography
- Flexbox and CSS Grid for layouts
- Smooth transitions and hover effects

## Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Testing Notes

To test the application:

1. **Search Functionality**: Type in the search box to filter products by name
2. **Category Filter**: Select a category to view only products from that category
3. **Price Sorting**: Use the sort dropdown to arrange products by price
4. **Add to Cart**: Click "Add to Cart" button to add products
5. **Cart Updates**: Watch the cart summary update in real-time
6. **Stock Validation**: Try to increase quantity beyond available stock
7. **Persistence**: Add items to cart, refresh the page - cart persists
8. **Empty States**: Clear all filters to see empty state message

## License

MIT
