import * as XLSX from "xlsx";
import type { IReconciliationItem } from "@/@types";

export const exportToCSV = (summary: IReconciliationItem[]) => {
  const data = summary.map((item) => ({
    კომპანია: item.companyName,
    "ს/კ": item.taxId,
    "მოსალოდნელი (ხელშეკრულება)": item.expectedAmount,
    "ფაქტობრივი (ბანკი)": item.actualAmount,
    სხვაობა: item.difference,
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const csv = XLSX.utils.sheet_to_csv(worksheet, { FS: "\t" });

  const utf16 = new Uint16Array(csv.length + 1);
  utf16[0] = 0xfeff;
  for (let i = 0; i < csv.length; i++) utf16[i + 1] = csv.charCodeAt(i);

  const blob = new Blob([utf16], { type: "text/csv;charset=utf-16le" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `reconciliation_summary_${new Date().toISOString().substring(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const formatGEL = (amount: number) => {
  return new Intl.NumberFormat("ka-GE", {
    style: "currency",
    currency: "GEL",
  }).format(amount);
};
