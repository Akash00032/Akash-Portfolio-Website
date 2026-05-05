import { AnimatePresence, motion } from "framer-motion";

export default function Preloader({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="preloader" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
          <motion.div className="pre-name" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            Akash Kumar
          </motion.div>
          <div className="pre-bar-wrap">
            <motion.div className="pre-bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }} />
          </div>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            style={{ fontFamily: "var(--fm)", fontSize: 10, letterSpacing: ".18em", textTransform: "uppercase", color: "var(--text-3)" }}>
            Loading portfolio...
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
