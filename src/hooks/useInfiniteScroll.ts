import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchMediaItems } from '../services/mockData';

export const useInfiniteScroll = () => {
  return useInfiniteQuery({
    queryKey: ['mediaItems'],
    queryFn: ({ pageParam = 0 }) => fetchMediaItems(pageParam, 20),
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.hasMore ? lastPage.nextOffset : undefined;
    },
    initialPageParam: 0,
  });
};
