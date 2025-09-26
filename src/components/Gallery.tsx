import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { MasonryGrid } from './MasonryGrid';
import { MediaItem } from '../types';

export const Gallery: React.FC = () => {
  const navigate = useNavigate();
  const [columnCount, setColumnCount] = useState(4);
  
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useInfiniteScroll();

  // Determine column count based on screen width - matching Pinterest's responsive design
  useEffect(() => {
    const calculateColumnCount = () => {
      if (window.innerWidth >= 1920) return 7; // Large desktop (7 columns)
      if (window.innerWidth >= 1536) return 6; // Desktop (6 columns)
      if (window.innerWidth >= 1280) return 5; // Large laptop (5 columns)
      if (window.innerWidth >= 1024) return 4; // Laptop (4 columns)
      if (window.innerWidth >= 768) return 3; // Tablet (3 columns)
      if (window.innerWidth >= 640) return 2; // Mobile (2 columns)
      return 2; // Default mobile (2 columns)
    };

    setColumnCount(calculateColumnCount());

    const handleResize = () => {
      setColumnCount(calculateColumnCount());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleItemClick = (id: string) => {
    navigate(`/g/${id}`);
  };

  const loadMoreRef = useIntersectionObserver({
    onIntersect: () => {
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    enabled: !!hasNextPage,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-4 w-64"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-96"></div>
          </div>
          <MasonryGrid
            items={[]}
            onItemClick={handleItemClick}
            isLoading={true}
          />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Something went wrong
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Please try refreshing the page.
          </p>
        </div>
      </div>
    );
  }

  const allItems: MediaItem[] = data?.pages.flatMap(page => page.items) || [];

  return (
    <div className="min-h-screen bg-white text-gray-900 flex">
      {/* Left Sidebar - Hidden on mobile */}
      <aside className="hidden lg:block w-16 xl:w-64 bg-white border-r border-gray-200 sticky top-0 h-screen">
        <div className="flex flex-col items-center lg:items-start p-4 space-y-6">
          {/* Pinterest Logo */}
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          
          {/* Navigation Items */}
          <nav className="flex flex-col space-y-4 w-full">
            <a href="#" className="flex items-center space-x-3 text-gray-700 hover:text-red-600 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              <span className="hidden xl:block text-sm font-medium">Home</span>
            </a>
            
            <a href="#" className="flex items-center space-x-3 text-gray-700 hover:text-red-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span className="hidden xl:block text-sm font-medium">Search</span>
            </a>
            
            <a href="#" className="flex items-center space-x-3 text-gray-700 hover:text-red-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="hidden xl:block text-sm font-medium">Saved</span>
            </a>
            
            <a href="#" className="flex items-center space-x-3 text-gray-700 hover:text-red-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span className="hidden xl:block text-sm font-medium">Create</span>
            </a>
          </nav>
          
          {/* User Profile */}
          <div className="mt-auto">
            <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {/* Top Header - Mobile and Desktop */}
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Mobile Menu Button */}
              <button className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              
              {/* Pinterest Logo - Mobile */}
              <div className="lg:hidden flex items-center">
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">P</span>
                </div>
                <span className="ml-2 text-xl font-bold text-gray-900">Pinterest</span>
              </div>
              
              {/* Search bar - Desktop */}
              <div className="hidden lg:block flex-1 max-w-md mx-8">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search"
                    className="w-full px-4 py-2 pl-10 pr-4 text-gray-700 bg-gray-100 rounded-full focus:outline-none focus:bg-white focus:ring-2 focus:ring-red-500"
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* User profile - Desktop */}
              <div className="hidden lg:flex items-center space-x-4">
                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile search bar */}
        <div className="lg:hidden px-4 py-3 bg-gray-50">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-full px-4 py-2 pl-10 pr-4 text-gray-700 bg-white rounded-full focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Masonry grid - full width */}
        <div className="flex-1">
          <MasonryGrid
            items={allItems}
            onItemClick={handleItemClick}
            isLoading={isFetchingNextPage}
            columnCount={columnCount}
          />

          {/* Intersection observer target */}
          <div ref={loadMoreRef} className="h-4" />

          {/* Loading indicator */}
          {isFetchingNextPage && (
            <div className="flex justify-center py-8">
              <div className="flex items-center space-x-2 text-gray-500 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-500" />
                <span className="text-sm font-medium">Loading more images...</span>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
