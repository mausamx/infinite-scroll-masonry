import { MediaItem, ApiResponse } from '../types';
import { generateId, getRandomAspectRatio } from '../utils';

const videoUrls = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
];


const descriptions = [
  'A beautiful moment captured in time',
  'Inspiring creativity and imagination',
  'Perfect blend of art and nature',
  'Stunning visual composition',
  'Amazing attention to detail',
  'Creative expression at its finest',
  'Beautiful colors and textures',
  'Inspiring and thought-provoking',
  'Perfect balance and harmony',
  'Stunning visual storytelling',
];

const tags = [
  'photography', 'art', 'design', 'nature', 'creative', 'beautiful', 'inspiring',
  'landscape', 'architecture', 'colorful', 'minimalist', 'modern', 'vintage',
  'abstract', 'portrait', 'street', 'urban', 'rural', 'ocean', 'mountain',
  'forest', 'sunset', 'sunrise', 'night', 'day', 'winter', 'summer', 'spring', 'autumn'
];

function generateMockItem(): MediaItem {
  const isVideo = Math.random() < 0.2; // 20% chance of video
  const aspectRatio = getRandomAspectRatio();
  
  // More varied widths for better Pinterest look
  const baseWidths = [280, 320, 360, 400, 440, 480, 520];
  const width = baseWidths[Math.floor(Math.random() * baseWidths.length)];
  const height = Math.round(width / aspectRatio);
  
  // Generate unique random parameter for each image
  const randomParam = Math.floor(Math.random() * 10000);
  
  // Add more variety to titles
  const titleVariations = [
    'Beautiful Landscape',
    'Amazing Architecture', 
    'Stunning Nature',
    'Creative Design',
    'Inspiring Art',
    'Wonderful Moment',
    'Breathtaking View',
    'Artistic Creation',
    'Perfect Shot',
    'Incredible Scene',
    'Magical Place',
    'Dreamy View',
    'Epic Moment',
    'Fantastic Art',
    'Wonderful Design',
    'Stunning Photography',
    'Creative Vision',
    'Beautiful Composition',
    'Amazing Details',
    'Inspiring Work',
    'Gorgeous Image',
    'Spectacular View',
    'Artistic Shot',
    'Perfect Moment',
    'Incredible Art',
    'Beautiful Nature',
    'Stunning Design',
    'Creative Art',
    'Amazing Photography',
    'Wonderful Art'
  ];
  
  return {
    id: generateId(),
    type: isVideo ? 'video' : 'image',
    url: isVideo 
      ? videoUrls[Math.floor(Math.random() * videoUrls.length)]
      : `https://picsum.photos/${width}/${height}?random=${randomParam}`,
    title: titleVariations[Math.floor(Math.random() * titleVariations.length)],
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    aspectRatio,
    height,
    width,
    createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    tags: tags
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.floor(Math.random() * 4) + 1),
    generation_id: generateId(),
  };
}

export function generateMockData(count: number): MediaItem[] {
  return Array.from({ length: count }, generateMockItem);
}

export async function fetchMediaItems(
  offset: number = 0,
  limit: number = 20
): Promise<ApiResponse> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const items = generateMockData(limit);
  // Always return hasMore: true for infinite scroll
  const hasMore = true;
  const nextOffset = offset + limit;
  
  return {
    items,
    hasMore,
    nextOffset,
    total: -1, // -1 indicates infinite data
  };
}

export async function fetchMediaItemById(id: string): Promise<MediaItem | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Generate a single item for the specific ID
  const item = generateMockItem();
  item.id = id;
  return item;
}
