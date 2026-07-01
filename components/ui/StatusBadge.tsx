"use client";
import { motion } from "framer-motion";
import {
  STATUS_BADGES,
  STATUS_LABELS,
  MATCH_METHOD_LABELS,
} from "@/constants/dashboard";
import { IBankTransaction } from "@/@types";

const STATUS_DOT_COLORS = {
  matched: "bg-emerald-400",
  unmatched: "bg-red-400",
  ignored: "bg-slate-400",
} as const;

type TStatusBadgeProps = {
  status: IBankTransaction["status"];
  matchMethod?: string;
  matchConfidence?: number | null;
};

export const StatusBadge = ({
  status,
  matchMethod,
  matchConfidence,
}: TStatusBadgeProps) => {
  return (
    <div>
      <motion.span
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${STATUS_BADGES[status]}`}
      >
        {STATUS_LABELS[status]}
      </motion.span>

      {status === "matched" && (
        <div className="text-[10px] text-slate-500 mt-1">
          {matchMethod && matchMethod in MATCH_METHOD_LABELS
            ? MATCH_METHOD_LABELS[
                matchMethod as keyof typeof MATCH_METHOD_LABELS
              ]
            : "Auto-matched"}
          {matchConfidence && ` (${(matchConfidence * 100).toFixed(0)}%)`}
        </div>
      )}
    </div>
  );
};
