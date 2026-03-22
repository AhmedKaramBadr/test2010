"use client";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/variants";

interface SectionHeaderProps {
  tag: string;
  heading: string | React.ReactNode;
  sub?: string;
  center?: boolean;
}

export default function SectionHeader({
  tag,
  heading,
  sub,
  center = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={`mb-14 ${center ? "text-center" : ""}`}
    >
      <motion.div
        variants={fadeUp}
        className="inline-block text-green text-xs font-semibold tracking-[0.12em] uppercase mb-4"
      >
        {tag}
      </motion.div>
      <motion.h2
        variants={fadeUp}
        className={`font-head text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.05] ${
          center ? "max-w-[600px] mx-auto" : "max-w-[540px]"
        } mb-4`}
      >
        {heading}
      </motion.h2>
      {sub && (
        <motion.p
          variants={fadeUp}
          className={`text-muted text-[1rem] font-light ${
            center ? "max-w-[480px] mx-auto" : "max-w-[480px]"
          }`}
        >
          {sub}
        </motion.p>
      )}
    </motion.div>
  );
}
