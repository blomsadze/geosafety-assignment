"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { ANIMATION_PRESETS } from "@/constants/animations";

type TStatCardProps = {
  icon: ReactNode;
  label: string;
  value: string;
  subtitle: string;
  valueColor?: string;
  iconBg?: string;
  accentColor?: string;
  progressPercent?: number;
  className?: string;
  delay: number;
};

export const StatCard = ({
  icon,
  label,
  value,
  subtitle,
  valueColor = "text-slate-100",
  iconBg = "bg-linear-to-br from-slate-700 to-slate-800",
  accentColor = "border-t-transparent",
  progressPercent,
  className = "",
  delay,
}: TStatCardProps) => {
  return (
    <motion.div
      initial={ANIMATION_PRESETS.fadeInUp.initial}
      animate={ANIMATION_PRESETS.fadeInUp.animate}
      transition={{ ...ANIMATION_PRESETS.fadeInUp.transition, delay }}
      whileHover={ANIMATION_PRESETS.hoverLift}
      className={`rounded-xl bg-white/3 border border-white/6 shadow-2xl backdrop-blur-sm border-t-2 ${accentColor} p-5 ${className}`}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-400">{label}</p>
        <span className={`rounded-lg p-2 text-white/80 ${iconBg}`}>
          {icon}
        </span>
      </div>
      <div className="mt-3">
        <h3 className={`text-3xl font-bold tabular-nums ${valueColor}`}>
          {value}
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        {progressPercent !== undefined && (
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2.5">
            <div
              className="bg-blue-500 h-1.5 rounded-full transition-all duration-700"
              style={{ width: `${Math.min(progressPercent, 100)}%` }}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
};
