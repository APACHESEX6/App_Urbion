import { motion } from "motion/react";

export function LoadingSkeleton() {
  return (
    <div className="space-y-5 px-6 py-2">
      {[1, 2, 3].map((item) => (
        <motion.div
          key={item}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: item * 0.1, duration: 0.4 }}
          className="overflow-hidden border-2 border-gray-200/60 dark:border-gray-800/60 bg-white dark:bg-gray-900 rounded-3xl shadow-lg"
        >
          {/* Image Skeleton */}
          <div className="w-full h-48 bg-gradient-to-r from-gray-200/60 via-gray-300/60 to-gray-200/60 dark:from-gray-800/60 dark:via-gray-700/60 dark:to-gray-800/60 relative overflow-hidden">
            <motion.div
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent"
            />
          </div>

          {/* Content Skeleton */}
          <div className="p-6">
            <div className="flex items-start gap-4 mb-4">
              {/* Icon Skeleton */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-gray-200/60 via-gray-300/60 to-gray-200/60 dark:from-gray-800/60 dark:via-gray-700/60 dark:to-gray-800/60 relative overflow-hidden">
                <motion.div
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 0.2,
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent"
                />
              </div>

              <div className="flex-1 space-y-3">
                {/* Badge + Time Skeleton */}
                <div className="flex items-center gap-2">
                  <div className="h-6 w-20 rounded-full bg-gradient-to-r from-gray-200/60 via-gray-300/60 to-gray-200/60 dark:from-gray-800/60 dark:via-gray-700/60 dark:to-gray-800/60 relative overflow-hidden">
                    <motion.div
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear",
                        delay: 0.3,
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent"
                    />
                  </div>
                  <div className="h-4 w-16 rounded-full bg-gradient-to-r from-gray-200/60 via-gray-300/60 to-gray-200/60 dark:from-gray-800/60 dark:via-gray-700/60 dark:to-gray-800/60 relative overflow-hidden">
                    <motion.div
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear",
                        delay: 0.4,
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent"
                    />
                  </div>
                </div>

                {/* Title Skeleton */}
                <div className="h-5 w-full rounded-lg bg-gradient-to-r from-gray-200/60 via-gray-300/60 to-gray-200/60 dark:from-gray-800/60 dark:via-gray-700/60 dark:to-gray-800/60 relative overflow-hidden">
                  <motion.div
                    animate={{
                      x: ["-100%", "100%"],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 0.5,
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent"
                  />
                </div>

                {/* Description Skeleton */}
                <div className="space-y-2">
                  <div className="h-4 w-full rounded-lg bg-gradient-to-r from-gray-200/60 via-gray-300/60 to-gray-200/60 dark:from-gray-800/60 dark:via-gray-700/60 dark:to-gray-800/60 relative overflow-hidden">
                    <motion.div
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear",
                        delay: 0.6,
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent"
                    />
                  </div>
                  <div className="h-4 w-3/4 rounded-lg bg-gradient-to-r from-gray-200/60 via-gray-300/60 to-gray-200/60 dark:from-gray-800/60 dark:via-gray-700/60 dark:to-gray-800/60 relative overflow-hidden">
                    <motion.div
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear",
                        delay: 0.7,
                      }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Skeleton */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200/60 dark:border-gray-700/60">
              <div className="h-4 w-24 rounded-full bg-gradient-to-r from-gray-200/60 via-gray-300/60 to-gray-200/60 dark:from-gray-800/60 dark:via-gray-700/60 dark:to-gray-800/60 relative overflow-hidden">
                <motion.div
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 0.8,
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent"
                />
              </div>
              <div className="h-6 w-20 rounded-full bg-gradient-to-r from-gray-200/60 via-gray-300/60 to-gray-200/60 dark:from-gray-800/60 dark:via-gray-700/60 dark:to-gray-800/60 relative overflow-hidden">
                <motion.div
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 0.9,
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent"
                />
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
