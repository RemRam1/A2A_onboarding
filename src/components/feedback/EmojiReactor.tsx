import { AnimatePresence, motion } from "framer-motion";

interface EmojiReactorProps {
  emojis: string[];
  show: boolean;
}

/**
 * Tiny floating emojis that drift up briefly when `show` flips to true.
 */
export function EmojiReactor({ emojis, show }: EmojiReactorProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-visible">
      <AnimatePresence>
        {show &&
          emojis.map((e, i) => (
            <motion.span
              key={`${e}-${i}-${Math.random()}`}
              initial={{ y: 0, opacity: 0, x: 0, scale: 0.6 }}
              animate={{
                y: -80 - i * 10,
                x: (i - emojis.length / 2) * 18,
                opacity: [0, 1, 1, 0],
                scale: [0.6, 1.2, 1, 0.9],
                rotate: [(i % 2 === 0 ? -1 : 1) * 12, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, delay: i * 0.06 }}
              className="absolute right-3 top-3 text-xl"
            >
              {e}
            </motion.span>
          ))}
      </AnimatePresence>
    </div>
  );
}
