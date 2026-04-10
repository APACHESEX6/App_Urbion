import { motion, useReducedMotion } from "motion/react";
import { InboxIcon } from "@heroicons/react/24/outline";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = "No hay alertas",
  description = "No hay alertas activas para esta categoría en este momento",
}: EmptyStateProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col items-center justify-center px-6 py-20"
    >
      <motion.div
        initial={reduceMotion ? false : { scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: reduceMotion ? 0 : 0.06,
          duration: reduceMotion ? 0 : 0.35,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-muted-foreground ring-1 ring-border"
      >
        <InboxIcon className="h-10 w-10" strokeWidth={1.25} />
      </motion.div>

      <motion.h3
        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: reduceMotion ? 0 : 0.1,
          duration: 0.25,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="mb-2 text-center text-lg font-semibold tracking-tight text-foreground"
      >
        {title}
      </motion.h3>

      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: reduceMotion ? 0 : 0.14,
          duration: 0.25,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="max-w-[280px] text-center text-[13px] leading-relaxed text-muted-foreground"
      >
        {description}
      </motion.p>
    </motion.div>
  );
}
