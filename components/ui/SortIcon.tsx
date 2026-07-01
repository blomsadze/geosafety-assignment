"use client";

type TSortIconProps = {
  field: "entry_date" | "amount";
  activeField: "entry_date" | "amount";
  direction: "asc" | "desc";
};

export const SortIcon = ({ field, activeField, direction }: TSortIconProps) => {
  const isActive = field === activeField;

  return (
    <span className="inline-flex flex-col ml-1 gap-[1px] translate-y-[0.5px]">
      <span
        className={`text-[9px] leading-none transition-colors ${
          isActive && direction === "asc" ? "text-blue-400" : "text-slate-600"
        }`}
      >
        ▲
      </span>
      <span
        className={`text-[9px] leading-none transition-colors ${
          isActive && direction === "desc" ? "text-blue-400" : "text-slate-600"
        }`}
      >
        ▼
      </span>
    </span>
  );
};
