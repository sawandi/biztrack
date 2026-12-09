
import { supabase } from "../../lib/supabase";
import type { Transaction } from "../../types/transactions";

type TransactionPayload = Omit<Transaction, "id">;

export async function getTransactions(): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .order("date", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map((transaction) => ({
    ...transaction,
    description: transaction.description ?? "",
  }));
}

export async function addTransaction(
  transaction: TransactionPayload,
): Promise<Transaction> {
  const { data, error } = await supabase
    .from("transactions")
    .insert(transaction)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return {
    ...data,
    description: data.description ?? "",
  };
}

export async function updateTransaction(
  transaction: Transaction,
): Promise<Transaction> {
  const { id, ...updates } = transaction;

  const { data, error } = await supabase
    .from("transactions")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return {
    ...data,
    description: data.description ?? "",
  };
}

export async function deleteTransaction(id: string): Promise<void> {
  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}
