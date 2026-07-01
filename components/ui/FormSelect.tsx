"use client";
import { UI_CLASSES } from "@/constants/ui";

type TFormSelectProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
};

export const FormSelect = ({
  label,
  value,
  onChange,
  options,
}: TFormSelectProps) => {
  return (
    <div className="flex flex-col gap-1">
      <label className={UI_CLASSES.headingSmall}>{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={UI_CLASSES.selectInput}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
