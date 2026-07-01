import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { dbService } from "@/services/db";
import { filterSchema } from "@/schemas/filters.schema";
import type {
  ICompany,
  IContract,
  IBankTransaction,
  IDashboardData,
  IDashboardStats,
  IReconciliationItem,
} from "@/@types";

export type SortField = "entry_date" | "amount";
type SortDirection = "asc" | "desc";

export function useDashboardState() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const searchParams = useSearchParams();

  const parsedFilters = useMemo(() => {
    const urlParams = Object.fromEntries(searchParams.entries());
    const result = filterSchema.safeParse(urlParams);
    return result.success ? result.data : filterSchema.parse({});
  }, [searchParams]);

  const {
    month: selectedMonth,
    status: statusFilter,
    search: searchQuery,
  } = parsedFilters;

  const [sortField, setSortField] = useState<SortField>("entry_date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const setFilter = (key: "month" | "status" | "search", value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const {
    data: companies = [],
    isLoading: isLoadingCompanies,
    isError: isErrorCompanies,
  } = useQuery<ICompany[]>({
    queryKey: ["companies"],
    queryFn: dbService.getCompanies,
  });

  const {
    data: contracts = [],
    isLoading: isLoadingContracts,
    isError: isErrorContracts,
  } = useQuery<IContract[]>({
    queryKey: ["contracts"],
    queryFn: dbService.getContracts,
  });

  const {
    data: transactions = [],
    isLoading: isLoadingTransactions,
    isError: isErrorTransactions,
  } = useQuery<IBankTransaction[]>({
    queryKey: ["transactions"],
    queryFn: dbService.getTransactions,
  });

  const autoMatchMutation = useMutation({
    mutationFn: dbService.triggerAutoMatch,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
    onError: () => {
      alert("ავტო-მატჩინგი ვერ შესრულდა. შეამოწმეთ Supabase კავშირი.");
    },
  });

  const dashboardData = useMemo<IDashboardData>(() => {
    const monthTransactions = transactions.filter((t) =>
      t.entry_date.startsWith(selectedMonth),
    );

    const filtered = monthTransactions.filter((t) => {
      const matchesStatus = statusFilter === "all" || t.status === statusFilter;
      const matchesSearch =
        t.sender_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.sender_inn.includes(searchQuery);
      return matchesStatus && matchesSearch;
    });

    const filteredTransactions = [...filtered].sort((a, b) => {
      const mult = sortDirection === "asc" ? 1 : -1;
      if (sortField === "amount") {
        return (Number(a.amount) - Number(b.amount)) * mult;
      }
      return a.entry_date.localeCompare(b.entry_date) * mult;
    });

    const initialStats: IDashboardStats = {
      totalCount: 0,
      totalAmount: 0,
      matchedCount: 0,
      matchedAmount: 0,
      unmatchedCount: 0,
      unmatchedAmount: 0,
      matchRate: 0,
    };

    const stats = monthTransactions.reduce<IDashboardStats>((acc, t) => {
      acc.totalCount += 1;
      acc.totalAmount += Number(t.amount);
      if (t.status === "matched") {
        acc.matchedCount += 1;
        acc.matchedAmount += Number(t.amount);
      } else if (t.status === "unmatched") {
        acc.unmatchedCount += 1;
        acc.unmatchedAmount += Number(t.amount);
      }
      return acc;
    }, initialStats);

    const matchRate =
      stats.totalCount > 0 ? (stats.matchedCount / stats.totalCount) * 100 : 0;

    const reconciliationSummary: IReconciliationItem[] = companies.map(
      (company) => {
        const companyContracts = contracts.filter((c) => {
          if (c.company_id !== company.id) return false;
          const contractStart = c.start_date.substring(0, 7);
          const contractEnd = c.end_date ? c.end_date.substring(0, 7) : null;
          return (
            c.status === "active" &&
            contractStart <= selectedMonth &&
            (!contractEnd || contractEnd >= selectedMonth)
          );
        });

        const expectedAmount = companyContracts.reduce(
          (sum, c) => sum + Number(c.monthly_amount),
          0,
        );
        const actualAmount = monthTransactions
          .filter(
            (t) =>
              t.matched_company_id === company.id && t.status === "matched",
          )
          .reduce((sum, t) => sum + Number(t.amount), 0);

        return {
          companyId: company.id,
          companyName: company.name,
          taxId: company.tax_id,
          expectedAmount,
          actualAmount,
          difference: actualAmount - expectedAmount,
        };
      },
    );

    return {
      filteredTransactions,
      stats: { ...stats, matchRate },
      reconciliationSummary,
    };
  }, [
    selectedMonth,
    statusFilter,
    searchQuery,
    sortField,
    sortDirection,
    companies,
    contracts,
    transactions,
  ]);

  return {
    selectedMonth,
    statusFilter,
    searchQuery,
    setSelectedMonth: (val: string) => setFilter("month", val),
    setStatusFilter: (val: string) => setFilter("status", val),
    setSearchQuery: (val: string) => setFilter("search", val),
    sortField,
    sortDirection,
    toggleSort,
    companies,
    isLoading:
      isLoadingCompanies || isLoadingContracts || isLoadingTransactions,
    isError: isErrorCompanies || isErrorContracts || isErrorTransactions,
    autoMatch: () => autoMatchMutation.mutate(),
    isMatching: autoMatchMutation.isPending,
    updateTransactionStatus: dbService.updateTransactionStatus,
    ...dashboardData,
  };
}
