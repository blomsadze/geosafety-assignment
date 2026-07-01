"use client";
import { motion } from "framer-motion";
import { UI_CLASSES } from "@/constants/ui";

type TStatusTabsProps = {
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
};

export const StatusTabs = ({ value, onChange, options }: TStatusTabsProps) => {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {options.map((option) => {
        const isActive = option.value === value;
        const activeClass =
          UI_CLASSES.statusTabActive[
            option.value as keyof typeof UI_CLASSES.statusTabActive
          ] ?? UI_CLASSES.pillTabActive;

        return (
          <motion.button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            whileTap={{ scale: 0.97 }}
            className={`${UI_CLASSES.pillTabBase} ${
              isActive ? activeClass : UI_CLASSES.pillTabInactive
            }`}
          >
            {option.label}
          </motion.button>
        );
      })}
    </div>
  );
};
