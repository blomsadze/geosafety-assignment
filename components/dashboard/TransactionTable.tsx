"use client";
import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useQueryClient } from "@tanstack/react-query";
import { IBankTransaction, ICompany } from "@/@types";
import {
  StatusBadge,
  TransactionActionButton,
  EmptyState,
  SortIcon,
} from "@/components/ui";
import { formatGEL } from "@/utils/dashboard.util";
import { findFuzzyMatch } from "@/utils/fuzzy.util";
import { dbService } from "@/services/db";
import { ANIMATION_PRESETS, ANIMATION_DELAYS } from "@/constants/animations";
import { UI_CLASSES } from "@/constants/ui";
import type { SortField } from "@/hooks/useDashboardState";

type TTransactionTableProps = {
  transactions: IBankTransaction[];
  sortField: SortField;
  sortDirection: "asc" | "desc";
  onSort: (field: SortField) => void;
  companies: ICompany[];
};

const dateFormatter = new Intl.DateTimeFormat("ka-GE", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const formatDate = (dateStr: string) => {
  try {
    return dateFormatter.format(new Date(dateStr));
  } catch {
    return dateStr.substring(0, 10);
  }
};

type TSortableHeaderProps = {
  field: SortField;
  label: string;
  activeField: SortField;
  direction: "asc" | "desc";
  onSort: (field: SortField) => void;
  className?: string;
};

const SortableHeader = ({
  field,
  label,
  activeField,
  direction,
  onSort,
  className = "",
}: TSortableHeaderProps) => (
  <th className={`px-4 py-3 ${className}`}>
    <button
      type="button"
      onClick={() => onSort(field)}
      className="inline-flex items-center gap-0.5 hover:text-slate-200 transition-colors cursor-pointer"
    >
      {label}
      <SortIcon field={field} activeField={activeField} direction={direction} />
    </button>
  </th>
);

export const TransactionTable = ({
  transactions,
  sortField,
  sortDirection,
  onSort,
  companies,
}: TTransactionTableProps) => {
  const queryClient = useQueryClient();

  const fuzzySuggestions = useMemo(() => {
    return transactions.reduce<Record<string, ICompany | null>>((acc, t) => {
      if (t.status === "unmatched" && !t.matched_company_id) {
        acc[t.id] = findFuzzyMatch(t.sender_name, companies);
      }
      return acc;
    }, {});
  }, [transactions, companies]);

  const handleStatusChange = async (
    id: string,
    newStatus: "unmatched" | "ignored",
  ) => {
    try {
      await dbService.updateTransactionStatus(id, {
        status: newStatus,
        matched_company_id: null,
        match_method: null,
        match_confidence: null,
      });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    } catch (err) {
      console.error("სტატუსის განახლება ვერ მოხერხდა:", err);
      alert("შეცდომა სტატუსის შეცვლისას");
    }
  };

  return (
    <motion.div
      initial={ANIMATION_PRESETS.fadeInSmall.initial}
      animate={ANIMATION_PRESETS.fadeInSmall.animate}
      transition={ANIMATION_PRESETS.fadeInSmall.transition}
      className="rounded-xl bg-white/3 border border-white/6 shadow-2xl backdrop-blur-sm overflow-hidden h-full lg:h-160 flex flex-col"
    >
      <div className={UI_CLASSES.headerSectionPremium}>
        <h3 className={UI_CLASSES.headingLarge}>
          საბანკო ამონაწერი (Bank Transactions)
        </h3>
        <p className={`${UI_CLASSES.textMuted} mt-0.5`}>
          არჩეულ თვეში დაფიქსირებული შემოსული გადახდები
        </p>
      </div>

      <div
        className={`${UI_CLASSES.tableContainer} min-h-0 flex-1 overflow-auto`}
      >
        {transactions.length === 0 ? (
          <EmptyState />
        ) : (
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className={UI_CLASSES.tableHeaderGlass}>
                <SortableHeader field="entry_date" label="თარიღი" activeField={sortField} direction={sortDirection} onSort={onSort} />
                <th className="px-4 py-3">გამომგზავნი</th>
                <th className="px-4 py-3">ს/კ</th>
                <SortableHeader
                  field="amount"
                  label="თანხა"
                  className="text-right"
                  activeField={sortField}
                  direction={sortDirection}
                  onSort={onSort}
                />
                <th className="px-4 py-3 text-center">სტატუსი</th>
                <th className="px-4 py-3">კომპანია</th>
                <th className="px-4 py-3 text-right sticky right-0 bg-slate-900 shadow-[-6px_0_12px_rgba(0,0,0,0.4)]">
                  ქმედება
                </th>
              </tr>
            </thead>
            <tbody className={UI_CLASSES.tableBodyDivider}>
              <AnimatePresence initial={false}>
                {transactions.map((t, index) => {
                  const matchedCompany = t.matched_company_id
                    ? companies.find((c) => c.id === t.matched_company_id)
                    : null;
                  const fuzzySuggestion = fuzzySuggestions[t.id] ?? null;

                  return (
                    <motion.tr
                      key={t.id}
                      initial={ANIMATION_PRESETS.fadeInRow.initial}
                      animate={ANIMATION_PRESETS.fadeInRow.animate}
                      exit={ANIMATION_PRESETS.exitFadeOut.exit}
                      transition={{
                        ...ANIMATION_PRESETS.fadeInRow.transition,
                        delay: index * ANIMATION_DELAYS.rowIncrement,
                      }}
                      whileHover={ANIMATION_PRESETS.hoverDarken}
                      className={UI_CLASSES.tableRow}
                    >
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="font-mono text-xs text-slate-300">
                          {formatDate(t.entry_date)}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 max-w-45">
                        <div
                          className="font-semibold text-slate-100 truncate"
                          title={`${t.sender_name}${t.purpose ? ` — ${t.purpose}` : ""}`}
                        >
                          {t.sender_name || "უცნობი გამომგზავნი"}
                        </div>
                      </td>

                      <td className="px-4 py-3.5">
                        <span className="font-mono text-xs text-slate-400">
                          {t.sender_inn}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 text-right font-bold text-white tabular-nums whitespace-nowrap">
                        {formatGEL(t.amount)}
                      </td>

                      <td className="px-4 py-3.5 text-center align-middle">
                        <StatusBadge
                          status={t.status}
                          matchMethod={t.match_method || undefined}
                          matchConfidence={t.match_confidence}
                        />
                      </td>

                      <td className="px-4 py-3.5 max-w-40">
                        {matchedCompany ? (
                          <span className="text-slate-200 font-medium text-xs truncate block">
                            {matchedCompany.name}
                          </span>
                        ) : fuzzySuggestion ? (
                          <span
                            className="text-amber-400/80 text-[10px] italic truncate block"
                            title={`შეიძლება: ${fuzzySuggestion.name}`}
                          >
                            ≈ {fuzzySuggestion.name}
                          </span>
                        ) : (
                          <span className="text-slate-600 text-xs italic">
                            —
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-right align-middle sticky right-0 bg-slate-950 shadow-[-6px_0_12px_rgba(0,0,0,0.4)]">
                        <TransactionActionButton
                          status={t.status}
                          onClick={() =>
                            handleStatusChange(
                              t.id,
                              t.status === "unmatched"
                                ? "ignored"
                                : "unmatched",
                            )
                          }
                        />
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        )}
      </div>
    </motion.div>
  );
};
