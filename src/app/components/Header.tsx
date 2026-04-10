import { BellIcon, Bars3Icon, MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { MapPinIcon } from "@heroicons/react/24/solid";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useTheme } from "../contexts/ThemeContext";
import { motion, useReducedMotion } from "motion/react";
import logoUrbion from "@/assets/f670a7299b4081f7dd8511f462d8968596efd550.png";

interface HeaderProps {
  onMenuClick?: () => void;
  notificationCount?: number;
}

export function Header({ onMenuClick, notificationCount = 3 }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
    >
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="h-9 w-9 shrink-0 rounded-full p-0 text-foreground hover:bg-secondary"
            onClick={onMenuClick}
            aria-label="Menú"
          >
            <Bars3Icon className="h-[22px] w-[22px]" strokeWidth={1.75} />
          </Button>

          <motion.div
            className="flex min-w-0 items-center gap-2.5"
            initial={reduceMotion ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.05, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={logoUrbion}
              alt="Urbion"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <div className="min-w-0 flex flex-col leading-tight">
              <span className="truncate text-[17px] font-bold tracking-tight text-foreground">
                Urbion
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                Comunicando
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="flex shrink-0 items-center gap-0.5"
          initial={reduceMotion ? false : { opacity: 0, x: 6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: reduceMotion ? 0 : 0.08, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <Button
            variant="ghost"
            size="sm"
            className="h-9 gap-1.5 rounded-full px-2.5 text-foreground hover:bg-secondary sm:px-3"
          >
            <MapPinIcon className="h-4 w-4 text-primary" />
            <span className="hidden text-xs font-semibold sm:inline">Mi zona</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="h-9 w-9 rounded-full p-0 hover:bg-secondary"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Activar modo oscuro" : "Activar modo claro"}
          >
            <motion.span
              initial={false}
              animate={{ rotate: theme === "dark" ? 180 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.4, 0, 0.2, 1] }}
              className="flex"
            >
              {theme === "light" ? (
                <MoonIcon className="h-[22px] w-[22px]" strokeWidth={1.75} />
              ) : (
                <SunIcon className="h-[22px] w-[22px]" strokeWidth={1.75} />
              )}
            </motion.span>
          </Button>

          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              className="relative h-9 w-9 rounded-full p-0 hover:bg-secondary"
              aria-label={`Notificaciones${notificationCount > 0 ? `, ${notificationCount} sin leer` : ""}`}
            >
              <BellIcon className="h-[22px] w-[22px]" strokeWidth={1.75} />
              {notificationCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full p-0 text-[10px] font-bold"
                >
                  {notificationCount > 9 ? "9+" : notificationCount}
                </Badge>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}
