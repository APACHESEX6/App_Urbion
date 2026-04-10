import {
  ExclamationTriangleIcon,
  InformationCircleIcon,
  ExclamationCircleIcon,
  CheckCircleIcon,
  ClockIcon,
  MapPinIcon
} from "@heroicons/react/24/solid";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";

export type AlertType = "critical" | "warning" | "info" | "success";
export type AlertCategory = "water" | "electricity" | "road" | "event" | "emergency" | "traffic" | "construction";

interface AlertCardProps {
  id: string;
  type: AlertType;
  category: AlertCategory;
  title: string;
  description: string;
  location: string;
  time: string;
  image?: string;
  duration?: string;
  index?: number;
  reduceMotion?: boolean;
}

const alertConfig = {
  critical: {
    icon: ExclamationCircleIcon,
    accent: "border-l-red-500",
    iconBg: "bg-red-500/12 text-red-600 dark:text-red-400",
    badgeClass: "bg-red-500/15 text-red-700 dark:text-red-300 border-0",
  },
  warning: {
    icon: ExclamationTriangleIcon,
    accent: "border-l-amber-500",
    iconBg: "bg-amber-500/12 text-amber-700 dark:text-amber-300",
    badgeClass: "bg-amber-500/15 text-amber-800 dark:text-amber-200 border-0",
  },
  info: {
    icon: InformationCircleIcon,
    accent: "border-l-sky-500",
    iconBg: "bg-sky-500/12 text-sky-700 dark:text-sky-300",
    badgeClass: "bg-sky-500/15 text-sky-800 dark:text-sky-200 border-0",
  },
  success: {
    icon: CheckCircleIcon,
    accent: "border-l-emerald-500",
    iconBg: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
    badgeClass: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border-0",
  },
};

const categoryLabels: Record<AlertCategory, string> = {
  water: "Agua",
  electricity: "Electricidad",
  road: "Vialidad",
  event: "Evento",
  emergency: "Emergencia",
  traffic: "Tráfico",
  construction: "Obras",
};

export function AlertCard({
  type,
  category,
  title,
  description,
  location,
  time,
  image,
  duration,
  index = 0,
  reduceMotion = false,
}: AlertCardProps) {
  const config = alertConfig[type];
  const Icon = config.icon;
  const delay = reduceMotion ? 0 : Math.min(index * 0.04, 0.24);

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay,
        duration: reduceMotion ? 0 : 0.28,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={reduceMotion ? undefined : { transition: { duration: 0.2 } }}
    >
      <Card
        className={`
          overflow-hidden rounded-2xl border border-border/90 bg-card shadow-none
          border-l-[3px] ${config.accent}
          transition-[box-shadow,transform] duration-200 ease-out
          hover:shadow-sm dark:hover:shadow-none
        `}
      >
        {image && (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
            <motion.div
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              <ImageWithFallback
                src={image}
                alt={title}
                className="h-full w-full object-cover"
              />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-white backdrop-blur-md">
              <ClockIcon className="h-3 w-3 opacity-90" />
              <span className="text-[11px] font-semibold tabular-nums">{time}</span>
            </div>
          </div>
        )}

        <div className="p-4">
          <div className="flex gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${config.iconBg}`}
            >
              <Icon className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <Badge
                  variant="secondary"
                  className={`h-5 rounded-full px-2.5 text-[11px] font-semibold ${config.badgeClass}`}
                >
                  {categoryLabels[category]}
                </Badge>
                {!image && (
                  <span className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground tabular-nums">
                    <ClockIcon className="h-3.5 w-3.5" />
                    {time}
                  </span>
                )}
              </div>

              <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-foreground">
                {title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/70 pt-3">
            <div className="flex min-w-0 items-center gap-1.5 text-[12px] font-medium text-muted-foreground">
              <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-primary/90" />
              <span className="truncate">{location}</span>
            </div>

            {duration && (
              <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold text-secondary-foreground">
                {duration}
              </span>
            )}
          </div>
        </div>
      </Card>
    </motion.article>
  );
}
