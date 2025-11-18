"use client";

import React, { useState } from 'react';
import Image from 'next/image';

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==';

interface ImageWithFallbackProps extends Omit<React.ComponentPropsWithoutRef<typeof Image>, 'src' | 'alt'> {
  src: string | StaticImageData | undefined;
  alt: string;
}

type StaticImageData = {
  src: string;
  height: number;
  width: number;
  blurDataURL?: string;
};

export function ImageWithFallback({ src, alt, className, style, width, height, fill, ...rest }: ImageWithFallbackProps) {
  const [didError, setDidError] = useState(false);

  const handleError = () => {
    setDidError(true);
  };

  if (didError || !src) {
    const errorWidth = width || 88;
    const errorHeight = height || 88;
    
    return (
      <div
        className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
        style={{ width: errorWidth, height: errorHeight, ...style }}
      >
        <div className="flex items-center justify-center w-full h-full">
          <Image 
            src={ERROR_IMG_SRC} 
            alt="Error loading image" 
            width={errorWidth}
            height={errorHeight}
            className={className}
            style={style}
            {...rest} 
          />
        </div>
      </div>
    );
  }

  // Handle static imports (have width/height properties)
  if (typeof src === 'object' && 'src' in src) {
    return (
      <Image 
        src={src.src} 
        alt={alt} 
        width={width || src.width}
        height={height || src.height}
        className={className} 
        style={style} 
        onError={handleError}
        {...rest}
      />
    );
  }

  // Handle URL strings
  if (fill) {
    return (
      <Image 
        src={src} 
        alt={alt} 
        fill
        className={className} 
        style={style} 
        onError={handleError}
        {...rest}
      />
    );
  }

  return (
    <Image 
      src={src} 
      alt={alt} 
      width={width || 500}
      height={height || 500}
      className={className} 
      style={style} 
      onError={handleError}
      {...rest}
    />
  );
}
