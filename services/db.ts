import { supabase } from "@/lib/supabase";
import { IBankTransaction, ICompany, IContract } from "@/@types";

export const dbService = {
  async getCompanies(): Promise<ICompany[]> {
    const { data, error } = await supabase.from("companies").select("*");
    if (error) throw error;
    return data;
  },

  async getContracts(): Promise<IContract[]> {
    const { data, error } = await supabase.from("contracts").select("*");
    if (error) throw error;
    return data;
  },

  async getTransactions(): Promise<IBankTransaction[]> {
    const { data, error } = await supabase
      .from("bank_transactions")
      .select("*")
      .order("entry_date", { ascending: false });
    if (error) throw error;
    return data;
  },

  // მატჩინგის გაშვება RPC-ით
  async triggerAutoMatch(): Promise<void> {
    const { error } = await supabase.rpc("auto_match_transactions");
    if (error) throw error;
  },

  // სტატუსის ხელით შეცვლა (მაგალითად, 'ignored' ან 'manual' მატჩინგისთვის)
  async updateTransactionStatus(
    id: string,
    updates: Partial<IBankTransaction>,
  ): Promise<void> {
    const { error } = await supabase
      .from("bank_transactions")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (error) throw error;
  },
};
