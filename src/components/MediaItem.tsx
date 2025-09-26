import React from 'react';
import { MediaItem as MediaItemType } from '../types';
import { cn } from '../utils';

interface MediaItemProps {
  item: MediaItemType;
  onClick: (id: string) => void;
  index: number;
}

export const MediaItem: React.FC<MediaItemProps> = ({ item, onClick, index }) => {
  const handleClick = () => {
    onClick(item.id);
  };

  return (
    <div
      className={cn(
        'group cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-fade-in'
      )}
      style={{
        animationDelay: `${index * 50}ms`,
        animationFillMode: 'both'
      }}
      onClick={handleClick}
    >
      <div className="relative">
        {item.type === 'video' ? (
          <video
            src={item.url}
            className="w-full h-auto object-cover"
            style={{ aspectRatio: item.aspectRatio }}
            muted
            loop
            playsInline
          />
        ) : (
          <img
            src={item.url}
            alt={item.title}
            className="w-full h-auto object-cover transition-transform duration-300"
            style={{ aspectRatio: item.aspectRatio }}
            loading="lazy"
          />
        )}

        {/* Video Play Overlay */}
        {item.type === 'video' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white/95 dark:bg-black/95 rounded-full p-4 shadow-lg">
              <svg className="h-8 w-8 text-gray-900 dark:text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 5v10l8-5-8-5z" />
              </svg>
            </div>
          </div>
        )}

        {/* Pinterest-style action buttons - only visible on hover */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <div className="flex space-x-2">
            <button 
              className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Save clicked for:', item.title);
              }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              Save
            </button>
            <button 
              className="bg-white/90 hover:bg-white active:bg-gray-100 text-gray-700 p-2 rounded-full shadow-lg transition-all duration-200 hover:shadow-xl transform hover:scale-110"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Share clicked for:', item.title);
              }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
              </svg>
            </button>
            <button 
              className="bg-white/90 hover:bg-white active:bg-gray-100 text-gray-700 p-2 rounded-full shadow-lg transition-all duration-200 hover:shadow-xl transform hover:scale-110"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('More options clicked for:', item.title);
              }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Gradient overlay - only visible on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Text overlay - only visible on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
        </div>
      </div>
    </div>
  );
};
