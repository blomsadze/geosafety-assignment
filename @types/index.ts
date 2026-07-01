export interface ICompany {
  id: string;
  name: string;
  tax_id: string;
  created_at: string;
}

export interface IContract {
  id: string;
  company_id: string;
  monthly_amount: number;
  status: "active" | "paused" | "ended";
  start_date: string;
  end_date: string | null;
  created_at: string;
}

export interface IBankTransaction {
  id: string;
  doc_key: string;
  entry_date: string;
  amount: number;
  currency: string;
  sender_name: string;
  sender_inn: string;
  sender_account: string;
  purpose: string;
  matched_company_id: string | null;
  match_method: "inn_exact" | "manual" | null;
  match_confidence: number | null;
  status: "matched" | "unmatched" | "ignored";
  created_at: string;
  updated_at: string;
}

export interface IReconciliationItem {
  companyId: string;
  companyName: string;
  taxId: string;
  expectedAmount: number;
  actualAmount: number;
  difference: number;
}

export interface IDashboardStats {
  totalCount: number;
  totalAmount: number;
  matchedCount: number;
  matchedAmount: number;
  unmatchedCount: number;
  unmatchedAmount: number;
  matchRate: number;
}

export interface IDashboardData {
  filteredTransactions: IBankTransaction[];
  stats: IDashboardStats;
  reconciliationSummary: IReconciliationItem[];
}
