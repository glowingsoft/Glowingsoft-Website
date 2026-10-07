import { ReactNode, useEffect, useRef, useState } from 'react';

interface OptimizedBackgroundImageProps {
  imageUrl: string;
  children: ReactNode;
  className?: string;
  overlayClassName?: string;
  priority?: boolean;
}

const OptimizedBackgroundImage: React.FC<OptimizedBackgroundImageProps> = ({
  imageUrl,
  children,
  className = '',
  overlayClassName = 'absolute inset-0 bg-black/40',
  priority = true,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const fullImageUrl = `https://cwtausif.com/gs_images/${imageUrl}`;

  // iOS Safari race condition: if the image is already in cache it loads
  // synchronously before React attaches onLoad, so the event is never fired.
  // Checking img.complete on mount catches this case.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageLoaded(true);
    }
  }, []);

  return (
    <section className={`relative flex min-h-svh items-center justify-start overflow-hidden ${className}`}>
      {/* Fallback gradient — visible until image loads */}
      <div
        className={`absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black transition-opacity duration-500 ${
          imageLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Background image */}
      <img
        ref={imgRef}
        src={fullImageUrl}
        alt=""
        aria-hidden="true"
        fetchPriority={priority ? 'high' : 'auto'}
        loading="eager"
        decoding="async"
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageLoaded(false)}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out ${
          imageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Overlay */}
      <div className={overlayClassName} />

      {/* Content */}
      <div className="relative z-10 w-full">{children}</div>
    </section>
  );
};

export default OptimizedBackgroundImage;
