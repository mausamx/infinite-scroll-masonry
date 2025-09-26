import React from 'react';
import { SkeletonProps } from '../types';
import { cn } from '../utils';

export const Skeleton: React.FC<SkeletonProps> = ({ className, style, ...props }) => {
  return (
    <div
      className={cn(
        'animate-pulse bg-gray-200 dark:bg-gray-700 rounded-2xl',
        className
      )}
      style={style}
      {...props}
    />
  );
};
