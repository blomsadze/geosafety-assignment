"use client";
import { motion } from "framer-motion";
import { UI_CLASSES } from "@/constants/ui";

type TMonthTabsProps = {
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
};

export const MonthTabs = ({ value, onChange, options }: TMonthTabsProps) => {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <motion.button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            whileTap={{ scale: 0.97 }}
            className={`${UI_CLASSES.pillTabBase} ${
              isActive ? UI_CLASSES.pillTabActive : UI_CLASSES.pillTabInactive
            }`}
          >
            {option.label}
          </motion.button>
        );
      })}
    </div>
  );
};
