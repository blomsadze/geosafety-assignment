"use client";
import { ReactNode } from "react";
import { UI_CLASSES } from "@/constants/ui";

type TFormInputProps = {
  id?: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  icon?: ReactNode;
};

export const FormInput = ({
  id,
  label,
  placeholder,
  value,
  onChange,
  icon,
}: TFormInputProps) => {
  return (
    <div className="flex flex-col gap-1 flex-1 min-w-0 sm:min-w-64">
      {label && (
        <label htmlFor={id} className={UI_CLASSES.headingSmall}>
          {label}
        </label>
      )}
      {icon ? (
        <div className={UI_CLASSES.searchInputWrapper}>
          <span className={UI_CLASSES.searchInputIcon}>{icon}</span>
          <input
            id={id}
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={UI_CLASSES.searchInputWithIcon}
          />
        </div>
      ) : (
        <input
          id={id}
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={UI_CLASSES.textInput}
        />
      )}
    </div>
  );
};
