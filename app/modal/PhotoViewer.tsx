"use client";
import Image from "next/image";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type Photo = {
  src: string;
  caption: string;
  width: number;
  height: number;
};
const OpenPhoto = createContext<((index: number) => void) | null>(null);

export function PhotoButton({
  index,
  children,
  className,
  label,
}: {
  index: number;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const show = useContext(OpenPhoto);
  return (
    <button
      className={className}
      data-photo={index}
      aria-label={label}
      aria-haspopup="dialog"
      onClick={() => show?.(index)}
    >
      {children}
    </button>
  );
}

export function PhotoViewer({
  photos,
  children,
}: {
  photos: Photo[];
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const current = index ?? 0;
  const photo = photos[current];

  function show(i: number) {
    setIndex((i + photos.length) % photos.length);
    setZoomed(false);
    viewport.current?.scrollTo(0, 0);
    if (!dialog.current?.open) dialog.current?.showModal();
  }

  return (
    <OpenPhoto.Provider value={show}>
      {children}
      <dialog
        ref={dialog}
        className="viewer"
        aria-labelledby="picture-title"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            show(current + (e.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        <div className="viewer-nav">
          <button aria-label="이전 화면" onClick={() => show(current - 1)}>
            ←
          </button>
          <span>
            {String(current + 1).padStart(2, "0")} / {photos.length}
          </span>
          <button aria-label="다음 화면" onClick={() => show(current + 1)}>
            →
          </button>
          <button
            id="exit"
            aria-label="닫기"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        <button
          ref={viewport}
          className={zoomed ? "viewport zoomed" : "viewport"}
          aria-label={zoomed ? "화면 축소" : "화면 확대"}
          aria-pressed={zoomed}
          onClick={() => setZoomed(!zoomed)}
          onTouchStart={(e) => {
            touchStart.current =
              e.touches.length === 1 ? e.touches[0].clientX : null;
          }}
          onTouchEnd={(e) => {
            if (zoomed || touchStart.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(dx) > 65) show(current + (dx < 0 ? 1 : -1));
          }}
        >
          {index !== null && (
            <Image
              key={photo.src}
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.caption}
              unoptimized
              loading="eager"
            />
          )}
        </button>
        <p id="picture-title" aria-live="polite">
          {photo.caption}
        </p>
      </dialog>
    </OpenPhoto.Provider>
  );
}
