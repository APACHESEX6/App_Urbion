import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";
import { useCallback, useEffect, useState } from "react";

interface FloatingAlertProps {
  show?: boolean;
  onClose?: () => void;
  title?: string;
  description?: string;
  autoClose?: number;
}

export function FloatingAlert({
  show = false,
  onClose,
  title = "Nueva alerta en tu zona",
  description = "Corte de agua programado en Barrio Centro",
  autoClose = 5000,
}: FloatingAlertProps) {
  const [isVisible, setIsVisible] = useState(show);
  const reduceMotion = useReducedMotion();

  const handleClose = useCallback(() => {
    setIsVisible(false);
    onClose?.();
  }, [onClose]);

  useEffect(() => {
    setIsVisible(show);

    if (show && autoClose) {
      const timer = setTimeout(handleClose, autoClose);
      return () => clearTimeout(timer);
    }
  }, [show, autoClose, handleClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={reduceMotion ? false : { y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduceMotion ? undefined : { y: -12, opacity: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-none fixed left-0 right-0 top-0 z-[60] flex justify-center px-4 pt-[max(1rem,env(safe-area-inset-top))] max-w-md mx-auto w-full"
        >
          <motion.div
            layout
            className="pointer-events-auto w-full max-w-[calc(100%-0.5rem)] rounded-2xl border border-border bg-popover/95 text-popover-foreground shadow-lg backdrop-blur-xl supports-[backdrop-filter]:bg-popover/90"
            role="alert"
          >
            <div className="relative flex items-start gap-3 p-3.5 pr-2">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
                <ExclamationTriangleIcon className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <h4 className="text-[13px] font-semibold leading-snug text-foreground">
                  {title}
                </h4>
                <p className="mt-0.5 text-[12px] leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                aria-label="Cerrar aviso"
              >
                <XMarkIcon className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {autoClose ? (
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : autoClose / 1000,
                  ease: "linear",
                }}
                className="h-0.5 origin-left bg-primary/80"
              />
            ) : null}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
