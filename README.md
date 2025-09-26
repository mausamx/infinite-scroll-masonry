# Pinterest-Style Infinite Scroll Gallery

A responsive, infinite scroll masonry gallery built with React, featuring Pinterest-like design and smooth user experience.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd infinite-scroll-masonry-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Visit `http://localhost:3000`

## ✨ Features

- **📱 Responsive Design**: 2-7 columns based on screen size
- **♾️ Infinite Scroll**: Smooth, never-ending content loading
- **🎨 Pinterest-Style UI**: Clean, modern interface with hover effects
- **⚡ Fast Performance**: Optimized with React Query and lazy loading
- **📱 Mobile-First**: Touch-friendly design for all devices
- **🎬 Media Support**: Images and videos with aspect ratio preservation

## 🛠️ Tech Stack

- **React 19** - Functional components with hooks
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **Intersection Observer** - Smooth infinite scroll detection

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Gallery.tsx     # Main gallery component
│   ├── MasonryGrid.tsx # Masonry layout implementation
│   ├── MediaItem.tsx   # Individual media item card
│   ├── MediaDetail.tsx # Detail view for individual items
│   └── Skeleton.tsx    # Loading skeleton component
├── hooks/              # Custom React hooks
│   ├── useInfiniteScroll.ts
│   └── useIntersectionObserver.ts
├── services/           # API simulation
│   └── mockData.ts
├── types/              # TypeScript type definitions
│   └── index.ts
└── utils/              # Utility functions
    └── index.ts
```

## 🎯 Key Features Explained

### Responsive Masonry Layout
- **Mobile (2 columns)**: Optimized for touch interaction
- **Tablet (3 columns)**: Balanced layout for medium screens
- **Desktop (4-7 columns)**: Full Pinterest experience

### Infinite Scroll
- Uses Intersection Observer for smooth detection
- Loads 20 items per batch
- No jarring transitions or layout shifts

### Data Management
- React Query for efficient caching
- Simulated API with realistic delays
- Proper error handling and loading states

## 🚀 Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## 📱 Responsive Breakpoints

| Screen Size | Columns | Description |
|-------------|---------|-------------|
| < 640px | 2 | Mobile phones |
| 640px - 768px | 2 | Large mobile |
| 768px - 1024px | 3 | Tablets |
| 1024px - 1280px | 4 | Small laptops |
| 1280px - 1536px | 5 | Large laptops |
| 1536px - 1920px | 6 | Desktops |
| > 1920px | 7 | Large desktops |

## 🎨 Customization

### Adding New Media Types
1. Update the `MediaItem` interface in `src/types/index.ts`
2. Modify the `generateMockItem` function in `src/services/mockData.ts`
3. Update the `MediaItem` component to handle the new type

### Styling Changes
- All styles use Tailwind CSS utility classes
- Custom animations are defined in `src/index.css`
- Responsive breakpoints can be adjusted in `src/components/Gallery.tsx`

## 🔧 Development

### Code Quality
- TypeScript for type safety
- ESLint for code linting
- Modular component architecture
- Custom hooks for reusable logic

### Performance Optimizations
- Lazy loading for images
- Intersection Observer for efficient scroll detection
- React Query for intelligent caching
- Smooth animations with CSS transitions

## 📄 License

This project is created for educational purposes.

---
