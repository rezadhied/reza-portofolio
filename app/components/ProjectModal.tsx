"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  images: string[];
  tech: string[];
};

export default function ProjectModal({
  open,
  onClose,
  title,
  description,
  images,
  tech,
}: Props) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Lock scroll when modal open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  //  ESC to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedImage) setSelectedImage(null);
        else onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose, selectedImage]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0"

            exit={{ opacity: 1, transition: { duration: 0.3 } }}
          >
            {/* Overlay - Independent opacity animation */}
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal - Layout animation */}
            <motion.div
              layoutId={`project-${title}`}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl bg-slate-900 shadow-2xl max-h-[90vh] flex flex-col"
            >
              {/* Header image */}
              <div
                className="relative h-64 shrink-0 cursor-zoom-in group"
                onClick={() => setSelectedImage(images[0])}
              >
                <Image
                  src={images[0]}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4 overflow-y-auto custom-scrollbar">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-semibold">{title}</h2>

                  <button
                    onClick={onClose}
                    className="text-slate-400 hover:text-white transition"
                  >
                    ✕
                  </button>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs bg-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Gallery */}
                {images.length > 1 && (
                  <div className="grid grid-cols-3 gap-3 pt-4">
                    {images.slice(1).map((img, i) => (
                      <div
                        key={i}
                        className="relative h-24 rounded-lg overflow-hidden cursor-zoom-in group"
                        onClick={() => setSelectedImage(img)}
                      >
                        <Image
                          src={img}
                          alt=""
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Lightbox */}
          <AnimatePresence>
            {selectedImage && (
              <motion.div
                className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedImage(null)}
              >
                <button
                  className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full transition"
                  onClick={() => setSelectedImage(null)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>

                <motion.div
                  className="relative w-full h-full max-w-5xl max-h-screen p-4 flex items-center justify-center"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={selectedImage}
                    alt="Full view"
                    fill
                    className="object-contain"
                    quality={100}
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}
