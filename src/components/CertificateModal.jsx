import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const CertificateModal = ({ certificate, onClose }) => {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto card-surface rounded-2xl border border-line-strong shadow-2xl"
            data-no-lift="true"
            data-modal="true"
          >
            <div className="flex items-start justify-between gap-4 p-4 sm:p-5 border-b border-line">
              <div className="min-w-0">
                <h3
                  id="certificate-modal-title"
                  className="text-base sm:text-lg font-display font-bold text-ink truncate"
                >
                  {certificate.title}
                </h3>
                {certificate.subtitle && (
                  <p className="text-xs font-mono text-muted mt-0.5">{certificate.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate"
                className="flex-shrink-0 w-9 h-9 rounded-full bg-surface-2 border border-line text-ink hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-3 sm:p-5 bg-surface-2/60 flex items-center justify-center">
              <img
                src={certificate.image}
                alt={certificate.title}
                className="w-full h-auto max-h-[75vh] object-contain rounded-lg border border-line bg-white shadow-md"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CertificateModal;
