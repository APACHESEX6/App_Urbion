import { useState, useEffect } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Header } from "./components/Header";
import { FilterTabs, FilterType } from "./components/FilterTabs";
import { AlertCard } from "./components/AlertCard";
import { EmptyState } from "./components/EmptyState";
import { FloatingAlert } from "./components/FloatingAlert";
import { mockAlerts } from "./data/alerts";
import {
  HomeIcon,
  MapIcon,
  PlusCircleIcon,
  UserCircleIcon
} from "@heroicons/react/24/outline";
import {
  HomeIcon as HomeIconSolid,
  MapIcon as MapIconSolid,
  PlusCircleIcon as PlusCircleIconSolid,
  UserCircleIcon as UserCircleIconSolid
} from "@heroicons/react/24/solid";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

function AppContent() {
  const reduceMotion = useReducedMotion();
  const springNav = reduceMotion
    ? { duration: 0.2 }
    : { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.85 };
  const springTab = reduceMotion
    ? { duration: 0.2 }
    : { type: "spring" as const, stiffness: 500, damping: 38 };

  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [activeTab, setActiveTab] = useState<"home" | "map" | "report" | "profile">("home");
  const [showFloatingAlert, setShowFloatingAlert] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFloatingAlert(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const filteredAlerts = activeFilter === "all"
    ? mockAlerts
    : mockAlerts.filter(alert => alert.category === activeFilter);

  const navItems = [
    { id: "home" as const, label: "Inicio", icon: HomeIcon, iconSolid: HomeIconSolid },
    { id: "map" as const, label: "Mapa", icon: MapIcon, iconSolid: MapIconSolid },
    { id: "report" as const, label: "Reportar", icon: PlusCircleIcon, iconSolid: PlusCircleIconSolid },
    { id: "profile" as const, label: "Perfil", icon: UserCircleIcon, iconSolid: UserCircleIconSolid },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <FloatingAlert
        show={showFloatingAlert}
        onClose={() => setShowFloatingAlert(false)}
        title="Nueva alerta en tu zona"
        description="Corte de agua programado en Barrio Centro desde las 14:00"
      />

      <div className="max-w-md mx-auto min-h-screen bg-background border-x border-border/60 shadow-none sm:shadow-[0_0_0_1px_rgba(0,0,0,0.06)] dark:sm:shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
        <Header notificationCount={3} />
        <FilterTabs activeFilter={activeFilter} onFilterChange={setActiveFilter} />

        <div className="pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] pt-1">
          <AnimatePresence mode="wait">
            {filteredAlerts.length === 0 ? (
              <motion.div
                key="empty"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <EmptyState />
              </motion.div>
            ) : (
              <motion.div
                key="alerts"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                className="divide-y divide-border/80"
              >
                {filteredAlerts.map((alert, index) => (
                  <div key={alert.id} className="px-4 py-3 first:pt-2">
                    <AlertCard {...alert} index={index} reduceMotion={!!reduceMotion} />
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.nav
          initial={reduceMotion ? false : { y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: reduceMotion ? 0 : 0.12, duration: reduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 bg-background/85 dark:bg-background/90 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75 dark:supports-[backdrop-filter]:bg-background/80 border-t border-border pb-[env(safe-area-inset-bottom,0.75rem)] pt-2 px-2"
          aria-label="Navegación principal"
        >
          <div className="flex items-end justify-around max-w-md mx-auto">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              const IconComponent = isActive ? item.iconSolid : item.icon;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                  transition={{ duration: 0.15 }}
                  className="relative flex flex-1 flex-col items-center gap-0.5 py-1.5 min-w-0 touch-manipulation"
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActive"
                      className="absolute -top-0.5 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-primary"
                      transition={springNav}
                    />
                  )}
                  <motion.span
                    animate={
                      reduceMotion
                        ? {}
                        : { scale: isActive ? 1.04 : 1 }
                    }
                    transition={springTab}
                    className="flex h-9 w-9 items-center justify-center"
                  >
                    <IconComponent
                      className={`h-[26px] w-[26px] transition-colors duration-200 ${
                        isActive
                          ? "text-primary"
                          : "text-muted-foreground"
                      }`}
                      strokeWidth={isActive ? 2.25 : 1.75}
                    />
                  </motion.span>
                  <span
                    className={`text-[10px] font-semibold tracking-tight truncate max-w-full px-0.5 ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.nav>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
