import React from 'react';
import { HiX } from 'react-icons/hi';

export function ImageZoomModal({ imageUrl, onClose }) {
  if (!imageUrl) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
      {/* Background click to close */}
      <div className="absolute inset-0 cursor-zoom-out" onClick={onClose} />
      
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition focus:outline-none"
        aria-label="Close zoom preview"
      >
        <HiX className="w-6 h-6" />
      </button>

      {/* Image Container */}
      <div className="relative max-w-4xl max-h-[85vh] z-10 overflow-hidden rounded-xl shadow-2xl">
        <img
          src={imageUrl}
          alt="Zoomed attachment"
          className="w-full h-full object-contain max-h-[85vh] select-none"
        />
      </div>
    </div>
  );
}

export default ImageZoomModal;
