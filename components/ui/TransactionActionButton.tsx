"use client";
import { motion } from "framer-motion";
import { IBankTransaction } from "@/@types";

type TTransactionActionButtonProps = {
  status: IBankTransaction["status"];
  onClick: () => void;
  disabled?: boolean;
};

export const TransactionActionButton = ({
  status,
  onClick,
  disabled = false,
}: TTransactionActionButtonProps) => {
  if (status === "unmatched") {
    return (
      <motion.button
        onClick={onClick}
        disabled={disabled}
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.97 }}
        className="px-3 py-1.5 text-xs font-semibold text-slate-300 bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 hover:text-slate-100 rounded-lg transition-colors"
        title="ტრანზაქციის იგნორირება"
      >
        გამოტოვება
      </motion.button>
    );
  }

  if (status === "ignored") {
    return (
      <motion.button
        onClick={onClick}
        disabled={disabled}
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.97 }}
        className="px-3 py-1.5 text-xs font-semibold text-indigo-300 bg-indigo-900/40 border border-indigo-700/60 hover:bg-indigo-900/70 rounded-lg transition-colors"
        title="დააბრუნე შეუსაბამოებში"
      >
        აქტივაცია
      </motion.button>
    );
  }

  if (status === "matched") {
    return (
      <motion.button
        onClick={onClick}
        disabled={disabled}
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.97 }}
        className="px-3 py-1.5 text-xs font-semibold text-rose-300 bg-rose-900/40 border border-rose-700/60 hover:bg-rose-900/70 rounded-lg transition-colors"
        title="კავშირის გაწყვეტა"
      >
        გაუქმება
      </motion.button>
    );
  }

  return null;
};
