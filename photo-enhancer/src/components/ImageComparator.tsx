"use client";

import React, { useState, useRef, useCallback } from 'react';

interface ImageComparatorProps {
  beforeImage: string;
  afterImage: string;
}

export default function ImageComparator({ beforeImage, afterImage }: ImageComparatorProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  }, []);

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    handleMove(event.clientX);
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    handleMove(event.touches[0].clientX);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-4xl mx-auto select-none"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onMouseMove={handleMouseMove}
      onTouchEnd={handleMouseUp}
      onTouchCancel={handleMouseUp}
      onTouchMove={handleTouchMove}
    >
      <img src={beforeImage} alt="Before" className="w-full h-auto rounded-lg" />
      <div
        className="absolute top-0 left-0 h-full overflow-hidden rounded-lg"
        style={{ width: `${sliderPosition}%` }}
      >
        <img src={afterImage} alt="After" className="absolute top-0 left-0 h-auto" style={{ width: containerRef.current?.offsetWidth }} />
      </div>
      <div
        className="absolute top-0 h-full w-1.5 bg-white cursor-ew-resize"
        style={{ left: `calc(${sliderPosition}% - 3px)` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -left-3.5 bg-white border-2 border-gray-300 rounded-full h-8 w-8 flex items-center justify-center">
          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
        </div>
      </div>
    </div>
  );
}
