
import { supabase } from "../../lib/supabase";
import type { Transaction } from "../../types/transactions";

/**
 * Represents transaction data without the database-generated ID.
 *
 * Used when creating a new transaction.
 */
type TransactionPayload = Omit<Transaction, "id">;

/**
 * Retrieves all transactions accessible to the authenticated user.
 *
 * Transactions are ordered by date, with the newest records first.
 * Row Level Security (RLS) ensures users can only access their own records.
 *
 * Normalizes nullable descriptions to empty strings for consistent
 * handling throughout the application.
 *
 * @returns List of transactions.
 * @throws Error if the database query fails.
 */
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

/**
 * Creates a new transaction in the database.
 *
 * The database generates the transaction ID.
 * The returned description is normalized to an empty string if null.
 *
 * @param transaction - Transaction details to insert.
 * @returns The newly created transaction.
 * @throws Error if the database insertion fails.
 */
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

/**
 * Updates an existing transaction in the database.
 *
 * Separates the transaction ID from the remaining properties so that
 * only the transaction fields are sent in the update operation.
 *
 * @param transaction - Transaction containing the ID and updated details.
 * @returns The updated transaction.
 * @throws Error if the database update fails.
 */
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

/**
 * Deletes an existing transaction from the database.
 *
 * @param id - ID of the transaction to delete.
 * @throws Error if the database deletion fails.
 */
export async function deleteTransaction(id: string): Promise<void> {
  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}
