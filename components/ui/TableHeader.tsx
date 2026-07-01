"use client";
import { ReactNode } from "react";
import { UI_CLASSES } from "@/constants/ui";

type TTableHeaderProps = {
  children: ReactNode;
};

export const TableHeader = ({ children }: TTableHeaderProps) => {
  return <tr className={UI_CLASSES.tableHeader}>{children}</tr>;
};
