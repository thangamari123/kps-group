'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const POPUP_DISMISSED_KEY = 'kps-container-calc-popup-dismissed-v1';
const POPUP_DELAY_MS = 5000;
const CALCULATOR_PATH = '/container-load-calculator';

function isPopupDismissed() {
  try {
    return window.sessionStorage.getItem(POPUP_DISMISSED_KEY) === 'true';
  } catch {
    return false;
  }
}

function persistPopupDismissed() {
  try {
    window.sessionStorage.setItem(POPUP_DISMISSED_KEY, 'true');
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export default function ContainerCalculatorPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const isExcludedRoute =
    pathname === CALCULATOR_PATH ||
    pathname?.startsWith(`${CALCULATOR_PATH}/`) ||
    pathname?.startsWith('/admin');

  const shouldShowModal = isOpen && !isExcludedRoute;

  const dismissPopup = useCallback(() => {
    persistPopupDismissed();
    setIsOpen(false);
  }, []);

  // Automatically show once per session after a 5s delay on eligible pages
  useEffect(() => {
    if (isExcludedRoute || isOpen || isPopupDismissed()) {
      return;
    }

    const timerId = window.setTimeout(() => {
      // Do not interrupt if dismissed or while another modal dialog (Quote/Webinar/Reel) is open
      const anotherModalOpen = Boolean(
        document.querySelector('[role="dialog"][aria-modal="true"]') ||
          document.body.style.overflow === 'hidden'
      );
      if (!isPopupDismissed() && !anotherModalOpen) {
        setIsOpen(true);
      }
    }, POPUP_DELAY_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [pathname, isExcludedRoute, isOpen]);

  // Lock background scroll, manage focus, and handle Escape / Tab trapping while open
  useEffect(() => {
    if (!shouldShowModal) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        dismissPopup();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusableElements = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusableElements.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;

      if (
        previousFocusRef.current &&
        document.contains(previousFocusRef.current) &&
        typeof previousFocusRef.current.focus === 'function'
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [shouldShowModal, dismissPopup]);

  if (isExcludedRoute) {
    return null;
  }

  return (
    <AnimatePresence>
      {shouldShowModal && (
        <motion.div
          key="container-calculator-backdrop"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          onClick={dismissPopup}
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-slate-950/65 backdrop-blur-[2px]"
          aria-hidden="false"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="3D Container Load & Carton Packing Calculator"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 14 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.28,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-[92vw] sm:w-full max-w-[540px] max-h-[90vh] overflow-hidden rounded-2xl sm:rounded-3xl bg-white shadow-[0_25px_70px_rgba(11,46,89,0.32)]"
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={dismissPopup}
              aria-label="Close container load calculator popup"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 hover:bg-[#0b2e59] text-slate-700 hover:text-white shadow-md border border-slate-200/80 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] focus-visible:ring-offset-2 cursor-pointer"
            >
              <X className="w-4.5 h-4.5" aria-hidden="true" />
            </button>

            {/* Full Clickable Promotional Image */}
            <Link
              href={CALCULATOR_PATH}
              onClick={dismissPopup}
              aria-label="Try the 3D Container Load & Carton Packing Calculator"
              className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f97316]"
            >
              <img
                src="/images/KPS 3D Container Load Calculator.webp"
                alt="KPS 3D Container Load & Carton Packing Calculator — Try the Calculator Now"
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
                className="block w-full h-auto max-h-[90vh] object-contain"
              />
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
