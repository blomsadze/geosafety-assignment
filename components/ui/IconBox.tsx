"use client";
import { ReactNode } from "react";

type TIconBoxProps = {
  children: ReactNode;
  bgColor?: string;
  textColor?: string;
  padding?: string;
};

export const IconBox = ({
  children,
  bgColor = "bg-slate-800",
  textColor = "text-slate-300",
  padding = "p-2",
}: TIconBoxProps) => {
  return (
    <span className={`rounded-md ${bgColor} ${textColor} ${padding}`}>
      {children}
    </span>
  );
};
