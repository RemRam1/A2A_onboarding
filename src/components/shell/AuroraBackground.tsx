import { motion } from "framer-motion";

/**
 * Animated aurora background — large gradient blobs that float around.
 * Sits behind everything in the OnboardingShell.
 */
export function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#eef1ff] via-[#fff5fb] to-[#fff8ee]" />
      <motion.div
        className="aurora-blob"
        style={{
          width: 520,
          height: 520,
          left: "-8%",
          top: "-12%",
          background:
            "radial-gradient(circle at 30% 30%, #7c5cff 0%, rgba(124,92,255,0) 70%)",
        }}
        animate={{ x: [0, 60, -20, 0], y: [0, 40, 80, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="aurora-blob"
        style={{
          width: 460,
          height: 460,
          right: "-6%",
          top: "10%",
          background:
            "radial-gradient(circle at 60% 40%, #ff7ab8 0%, rgba(255,122,184,0) 70%)",
        }}
        animate={{ x: [0, -40, 30, 0], y: [0, 50, -30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="aurora-blob"
        style={{
          width: 540,
          height: 540,
          left: "20%",
          bottom: "-18%",
          background:
            "radial-gradient(circle at 50% 50%, #ffb37a 0%, rgba(255,179,122,0) 70%)",
        }}
        animate={{ x: [0, 30, -50, 0], y: [0, -40, 20, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="aurora-blob"
        style={{
          width: 380,
          height: 380,
          right: "10%",
          bottom: "-10%",
          background:
            "radial-gradient(circle at 40% 60%, #62e2c0 0%, rgba(98,226,192,0) 70%)",
        }}
        animate={{ x: [0, -30, 40, 0], y: [0, -30, 30, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
