"use client";
import { LuDownload } from "react-icons/lu";
import { exportToCSV, formatGEL } from "@/utils/dashboard.util";
import { motion } from "framer-motion";
import { TableHeader } from "@/components/ui";
import { ANIMATION_PRESETS, ANIMATION_DELAYS } from "@/constants/animations";
import { RECONCILIATION_STATUS } from "@/constants/dashboard";
import { UI_CLASSES } from "@/constants/ui";
import type { IReconciliationItem } from "@/@types";

type TReconciliationSummaryProps = {
  summary: IReconciliationItem[];
};

const getReconciliationStatus = (item: IReconciliationItem) => {
  const isOverpaid = item.difference > 0;
  const isUnderpaid = item.difference < 0;

  if (isOverpaid) return RECONCILIATION_STATUS.overpaid;
  if (isUnderpaid && item.actualAmount > 0)
    return RECONCILIATION_STATUS.partial;
  if (isUnderpaid && item.actualAmount === 0)
    return RECONCILIATION_STATUS.unpaid;
  return RECONCILIATION_STATUS.exact;
};

const PROGRESS_BAR_COLORS = {
  overpaid: "bg-emerald-500",
  partial: "bg-amber-500",
  unpaid: "bg-red-500",
  exact: "bg-emerald-500",
} as const;

const getProgressBarColor = (item: IReconciliationItem): string => {
  const isOverpaid = item.difference > 0;
  const isUnderpaid = item.difference < 0;
  if (isOverpaid) return PROGRESS_BAR_COLORS.overpaid;
  if (isUnderpaid && item.actualAmount > 0) return PROGRESS_BAR_COLORS.partial;
  if (isUnderpaid && item.actualAmount === 0) return PROGRESS_BAR_COLORS.unpaid;
  return PROGRESS_BAR_COLORS.exact;
};

export const ReconciliationSummaryTable = ({
  summary,
}: TReconciliationSummaryProps) => {
  return (
    <motion.div
      initial={ANIMATION_PRESETS.fadeInSmall.initial}
      animate={ANIMATION_PRESETS.fadeInSmall.animate}
      transition={ANIMATION_PRESETS.fadeInSmall.transition}
      className="rounded-xl bg-white/3 border border-white/6 shadow-2xl backdrop-blur-sm overflow-hidden h-full lg:h-160 flex flex-col"
    >
      <div className={`flex items-center justify-between ${UI_CLASSES.headerSectionPremium}`}>
        <div>
          <h3 className={UI_CLASSES.headingLarge}>
            შედარების რეპორტი
          </h3>
          <p className={`${UI_CLASSES.textMuted} mt-0.5`}>
            კომპანიების მიხედვით დაჯამებული თვიური ჭრილში
          </p>
        </div>
        <motion.button
          onClick={() => exportToCSV(summary)}
          whileHover={ANIMATION_PRESETS.hoverLiftSmall}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-200 bg-slate-800/60 border border-slate-700 rounded-lg hover:bg-slate-700 transition-colors shadow-md"
        >
          <LuDownload className="w-3.5 h-3.5" />
          CSV
        </motion.button>
      </div>

      <div className={`${UI_CLASSES.tableContainer} min-h-0 flex-1 overflow-auto`}>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <TableHeader>
              <th className="p-4">კომპანია</th>
              <th className="p-4 text-right">მოსალოდნელი</th>
              <th className="p-4 text-right">ფაქტობრივი</th>
              <th className="p-4 text-right">სხვაობა</th>
            </TableHeader>
          </thead>
          <tbody className={UI_CLASSES.tableBodyDivider}>
            {summary.map((item, index) => {
              const status = getReconciliationStatus(item);
              const progressPercent =
                item.expectedAmount > 0
                  ? Math.min(
                      (item.actualAmount / item.expectedAmount) * 100,
                      100,
                    )
                  : 0;
              const progressColor = getProgressBarColor(item);

              return (
                <motion.tr
                  key={item.companyId}
                  initial={ANIMATION_PRESETS.fadeInRow.initial}
                  animate={ANIMATION_PRESETS.fadeInRow.animate}
                  transition={{
                    ...ANIMATION_PRESETS.fadeInRow.transition,
                    delay: index * ANIMATION_DELAYS.rowIncrement,
                  }}
                  whileHover={ANIMATION_PRESETS.hoverDarken}
                  className={UI_CLASSES.tableRow}
                >
                  <td className="px-4 pt-3 pb-2">
                    <div className="font-semibold text-white">
                      {item.companyName}
                    </div>
                    <div className={`${UI_CLASSES.textMutedSmall} mt-0.5`}>
                      ს/კ: {item.taxId}
                    </div>
                    {item.expectedAmount > 0 && (
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 bg-slate-800 rounded-full h-0.5">
                          <div
                            className={`${progressColor} h-0.5 rounded-full transition-all duration-500`}
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                        <span className="text-[10px] tabular-nums text-slate-500 shrink-0">
                          {progressPercent.toFixed(0)}%
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="p-4 text-right font-medium text-slate-400">
                    {formatGEL(item.expectedAmount)}
                  </td>
                  <td className="p-4 text-right font-medium text-slate-100">
                    {formatGEL(item.actualAmount)}
                  </td>
                  <td className="p-4 text-right">
                    <span className={`inline-block ${status.class}`}>
                      {item.difference === 0
                        ? "—"
                        : (item.difference > 0 ? "+" : "") +
                          formatGEL(item.difference)}
                    </span>
                    {status.label && (
                      <span
                        className={`block ${UI_CLASSES.textMutedSmall} font-medium mt-0.5`}
                      >
                        {status.label}
                      </span>
                    )}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};
