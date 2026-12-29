import { useState, type MouseEvent } from 'react';
import { ZoomIn } from 'lucide-react';

interface BookCover3DProps {
  src: string;
  alt: string;
  onInspect?: () => void;
  className?: string;
  float?: boolean;
}

export function BookCover3D({
  src,
  alt,
  onInspect,
  className = '',
  float = true,
}: BookCover3DProps) {
  const [rotation, setRotation] = useState({ x: 2, y: -14 });
  const [glare, setGlare] = useState({ x: 25, y: 20, opacity: 0.12 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = -20 + px * 30;
    const rotateX = 10 - py * 20;
    setRotation({ x: rotateX, y: rotateY });
    setGlare({ x: px * 100, y: py * 100, opacity: 0.22 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 2, y: -14 });
    setGlare({ x: 25, y: 20, opacity: 0.1 });
  };

  return (
    <div
      className={`book-stage relative select-none ${float ? 'animate-book-float' : ''} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ground Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-7 left-1/2 h-10 w-[84%] -translate-x-1/2 rounded-full bg-black/70 blur-2xl"
      />

      <button
        type="button"
        onClick={onInspect}
        aria-label={`Inspect ${alt}`}
        className="group relative block w-full text-left focus-visible:outline-offset-4"
      >
        <div
          className="book-3d relative aspect-[2/3] w-full rounded-r-[4px] shadow-[0_24px_60px_-14px_rgba(44,7,14,0.45)]"
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          }}
        >
          {/* Hardcover Spine */}
          <div aria-hidden="true" className="book-spine rounded-l-[2px]" />

          {/* Stacked Paper Edges */}
          <div aria-hidden="true" className="book-pages" />

          {/* Front Cover — Exact Original Artwork */}
          <div className="relative h-full w-full overflow-hidden rounded-r-[4px] bg-[#0B1426]">
            {!imgError ? (
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#4A0D18] to-[#2C070E] p-6 text-center text-white">
                <span className="font-serif text-2xl font-medium">Humsafar-e-La Taqdeer</span>
                <span className="mt-2 text-xs tracking-widest text-white/75">Rida Fatima</span>
              </div>
            )}

            {/* Spine Hinge Crease */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/35 via-white/10 to-transparent"
            />

            {/* Dynamic Soft Specular Glare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: glare.opacity,
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.55), transparent 58%)`,
              }}
            />

            {/* Subtle Inspect Affordance on Hover */}
            {onInspect && (
              <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm bg-[var(--bg-deep)]/90 px-2.5 py-1.5 text-[11px] font-medium tracking-wide text-[var(--text-primary)] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                View cover
              </span>
            )}
          </div>
        </div>
      </button>
    </div>
  );
}
