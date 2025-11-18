"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Modal({ isOpen, close, onClosing, title, children }: Readonly<{ isOpen: boolean, close: () => void, onClosing?: () => void , title: string, children: React.ReactNode }>) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div onClick={() => { if (onClosing) onClosing(); close(); }} className="cursor-pointer max-h-[80vh]">
      <AnimatePresence >
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm cursor-pointer"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              className="fixed inset-0 flex items-center justify-center  "
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <div
                className="bg-white rounded-2xl shadow-lg p-6 relative cursor-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={close}
                  className="absolute top-4 right-7 shadow-xl text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  ✕
                </button>

                {title && (
                  <h2 className="text-xl font-semibold mb-4 overflow-hidden break-all">{title}</h2>
                )}

                {children}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
