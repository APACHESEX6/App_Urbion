import {
  BoltIcon,
  WrenchScrewdriverIcon,
  CalendarDaysIcon,
  ExclamationTriangleIcon,
  TruckIcon,
} from "@heroicons/react/24/outline";
import { Droplet, Sparkles } from "lucide-react";
import { Badge } from "./ui/badge";
import { motion, useReducedMotion } from "motion/react";

export type FilterType =
  | "all"
  | "water"
  | "electricity"
  | "road"
  | "event"
  | "emergency"
  | "traffic"
  | "construction";

interface FilterTabsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filters = [
  { id: "all" as FilterType, label: "Todo", icon: Sparkles, count: 24 },
  { id: "emergency" as FilterType, label: "Emergencia", icon: ExclamationTriangleIcon, count: 2 },
  { id: "water" as FilterType, label: "Agua", icon: Droplet, count: 3 },
  { id: "electricity" as FilterType, label: "Luz", icon: BoltIcon, count: 1 },
  { id: "traffic" as FilterType, label: "Tráfico", icon: TruckIcon, count: 5 },
  { id: "construction" as FilterType, label: "Obras", icon: WrenchScrewdriverIcon, count: 4 },
  { id: "event" as FilterType, label: "Eventos", icon: CalendarDaysIcon, count: 8 },
];

export function FilterTabs({ activeFilter, onFilterChange }: FilterTabsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-[57px] z-40 border-b border-border bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
    >
      <div
        className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label="Filtrar alertas"
      >
        {filters.map((filter, index) => {
          const Icon = filter.icon;
          const isActive = activeFilter === filter.id;

          return (
            <motion.button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(filter.id)}
              initial={reduceMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduceMotion ? 0 : index * 0.03,
                duration: 0.22,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
              className="relative flex shrink-0 items-center gap-2 rounded-full py-2 pl-3 pr-2.5 text-[13px] font-semibold transition-colors duration-200"
            >
              {isActive && (
                <motion.span
                  layoutId="filterActive"
                  className="absolute inset-0 rounded-full bg-foreground"
                  transition={
                    reduceMotion
                      ? { duration: 0.2 }
                      : { type: "spring", stiffness: 480, damping: 38 }
                  }
                />
              )}
              <Icon
                className={`relative z-10 h-4 w-4 shrink-0 ${
                  isActive ? "text-background" : "text-muted-foreground"
                }`}
                strokeWidth={2}
              />
              <span
                className={`relative z-10 whitespace-nowrap ${
                  isActive ? "text-background" : "text-foreground"
                }`}
              >
                {filter.label}
              </span>
              {filter.count > 0 && (
                <Badge
                  variant="secondary"
                  className={`relative z-10 h-5 min-w-5 px-1.5 text-[10px] font-bold ${
                    isActive
                      ? "border-0 bg-background/20 text-background"
                      : "border-0 bg-secondary text-secondary-foreground"
                  }`}
                >
                  {filter.count}
                </Badge>
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
