import React, { useEffect, useRef, useState } from 'react';
import { MediaItem as MediaItemType } from '../types';
import { MediaItem } from './MediaItem';
import { Skeleton } from './Skeleton';

interface MasonryGridProps {
  items: MediaItemType[];
  onItemClick: (id: string) => void;
  isLoading: boolean;
  columnCount?: number;
}

export const MasonryGrid: React.FC<MasonryGridProps> = ({
  items,
  onItemClick,
  isLoading,
  columnCount = 4,
}) => {
  const [columns, setColumns] = useState<MediaItemType[][]>([]);
  const gridRef = useRef<HTMLDivElement>(null);

  // Distribute items into columns to minimize gaps
  useEffect(() => {
    if (items.length === 0) {
      setColumns([]);
      return;
    }

    const newColumns: MediaItemType[][] = Array.from({ length: columnCount }, () => []);
    const columnHeights: number[] = Array(columnCount).fill(0);

    items.forEach((item) => {
      // Find the shortest column
      const minHeight = Math.min(...columnHeights);
      const targetColumnIndex = columnHeights.indexOf(minHeight);

      // Add item to the target column
      newColumns[targetColumnIndex].push(item);

      // Estimate item height (aspectRatio * some_base_height_factor)
      const estimatedHeight = item.height || (item.aspectRatio ? 300 / item.aspectRatio : 300);
      columnHeights[targetColumnIndex] += estimatedHeight + 16; // Add item height + gap
    });

    setColumns(newColumns);
  }, [items, columnCount]);


  return (
    <div className="w-full">
      <div
        ref={gridRef}
        className="grid transition-all duration-300"
        style={{
          gridTemplateColumns: `repeat(${columnCount}, 1fr)`,
          gap: '16px',
          padding: '16px',
        }}
      >
        {columns.map((column, colIndex) => (
          <div key={colIndex} className="flex flex-col" style={{ gap: '16px' }}>
            {column.map((item, itemIndex) => (
              <MediaItem
                key={item.id}
                item={item}
                onClick={onItemClick}
                index={itemIndex}
              />
            ))}
          </div>
        ))}
        
        {isLoading &&
          Array.from({ length: columnCount }).map((_, colIndex) => (
            <div key={`skeleton-col-${colIndex}`} className="flex flex-col" style={{ gap: '16px' }}>
              {Array.from({ length: Math.floor(Math.random() * 3) + 2 }).map((_, itemIndex) => (
                <Skeleton
                  key={`skeleton-${colIndex}-${itemIndex}`}
                  className="w-full rounded-2xl animate-pulse"
                  style={{
                    aspectRatio: Math.random() * 1.5 + 0.5,
                    height: 'auto',
                  }}
                />
              ))}
            </div>
          ))}
      </div>
    </div>
  );
};
