"use client";

import { motion } from "framer-motion";

type Props = {
  text: string;
  by?: "char" | "word";
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  caret?: boolean;
  once?: boolean;
};

export default function Typewriter({
  text,
  by = "word",
  as: Tag = "span",
  className = "",
  caret = false,
  once = true,
}: Props) {
  const words = text.split(" ");
  const unitDuration = by === "char" ? 0.03 : 0.09;

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: unitDuration } },
  };
  const unit = {
    hidden: { opacity: 0, y: "0.35em" },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.2, 0.7, 0.2, 1] } },
  };

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        aria-hidden="true"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: 0.6 }}
        style={{ display: "inline" }}
      >
        {words.map((word, wi) => (
          <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap" }}>
            {by === "char"
              ? Array.from(word).map((ch, ci) => (
                  <motion.span key={ci} variants={unit} style={{ display: "inline-block" }}>
                    {ch}
                  </motion.span>
                ))
              : (
                  <motion.span variants={unit} style={{ display: "inline-block" }}>
                    {word}
                  </motion.span>
                )}
            {wi < words.length - 1 ? " " : ""}
          </span>
        ))}
        {caret && (
          <motion.span
            aria-hidden="true"
            className="ml-1 inline-block h-[0.85em] w-[0.5ch] translate-y-[0.12em] bg-current align-middle"
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: "linear" }}
          />
        )}
      </motion.span>
    </Tag>
  );
}
