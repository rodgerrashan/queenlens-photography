'use client';
import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';

// Placeholder shown before the gallery mounts on the client
const LoadingPlaceholder = () => (
  <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
    {Array(8).fill(0).map((_, i) => (
      <div key={i} className="bg-gray-200 rounded-lg h-64 animate-pulse"></div>
    ))}
  </div>
);

interface GalleryImage {
  id: number;
  src: string;
  width: number;
  height: number;
  alt: string;
  blurDataURL: string;
}

interface MasonryGalleryProps {
  images: GalleryImage[];
  columnsCountBreakPoints: { [key: number]: number };
  gapSize: number;
  animateLoad: boolean;
}

// Same rule as react-responsive-masonry: the largest breakpoint <= window width wins
const getColumnsCount = (breakPoints: { [key: number]: number }, width: number) => {
  let count = 1;
  Object.keys(breakPoints)
    .map(Number)
    .sort((a, b) => a - b)
    .forEach((bp) => {
      if (width >= bp) count = breakPoints[bp];
    });
  return count;
};

/**
 * Masonry gallery with balanced columns.
 *
 * Photos are placed (in the given order) into whichever column is currently
 * shortest, using each photo's real width/height. Every column is then
 * stretched to the same height: the small leftover space is shared between
 * the photos in the shorter columns (cropped slightly with object-cover), so
 * each section ends flush with no empty gaps at the bottom.
 */
const MasonryGallery: React.FC<MasonryGalleryProps> = ({ images, columnsCountBreakPoints, gapSize, animateLoad }) => {
  const [loadedImages, setLoadedImages] = useState<Record<string | number, boolean>>({});
  const [columnsCount, setColumnsCount] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setColumnsCount(getColumnsCount(columnsCountBreakPoints, window.innerWidth));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [columnsCountBreakPoints]);

  const imagesReady = Array.isArray(images) && images.every(img =>
    img && typeof img === 'object' && img.src && img.width > 0 && img.height > 0
  );

  const columns = useMemo(() => {
    if (!columnsCount || !imagesReady) return [];
    // Relative height of a photo in a column (column width = 1), plus approx. gap
    const h = (img: GalleryImage) => img.height / img.width + 0.04;
    type Item = { image: GalleryImage; index: number };
    const cols: Item[][] = Array.from({ length: columnsCount }, () => []);
    const heights = Array(columnsCount).fill(0);

    // 1) Place in ranking order, each photo into the shortest column
    images.forEach((image, index) => {
      const shortest = heights.indexOf(Math.min(...heights));
      cols[shortest].push({ image, index });
      heights[shortest] += h(image);
    });

    // 2) Even out the column heights by swapping photos of nearby rank
    //    between columns (or moving one across), so the ranking order is kept
    const spread = () => Math.max(...heights) - Math.min(...heights);
    const maxRankDistance = columnsCount * 2;
    for (let iter = 0; iter < 100 && columnsCount > 1; iter++) {
      const current = spread();
      let best: { gain: number; apply: () => void } | null = null;
      for (let a = 0; a < columnsCount; a++) {
        for (let b = 0; b < columnsCount; b++) {
          if (a === b) continue;
          cols[a].forEach((x, i) => {
            // Move x from column a to column b
            if (cols[b].some(y => Math.abs(y.index - x.index) <= maxRankDistance)) {
              heights[a] -= h(x.image); heights[b] += h(x.image);
              const gain = current - spread();
              heights[a] += h(x.image); heights[b] -= h(x.image);
              if (gain > 0.001 && (!best || gain > best.gain)) {
                best = { gain, apply: () => {
                  cols[a].splice(i, 1); cols[b].push(x);
                  heights[a] -= h(x.image); heights[b] += h(x.image);
                } };
              }
            }
            // Swap x (column a) with y (column b)
            if (a < b) cols[b].forEach((y, j) => {
              if (Math.abs(y.index - x.index) > maxRankDistance) return;
              const d = h(y.image) - h(x.image);
              heights[a] += d; heights[b] -= d;
              const gain = current - spread();
              heights[a] -= d; heights[b] += d;
              if (gain > 0.001 && (!best || gain > best.gain)) {
                best = { gain, apply: () => {
                  cols[a][i] = y; cols[b][j] = x;
                  heights[a] += d; heights[b] -= d;
                } };
              }
            });
          });
        }
      }
      if (!best) break;
      (best as { apply: () => void }).apply();
    }

    // Best-ranked photos stay at the top of each column
    cols.forEach(col => col.sort((x, y) => x.index - y.index));
    return cols;
  }, [images, columnsCount, imagesReady]);

  const handleImageLoad = (imageId: number | string) => {
    setLoadedImages(prev => ({ ...prev, [imageId]: true }));
  };

  if (columnsCount === null) return <LoadingPlaceholder />;

  if (!imagesReady) {
    return (
      <div className="p-4 text-red-500 bg-red-100 rounded">
        Invalid image data. Each image must have src, width, and height properties.
      </div>
    );
  }

  const columnWidthPercent = 100 / columnsCount;

  return (
    <div className="p-4">
      {images.length > 0 && (
        <div className="flex items-stretch" style={{ gap: `${gapSize}px` }}>
          {columns.map((column, c) => (
            <div key={c} className="flex flex-1 min-w-0 flex-col" style={{ gap: `${gapSize}px` }}>
              {column.map(({ image, index }) => {
                const imageId = image.id || `image-${index}`;
                const isLoaded = loadedImages[imageId] || !animateLoad;
                return (
                  <div
                    key={imageId}
                    className="relative overflow-hidden rounded-lg transition-all duration-700"
                    style={{
                      aspectRatio: `${image.width} / ${image.height}`,
                      flexGrow: image.height / image.width,
                      flexShrink: 0,
                      opacity: isLoaded ? 1 : 0,
                      transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                    }}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt || ''}
                      fill
                      className="object-cover"
                      placeholder={image.blurDataURL?.startsWith('data:') ? 'blur' : 'empty'}
                      blurDataURL={image.blurDataURL}
                      onLoad={() => handleImageLoad(imageId)}
                      priority={index < 3}
                      sizes={`${Math.round(columnWidthPercent)}vw`}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MasonryGallery;
