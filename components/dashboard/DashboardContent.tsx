"use client";
import { useDashboardState } from "@/hooks/useDashboardState";
import {
  DashboardControls,
  StatsBar,
  ReconciliationSummaryTable,
  TransactionTable,
} from ".";
import { DashboardSkeleton } from "../skeleton";

export const DashboardContent = () => {
  const state = useDashboardState();

  if (state.isLoading) {
    return <DashboardSkeleton />;
  }

  if (state.isError) {
    return (
      <div className="flex flex-col items-center justify-center h-60 rounded-xl bg-white/3 border border-red-500/20 text-center gap-3">
        <span className="text-3xl">⚠</span>
        <p className="text-slate-200 font-semibold">
          მონაცემების ჩატვირთვა ვერ მოხერხდა
        </p>
        <p className="text-sm text-slate-500">
          შეამოწმეთ Supabase კავშირი და გვერდი განაახლეთ
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DashboardControls state={state} />
      <StatsBar stats={state.stats} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:items-stretch lg:min-h-160">
        <div className="lg:col-span-4 space-y-6 h-full">
          <ReconciliationSummaryTable summary={state.reconciliationSummary} />
        </div>
        <div className="lg:col-span-8 space-y-6 h-full">
          <TransactionTable
            transactions={state.filteredTransactions}
            sortField={state.sortField}
            sortDirection={state.sortDirection}
            onSort={state.toggleSort}
            companies={state.companies}
          />
        </div>
      </div>
    </div>
  );
};
