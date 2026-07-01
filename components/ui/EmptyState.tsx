"use client";

type TEmptyStateProps = {
  message?: string;
};

export const EmptyState = ({
  message = "მონაცემები მოცემული ფილტრებით ვერ მოიძებნა.",
}: TEmptyStateProps) => {
  return (
    <div className="p-8 text-center text-sm text-slate-400">{message}</div>
  );
};
