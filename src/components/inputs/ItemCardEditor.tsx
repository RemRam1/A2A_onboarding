import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { OfferingItem } from "@/store/onboardingStore";

interface ItemCardEditorProps {
  items: OfferingItem[];
  onChange: (items: OfferingItem[]) => void;
  max?: number;
  titlePlaceholder: string;
  descPlaceholder: string;
  toneClass?: string; // gradient class for the card
}

/**
 * Add up to N "item" cards (offering or need). Each card uses a small
 * spring-in animation; remove animates a card out.
 */
export function ItemCardEditor({
  items,
  onChange,
  max = 3,
  titlePlaceholder,
  descPlaceholder,
  toneClass = "from-brand-violet/15 to-brand-pink/10",
}: ItemCardEditorProps) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [adding, setAdding] = useState(false);

  const add = () => {
    const t = title.trim();
    if (!t || items.length >= max) return;
    onChange([...items, { title: t, description: desc.trim() || undefined }]);
    setTitle("");
    setDesc("");
    setAdding(false);
  };

  const remove = (i: number) => {
    onChange(items.filter((_, idx) => idx !== i));
  };

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {items.map((item, i) => (
          <motion.div
            key={`${item.title}-${i}`}
            layout
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className={`relative rounded-2xl bg-gradient-to-br ${toneClass} p-4 pr-10 border border-white/80`}
          >
            <button
              onClick={() => remove(i)}
              className="absolute right-2 top-2 w-7 h-7 rounded-full hover:bg-white/60 flex items-center justify-center text-ink-500 hover:text-ink-900"
              aria-label="Remove"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-500">
              <span className="w-5 h-5 rounded-full bg-white/80 flex items-center justify-center text-ink-700">
                {i + 1}
              </span>
              Item
            </div>
            <div className="mt-1 font-bold text-ink-900">{item.title}</div>
            {item.description && (
              <div className="mt-1 text-sm text-ink-600 leading-snug">
                {item.description}
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {items.length < max && (
        <AnimatePresence mode="wait">
          {!adding ? (
            <motion.button
              key="add-btn"
              type="button"
              onClick={() => setAdding(true)}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-2xl border-2 border-dashed border-ink-200 hover:border-brand-violet/60 bg-white/30 hover:bg-white/60 py-4 text-sm font-semibold text-ink-500 hover:text-brand-violet flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add specific item ({items.length}/{max})
            </motion.button>
          ) : (
            <motion.div
              key="add-form"
              initial={{ opacity: 0, y: 8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -4, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="space-y-2 rounded-2xl border border-white/70 bg-white/60 p-3">
                <Input
                  placeholder={titlePlaceholder}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  autoFocus
                  className="h-11"
                />
                <Textarea
                  placeholder={descPlaceholder}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  rows={2}
                />
                <div className="flex gap-2 pt-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setAdding(false);
                      setTitle("");
                      setDesc("");
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    onClick={add}
                    disabled={!title.trim()}
                    className="flex-1"
                  >
                    Add to list
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
